import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { SITE_METADATA, seoPages } from '../../data/seo';

/**
 * Safely updates or creates a <meta> element in document.head
 */
function setMetaTag(attributeName, attributeValue, content) {
  if (typeof document === 'undefined') return;
  const selector = `meta[${attributeName}="${attributeValue}"]`;
  let element = document.head.querySelector(selector);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attributeName, attributeValue);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content || '');
}

/**
 * Safely updates or creates a <link rel="..."> element in document.head
 */
function setLinkTag(rel, href) {
  if (typeof document === 'undefined') return;
  const selector = `link[rel="${rel}"]`;
  let element = document.head.querySelector(selector);
  if (!element) {
    element = document.createElement('link');
    element.setAttribute('rel', rel);
    document.head.appendChild(element);
  }
  element.setAttribute('href', href);
}

/**
 * Safely updates or creates the Schema.org JSON-LD script tag
 */
function setJsonLd(schemaObj) {
  if (typeof document === 'undefined') return;
  let script = document.getElementById('masjid-schema');
  if (!script) {
    script = document.createElement('script');
    script.id = 'masjid-schema';
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(schemaObj, null, 2);
}

/**
 * Normalizes relative image URLs to absolute URLs
 */
function toAbsoluteUrl(url) {
  if (!url) return SITE_METADATA.defaultImage;
  if (url.startsWith('http://') || url.startsWith('https://')) return url;
  const cleanPath = url.startsWith('/') ? url : `/${url}`;
  return `${SITE_METADATA.siteUrl}${cleanPath}`;
}

export default function SEO({
  pageKey,
  customTitle,
  customDescription,
  image,
  imageAlt,
  type = 'website',
  customCanonical,
  noindex = false,
  jsonLd
}) {
  const { language } = useLanguage();
  const location = useLocation();

  useEffect(() => {
    // 1. Language determination & HTML attribute
    const lang = language === 'en' ? 'en' : 'ta';
    document.documentElement.lang = lang;
    const ogLocale = lang === 'ta' ? 'ta_IN' : 'en_IN';

    // 2. Resolve Title & Description
    const pageConfig = pageKey ? seoPages[pageKey] : null;
    const localizedPage = pageConfig ? pageConfig[lang] : null;

    let title = customTitle || localizedPage?.title;
    if (!title) {
      title = lang === 'ta'
        ? `${SITE_METADATA.name.ta} | ${SITE_METADATA.name.en}`
        : `${SITE_METADATA.name.en} | ${SITE_METADATA.name.ta}`;
    }

    let description = customDescription || localizedPage?.description;
    if (!description) {
      description = seoPages.home[lang].description;
    }

    // Update document title
    document.title = title;

    // 3. Resolve Canonical URL
    let canonicalUrl;
    if (customCanonical) {
      canonicalUrl = customCanonical.startsWith('http')
        ? customCanonical
        : `${SITE_METADATA.siteUrl}${customCanonical.startsWith('/') ? '' : '/'}${customCanonical}`;
    } else if (pageConfig?.canonicalPath) {
      canonicalUrl = `${SITE_METADATA.siteUrl}${pageConfig.canonicalPath}`;
    } else {
      const cleanPath = location.pathname === '/' ? '/' : location.pathname.replace(/\/$/, '');
      canonicalUrl = `${SITE_METADATA.siteUrl}${cleanPath}`;
    }

    // 4. Resolve Image
    const ogImage = toAbsoluteUrl(image);
    const resolvedImageAlt = imageAlt || (lang === 'ta' ? SITE_METADATA.name.ta : SITE_METADATA.name.en);

    // 5. Update Core Meta Tags
    setMetaTag('name', 'description', description);
    setMetaTag('name', 'author', SITE_METADATA.author);
    setMetaTag('name', 'publisher', SITE_METADATA.publisher);
    setMetaTag('name', 'keywords', SITE_METADATA.keywords);
    setMetaTag('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow');
    setMetaTag('name', 'theme-color', SITE_METADATA.themeColor);

    // 6. Update Canonical Link
    setLinkTag('canonical', canonicalUrl);

    // 7. Update Open Graph Tags
    setMetaTag('property', 'og:type', type);
    setMetaTag('property', 'og:site_name', SITE_METADATA.name.en);
    setMetaTag('property', 'og:title', title);
    setMetaTag('property', 'og:description', description);
    setMetaTag('property', 'og:url', canonicalUrl);
    setMetaTag('property', 'og:locale', ogLocale);
    setMetaTag('property', 'og:image', ogImage);
    setMetaTag('property', 'og:image:alt', resolvedImageAlt);
    setMetaTag('property', 'og:image:width', '1200');
    setMetaTag('property', 'og:image:height', '630');

    // 8. Update Twitter / X Tags
    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', title);
    setMetaTag('name', 'twitter:description', description);
    setMetaTag('name', 'twitter:image', ogImage);
    setMetaTag('name', 'twitter:image:alt', resolvedImageAlt);

    // 9. Structured Data (Schema.org)
    const baseMosqueSchema = {
      '@context': 'https://schema.org',
      '@type': 'Mosque',
      name: SITE_METADATA.name.en,
      alternateName: [
        SITE_METADATA.name.ta,
        'Eathamozhi Muslim Mosque',
        "Eathamozhi Jumu'ah Masjid",
        'Eathamozhi Muslim Jamath'
      ],
      url: SITE_METADATA.siteUrl,
      logo: SITE_METADATA.logo,
      image: ogImage,
      description: description,
      author: {
        '@type': 'Person',
        name: SITE_METADATA.author
      },
      publisher: {
        '@type': 'Organization',
        name: SITE_METADATA.publisher,
        logo: {
          '@type': 'ImageObject',
          url: SITE_METADATA.logo
        }
      },
      address: {
        '@type': 'PostalAddress',
        streetAddress: SITE_METADATA.address.streetAddress,
        addressLocality: SITE_METADATA.address.addressLocality,
        addressRegion: SITE_METADATA.address.addressRegion,
        postalCode: SITE_METADATA.address.postalCode,
        addressCountry: SITE_METADATA.address.addressCountry
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: SITE_METADATA.coordinates.latitude,
        longitude: SITE_METADATA.coordinates.longitude
      },
      telephone: SITE_METADATA.contact.phone,
      email: SITE_METADATA.contact.email,
      sameAs: SITE_METADATA.sameAs
    };

    if (jsonLd) {
      // Merge with custom structured data (e.g. Event or Article)
      const graphSchema = {
        '@context': 'https://schema.org',
        '@graph': [baseMosqueSchema, jsonLd]
      };
      setJsonLd(graphSchema);
    } else {
      setJsonLd(baseMosqueSchema);
    }
  }, [
    language,
    location.pathname,
    pageKey,
    customTitle,
    customDescription,
    image,
    imageAlt,
    type,
    customCanonical,
    noindex,
    jsonLd
  ]);

  return null;
}
