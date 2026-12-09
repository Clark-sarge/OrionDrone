import { useEffect } from 'react';

export const SITE_URL = 'https://orionaerialmedia.com';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg`;

interface SeoProps {
  title: string;
  description: string;
  path?: string;
  image?: string;
}

function upsertMeta(selector: string, attribute: 'name' | 'property', key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

/**
 * Keeps client-side route metadata in sync with the static tags in index.html.
 * The homepage tags in index.html remain the source for first-load crawlers.
 */
export default function Seo({ title, description, path = '/', image = DEFAULT_OG_IMAGE }: SeoProps) {
  useEffect(() => {
    const normalizedPath =
      path === '/' ? '/' : `/${path.replace(/^\/+|\/+$/g, '')}/`;
    const canonicalUrl = `${SITE_URL}${normalizedPath}`;

    document.title = title;
    upsertMeta('meta[name="description"]', 'name', 'description', description);
    upsertMeta('meta[name="title"]', 'name', 'title', title);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    upsertMeta('meta[property="og:title"]', 'property', 'og:title', title);
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', description);
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    upsertMeta('meta[property="og:image"]', 'property', 'og:image', image);
    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    upsertMeta('meta[name="twitter:url"]', 'name', 'twitter:url', canonicalUrl);
    upsertMeta('meta[name="twitter:image"]', 'name', 'twitter:image', image);
  }, [title, description, path, image]);

  return null;
}