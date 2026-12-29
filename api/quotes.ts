import type {IncomingMessage, ServerResponse} from 'node:http';
import crypto from 'node:crypto';

interface VercelRequest extends IncomingMessage {
  body?: unknown;
}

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
const MAX_BODY_BYTES = 100 * 1024;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[+0-9()\s-]{7,24}$/;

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

function sendJson(res: ServerResponse, statusCode: number, payload: unknown): void {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.end(JSON.stringify(payload));
}

function readJsonBody(req: VercelRequest): Promise<unknown> {
  if (req.body && typeof req.body === 'object') {
    return Promise.resolve(req.body);
  }
  if (typeof req.body === 'string') {
    try {
      return Promise.resolve(JSON.parse(req.body));
    } catch {
      return Promise.reject(new Error('INVALID_JSON'));
    }
  }
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    let total = 0;
    req.on('data', (chunk: Buffer) => {
      total += chunk.length;
      if (total > MAX_BODY_BYTES) {
        reject(new Error('BODY_TOO_LARGE'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf8');
        resolve(raw ? JSON.parse(raw) : null);
      } catch {
        reject(new Error('INVALID_JSON'));
      }
    });
    req.on('error', reject);
  });
}

export default async function handler(req: VercelRequest, res: ServerResponse): Promise<void> {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    sendJson(res, 405, {error: 'Method not allowed.'});
    return;
  }

  const forwarded = req.headers['x-forwarded-for'];
  const clientIp =
    typeof forwarded === 'string'
      ? forwarded.split(',')[0].trim()
      : req.socket?.remoteAddress || 'unknown';

  if (!checkRateLimit(clientIp)) {
    sendJson(res, 429, {
      error: 'Too many quote requests from this connection. Please wait a few minutes and try again.',
    });
    return;
  }

  let parsedBody: unknown;
  try {
    parsedBody = await readJsonBody(req);
  } catch (err) {
    const msg = err instanceof Error ? err.message : '';
    sendJson(res, msg === 'BODY_TOO_LARGE' ? 413 : 400, {
      error: msg === 'BODY_TOO_LARGE' ? 'Request payload too large.' : 'Invalid JSON payload.',
    });
    return;
  }

  const body = parsedBody as Record<string, unknown> | null;
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    sendJson(res, 400, {error: 'Invalid request payload.'});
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
    sendJson(res, 400, {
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

  sendJson(res, 201, {
    reference: submission.reference,
    receivedAt: submission.createdAt,
    summary: {
      makeModel: submission.makeModel,
      services: submission.services,
      coverage: submission.coverage,
      timeline: submission.timeline,
    },
    message:
      'Your quote enquiry has been recorded. Our Dunfermline studio will respond with a tailored estimate after reviewing your vehicle specification.',
  });
}
