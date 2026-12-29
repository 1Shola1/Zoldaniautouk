import {useEffect} from 'react';
import {SITE_CONFIG} from '../config/siteConfig';

interface SeoHeadProps {
  title: string;
  description: string;
  pathname: string;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
}

function setMetaTag(selector: string, attribute: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attribute, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function SeoHead({title, description, pathname, jsonLd}: SeoHeadProps) {
  useEffect(() => {
    document.title = title;
    const origin = window.location.origin;
    const canonicalUrl = `${origin}${pathname}`;

    setMetaTag('meta[name="description"]', 'name', 'description', description);
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', title);
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', description);
    setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', description);

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    const scriptId = 'zoldani-jsonld';
    const existingScript = document.getElementById(scriptId);
    if (existingScript) {
      existingScript.remove();
    }

    const baseSchemas: Record<string, unknown>[] = [
      {
        '@context': 'https://schema.org',
        '@type': 'AutomotiveBusiness',
        name: SITE_CONFIG.brandName,
        description:
          'Specialist automotive detailing, machine polishing, ceramic coatings, and Paint Protection Film studio in Dunfermline, Scotland.',
        url: origin,
        areaServed: SITE_CONFIG.serviceAreas.map((area) => ({
          '@type': 'AdministrativeArea',
          name: area,
        })),
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Dunfermline',
          addressRegion: 'Fife',
          addressCountry: 'GB',
        },
        ...(SITE_CONFIG.contact.phoneVerified ? {telephone: SITE_CONFIG.contact.phoneDisplay} : {}),
      },
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: SITE_CONFIG.brandName,
        url: origin,
      },
    ];

    const extra = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : [];
    const script = document.createElement('script');
    script.id = scriptId;
    script.type = 'application/ld+json';
    script.text = JSON.stringify([...baseSchemas, ...extra]);
    document.head.appendChild(script);
  }, [title, description, pathname, jsonLd]);

  return null;
}
