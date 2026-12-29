import express, {type Request, type Response, type NextFunction} from 'express';
import crypto from 'node:crypto';
import path from 'node:path';
import fs from 'node:fs';
import {fileURLToPath} from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

interface QuoteSubmission {
  reference: string;
  createdAt: string;
  vehicleClass: string;
  makeModel: string;
  registration: string;
  services: string[];
  coverage: string;
  timeline: string;
  fullName: string;
  email: string;
  phone: string;
  notes: string;
  photoAttachment?: {
    mimeType: string;
    byteSize: number;
  };
}

const VALID_VEHICLE_CLASSES = new Set(['Saloon', 'Coupe', 'SUV', 'Performance / GT']);
const VALID_SERVICES = new Set([
  'Vehicle Detailing',
  'Machine Polishing',
  'Ceramic Coatings',
  'Paint Protection Film (PPF)',
]);
const VALID_COVERAGES = new Set([
  'Full Vehicle',
  'Front-End Protection',
  'Track Pack Coverage',
  'Decontamination & Single-Stage',
  'Multi-Stage Paint Correction',
  'Not Sure — Advise Me',
]);
const VALID_TIMELINES = new Set([
  'Within 2 weeks',
  'This month',
  'Next 1–3 months',
  'New vehicle awaiting delivery',
]);
const ALLOWED_PHOTO_MIMES = new Set(['image/jpeg', 'image/png', 'image/webp']);
const MAX_PHOTO_BYTES = 5 * 1024 * 1024;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[+0-9()\s-]{7,24}$/;

// Bounded in-memory queue (prevents unbounded growth without adding an unnecessary database).
const MAX_STORED_QUOTES = 250;
const quoteStore: QuoteSubmission[] = [];

// Basic per-IP rate limiting for the public quote submission endpoint.
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 15;
const rateBuckets = new Map<string, {count: number; resetAt: number}>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const bucket = rateBuckets.get(ip);
  if (!bucket || now > bucket.resetAt) {
    rateBuckets.set(ip, {count: 1, resetAt: now + RATE_WINDOW_MS});
    return true;
  }
  if (bucket.count >= RATE_MAX_REQUESTS) {
    return false;
  }
  bucket.count += 1;
  return true;
}

function sanitizeText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\u0000-\u001F\u007F]/g, ' ').trim().slice(0, maxLen);
}

const ROUTES_FOR_SITEMAP = [
  '/',
  '/services',
  '/services/vehicle-detailing',
  '/services/paint-protection-film',
  '/services/ceramic-coatings',
  '/services/machine-polishing',
  '/our-work',
  '/our-work/mercedes-amg-coupe',
  '/our-work/bmw-m2-coupe',
  '/our-work/bmw-7-series',
  '/our-work/audi-rs3',
  '/about',
  '/journal',
  '/journal/ppf-vs-ceramic-coating',
  '/journal/is-machine-polishing-safe',
  '/journal/winter-protection-scotland',
  '/shop',
  '/contact',
];

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function getBaseUrl(req: Request): string {
  const envUrl = process.env.APP_URL?.trim();
  if (envUrl && /^https?:\/\//i.test(envUrl)) {
    return envUrl.replace(/\/+$/, '');
  }
  const proto = req.headers['x-forwarded-proto'] === 'https' ? 'https' : 'http';
  const rawHost = sanitizeText(req.headers['x-forwarded-host'] || req.headers.host || '', 200);
  const safeHost = /^[a-zA-Z0-9.-]+(:\d{1,5})?$/.test(rawHost) ? rawHost : `localhost:${PORT}`;
  return `${proto}://${safeHost}`;
}

