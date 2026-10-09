import React, { useMemo } from 'react';
import { formatBlogContent } from '../../utils/formatBlogContent';

/**
 * Accessible and secure component for rendering rich blog article content.
 * Supports both HTML markup and structured plain text.
 * Scoped under .blog-article-content for consistent typography matching the Events page.
 */
export default function BlogContent({ content, language = 'ta', className = '' }) {
  const sanitizedHtml = useMemo(() => {
    return formatBlogContent(content, language);
  }, [content, language]);

  if (!sanitizedHtml) {
    return null;
  }

  return (
    <div
      className={`blog-article-content text-slate-800 text-sm sm:text-base lg:text-[17px] leading-relaxed ${className}`}
      dangerouslySetInnerHTML={{ __html: sanitizedHtml }}
    />
  );
}
