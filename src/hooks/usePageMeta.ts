import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const CANONICAL_ORIGIN = 'https://www.autridge.me';

function updateMeta(attribute: 'name' | 'property', key: string, content: string): void {
  let meta = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!meta) {
    meta = document.createElement('meta');
    meta.setAttribute(attribute, key);
    document.head.appendChild(meta);
  }
  meta.setAttribute('content', content);
}

export function usePageMeta(title: string, description: string): void {
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = title;
    const normalizedPathname = pathname.replace(/\/+$/, '') || '/';
    const canonicalUrl = `${CANONICAL_ORIGIN}${normalizedPathname}`;

    updateMeta('name', 'description', description);
    updateMeta('property', 'og:url', canonicalUrl);
    updateMeta('property', 'og:title', title);
    updateMeta('property', 'og:description', description);
    updateMeta('name', 'twitter:title', title);
    updateMeta('name', 'twitter:description', description);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);
  }, [title, description, pathname]);
}
