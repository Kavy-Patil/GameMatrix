import React, { useEffect } from 'react';
import { SITE_URL } from '../../config/site';

interface SEOProps {
  title?: string;
  description?: string;
  image?: string;
  type?: 'website' | 'article' | 'product';
  /** Path of the page, for example "/store" */
  canonicalUrl?: string;
  /** Keeps the page out of search engines */
  noIndex?: boolean;
}

const DEFAULT_TITLE = 'GameVault — PC Digital Game Catalog & Enquiry Platform';
const DEFAULT_DESCRIPTION =
  'Browse our catalog of PC games across Steam, Rockstar, EA, Ubisoft, and Battle.net. Manual enquiry and booking showcase.';
const DEFAULT_IMAGE =
  'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=80';

/** Sets a <meta> tag in the page head, creating it when it is not there yet. */
function setMetaTag(kind: 'name' | 'property', key: string, content: string) {
  let meta = document.head.querySelector<HTMLMetaElement>(`meta[${kind}="${key}"]`);
  if (!meta) {
    meta = document.createElement('meta');
    meta.setAttribute(kind, key);
    document.head.appendChild(meta);
  }
  meta.content = content;
}

export const SEO: React.FC<SEOProps> = ({
  title,
  description = DEFAULT_DESCRIPTION,
  image = DEFAULT_IMAGE,
  type = 'website',
  canonicalUrl,
  noIndex = false,
}) => {
  useEffect(() => {
    const fullTitle = title ? `${title} | GameVault` : DEFAULT_TITLE;
    // Search engines need full addresses here, not paths
    const pageUrl = new URL(canonicalUrl ?? window.location.pathname, SITE_URL).href;

    document.title = fullTitle;
    setMetaTag('name', 'description', description);
    setMetaTag('name', 'robots', noIndex ? 'noindex' : 'index, follow');

    setMetaTag('property', 'og:title', fullTitle);
    setMetaTag('property', 'og:description', description);
    setMetaTag('property', 'og:image', image);
    setMetaTag('property', 'og:type', type);
    setMetaTag('property', 'og:url', pageUrl);
    setMetaTag('property', 'og:site_name', 'GameVault');

    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', fullTitle);
    setMetaTag('name', 'twitter:description', description);
    setMetaTag('name', 'twitter:image', image);

    let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = document.createElement('link');
      link.rel = 'canonical';
      document.head.appendChild(link);
    }
    link.href = pageUrl;
  }, [title, description, image, type, canonicalUrl, noIndex]);

  return null;
};