async function createServer() {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);

  // Baseline security headers (avoid X-Frame-Options so iframe previews continue to work).
  app.use((req: Request, res: Response, next: NextFunction) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    if (req.secure || req.headers['x-forwarded-proto'] === 'https') {
      res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
    }
    next();
  });

  app.use(express.json({limit: '100kb'}));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.status(200).json({status: 'ok'});
  });

  app.get('/robots.txt', (req: Request, res: Response) => {
    const baseUrl = getBaseUrl(req);
    res
      .type('text/plain')
      .send(`User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${baseUrl}/sitemap.xml\n`);
  });

  app.get('/sitemap.xml', (req: Request, res: Response) => {
    const baseUrl = getBaseUrl(req);
    const urls = ROUTES_FOR_SITEMAP.map(
      (route) =>
        `  <url>\n    <loc>${escapeXml(baseUrl + route)}</loc>\n    <changefreq>${
          route === '/' ? 'weekly' : 'monthly'
        }</changefreq>\n    <priority>${route === '/' ? '1.0' : route.startsWith('/services') ? '0.9' : '0.7'}</priority>\n  </url>`
    ).join('\n');

    res
      .type('application/xml')
      .send(
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`
      );
  });

  app.post('/api/quotes', (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (!checkRateLimit(clientIp)) {
      res.status(429).json({
        error: 'Too many quote requests from this connection. Please wait a few minutes and try again.',
      });
      return;
    }

    const body = req.body as Record<string, unknown> | null;
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      res.status(400).json({error: 'Invalid request payload.'});
      return;
    }

    const vehicleClass = sanitizeText(body.vehicleClass, 40);
    const makeModel = sanitizeText(body.makeModel, 100);
    const registration = sanitizeText(body.registration, 16).toUpperCase();
    const coverage = sanitizeText(body.coverage, 60);
    const timeline = sanitizeText(body.timeline, 60);
    const fullName = sanitizeText(body.fullName, 100);
    const email = sanitizeText(body.email, 160).toLowerCase();
    const phone = sanitizeText(body.phone, 28);
    const notes = sanitizeText(body.notes, 1200);

    const rawServices = Array.isArray(body.services) ? body.services : [];
    const services = Array.from(
      new Set(
        rawServices
          .map((item) => sanitizeText(item, 60))
          .filter((item) => VALID_SERVICES.has(item))
      )
    );

    const fieldErrors: Record<string, string> = {};

    if (!VALID_VEHICLE_CLASSES.has(vehicleClass)) {
      fieldErrors.vehicleClass = 'Please select a valid vehicle class.';
    }
    if (makeModel.length < 2) {
      fieldErrors.makeModel = 'Please enter your vehicle make and model.';
    }
    if (services.length === 0) {
      fieldErrors.services = 'Please select at least one service.';
    }
    if (!VALID_COVERAGES.has(coverage)) {
      fieldErrors.coverage = 'Please select a preferred coverage level.';
    }
    if (!VALID_TIMELINES.has(timeline)) {
      fieldErrors.timeline = 'Please select a preferred booking timeframe.';
    }
    if (fullName.length < 2) {
      fieldErrors.fullName = 'Please enter your full name.';
    }
    if (!EMAIL_REGEX.test(email)) {
      fieldErrors.email = 'Please enter a valid email address.';
    }
    if (phone.length > 0 && !PHONE_REGEX.test(phone)) {
      fieldErrors.phone = 'Please enter a valid phone number or leave it blank.';
    }

    let photoAttachment: QuoteSubmission['photoAttachment'];
    if (body.photoMetadata && typeof body.photoMetadata === 'object' && !Array.isArray(body.photoMetadata)) {
      const meta = body.photoMetadata as Record<string, unknown>;
      const mimeType = sanitizeText(meta.mimeType, 40).toLowerCase();
      const byteSize = typeof meta.byteSize === 'number' && Number.isFinite(meta.byteSize) ? meta.byteSize : -1;
      if (!ALLOWED_PHOTO_MIMES.has(mimeType) || byteSize <= 0 || byteSize > MAX_PHOTO_BYTES) {
        fieldErrors.photo = 'Attached photo must be a JPG, PNG, or WebP image under 5 MB.';
      } else {
        photoAttachment = {mimeType, byteSize};
      }
    }

    if (Object.keys(fieldErrors).length > 0) {
      res.status(400).json({
        error: 'Please check the highlighted fields and try again.',
        fieldErrors,
      });
      return;
    }

    const reference = `ZLD-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
    const submission: QuoteSubmission = {
      reference,
      createdAt: new Date().toISOString(),
      vehicleClass,
      makeModel,
      registration,
      services,
      coverage,
      timeline,
      fullName,
      email,
      phone,
      notes,
      ...(photoAttachment ? {photoAttachment} : {}),
    };

    quoteStore.unshift(submission);
    if (quoteStore.length > MAX_STORED_QUOTES) {
      quoteStore.pop();
    }

    res.status(201).json({
      reference: submission.reference,
      receivedAt: submission.createdAt,
      summary: {
        makeModel: submission.makeModel,
        services: submission.services,
        coverage: submission.coverage,
        timeline: submission.timeline,
      },
      message: 'Your quote enquiry has been recorded. Our Dunfermline studio will respond with a tailored estimate after reviewing your vehicle specification.',
    });
  });

  if (!IS_PROD) {
    const {createServer: createViteServer} = await import('vite');
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    const indexPath = path.resolve(distDir, 'index.html');
    app.use(express.static(distDir));
    app.get('*', (req: Request, res: Response) => {
      if (req.path.startsWith('/api/')) {
        res.status(404).json({error: 'Not found'});
        return;
      }
      if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
      } else {
        res.status(503).send('Application build not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Zoldani Auto Salon server listening on port ${PORT}`);
  });
}

createServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
