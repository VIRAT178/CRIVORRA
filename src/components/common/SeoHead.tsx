import React, { useEffect } from 'react';

export interface SeoHeadProps {
  title: string;
  description: string;
  canonicalUrl: string;
  ogType?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogUrl?: string;
  twitterTitle?: string;
  twitterDescription?: string;
}

function upsertMetaTag(
  attribute: 'name' | 'property',
  key: string,
  content: string,
) {
  const selector = `meta[${attribute}="${key}"]`;
  const existing = document.head.querySelectorAll<HTMLMetaElement>(selector);

  if (existing.length === 0) {
    const meta = document.createElement('meta');
    meta.setAttribute(attribute, key);
    meta.setAttribute('content', content);
    document.head.appendChild(meta);
    return;
  }

  existing[0].setAttribute('content', content);
  for (let i = 1; i < existing.length; i++) {
    existing[i].remove();
  }
}

function upsertCanonicalLink(href: string) {
  const existing = document.head.querySelectorAll<HTMLLinkElement>(
    'link[rel="canonical"]',
  );

  if (existing.length === 0) {
    const link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    link.setAttribute('href', href);
    document.head.appendChild(link);
    return;
  }

  existing[0].setAttribute('href', href);
  for (let i = 1; i < existing.length; i++) {
    existing[i].remove();
  }
}

export const SeoHead: React.FC<SeoHeadProps> = ({
  title,
  description,
  canonicalUrl,
  ogType = 'website',
  ogTitle,
  ogDescription,
  ogUrl,
  twitterTitle,
  twitterDescription,
}) => {
  useEffect(() => {
    document.title = title;

    upsertMetaTag('name', 'description', description);
    upsertCanonicalLink(canonicalUrl);

    upsertMetaTag('property', 'og:type', ogType);
    upsertMetaTag('property', 'og:title', ogTitle ?? title);
    upsertMetaTag('property', 'og:description', ogDescription ?? description);
    upsertMetaTag('property', 'og:url', ogUrl ?? canonicalUrl);

    upsertMetaTag('name', 'twitter:title', twitterTitle ?? title);
    upsertMetaTag(
      'name',
      'twitter:description',
      twitterDescription ?? description,
    );
  }, [
    title,
    description,
    canonicalUrl,
    ogType,
    ogTitle,
    ogDescription,
    ogUrl,
    twitterTitle,
    twitterDescription,
  ]);

  return null;
};
