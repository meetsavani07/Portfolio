import { useEffect } from 'react';
import { SITE_CONFIG } from '../constants/seo';

interface SEOOptions {
  title: string;
  description?: string;
  keywords?: string[];
  canonicalPath?: string;
  ogType?: 'website' | 'article' | 'profile';
  jsonLd?: object | object[];
  noindex?: boolean;
}

const BASE_URL = SITE_CONFIG.url;

function setMeta(selector: string, attr: string, value: string) {
  let el = document.head.querySelector(selector) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    const [, name] = selector.match(/\[(?:name|property)="(.+)"\]/) || [];
    if (selector.startsWith('meta[name')) {
      el.setAttribute('name', name);
    } else {
      el.setAttribute('property', name);
    }
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

function setCanonical(href: string) {
  let link = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function setJsonLd(id: string, data: object | object[]) {
  let script = document.head.querySelector(`script[data-seo-id="${id}"]`) as HTMLScriptElement | null;
  const content = JSON.stringify(data);
  if (!script) {
    script = document.createElement('script');
    script.type = 'application/ld+json';
    script.setAttribute('data-seo-id', id);
    document.head.appendChild(script);
  }
  script.textContent = content;
}

export function useSEO({
  title,
  description = SITE_CONFIG.description,
  keywords,
  canonicalPath = '/',
  ogType = 'website',
  jsonLd,
  noindex = false,
}: SEOOptions) {
  useEffect(() => {
    const fullTitle =
      title === SITE_CONFIG.name
        ? `${SITE_CONFIG.name} — ${SITE_CONFIG.profession}`
        : `${title} | ${SITE_CONFIG.name}`;
    document.title = fullTitle;

    setMeta('meta[name="description"]', 'content', description);
    setMeta('meta[name="robots"]', 'content', noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large, max-snippet:-1');

    if (keywords && keywords.length) {
      setMeta('meta[name="keywords"]', 'content', keywords.join(', '));
    }

    const canonicalUrl = `${BASE_URL}${canonicalPath}`;
    setCanonical(canonicalUrl);

    setMeta('meta[property="og:title"]', 'content', fullTitle);
    setMeta('meta[property="og:description"]', 'content', description);
    setMeta('meta[property="og:url"]', 'content', canonicalUrl);
    setMeta('meta[property="og:type"]', 'content', ogType);
    setMeta('meta[property="og:image"]', 'content', `${BASE_URL}/og-image.png`);

    setMeta('meta[name="twitter:title"]', 'content', fullTitle);
    setMeta('meta[name="twitter:description"]', 'content', description);
    setMeta('meta[name="twitter:url"]', 'content', canonicalUrl);
    setMeta('meta[name="twitter:image"]', 'content', `${BASE_URL}/og-image.png`);

    if (jsonLd) {
      if (Array.isArray(jsonLd)) {
        jsonLd.forEach((schema, i) =>
          setJsonLd(`page-${i}`, schema),
        );
      } else {
        setJsonLd('page', jsonLd);
      }
    }
  }, [title, description, keywords, canonicalPath, ogType, jsonLd, noindex]);
}
