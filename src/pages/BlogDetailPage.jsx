import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { blogPosts } from '../data/blog';
import { Calendar, Clock, User, ArrowLeft, MessageCircle } from 'lucide-react';
import Card from '../components/common/Card';
import Badge from '../components/common/Badge';
import Button from '../components/common/Button';
import SEO from '../components/common/SEO';

export default function BlogDetailPage() {
  const { slug } = useParams();
  const { t, language } = useLanguage();

  const post = blogPosts.find(p => p.slug === slug);

  if (!post) {
    return (
      <div className="py-20 text-center bg-masjid-cream min-h-screen">
        <SEO pageKey="notFound" noindex={true} />
        <h2 className="text-2xl font-bold text-masjid-green mb-4">
          {language === 'ta' ? 'கட்டுரை கிடைக்கவில்லை' : 'Article Not Found'}
        </h2>
        <Button to="/blog" variant="primary">
          {language === 'ta' ? 'பதிவுகள் பக்கத்திற்கு திரும்புக' : 'Back to Blog'}
        </Button>
      </div>
    );
  }

  const titleText = `${t(post.title)} | ${language === 'ta' ? 'ஈத்தாமொழி பள்ளிவாசல்' : 'Eathamozhi Masjid'}`;
  const descText = t(post.excerpt);
  const shareText = `${t(post.title)} - Eathamozhi Masjid Blog:`;
  const shareWhatsAppUrl = `https://wa.me/?text=${encodeURIComponent(shareText + ' ' + window.location.href)}`;

  const articleSchema = {
    '@type': 'BlogPosting',
    headline: post.title.en || post.title.ta,
    description: post.excerpt.en || post.excerpt.ta,
    image: [
      `https://masjid-ety.vercel.app${post.image}`
    ],
    datePublished: post.date,
    dateModified: post.date,
    author: {
      '@type': 'Person',
      name: 'Mohamed Shahid'
    },
    publisher: {
      '@type': 'Organization',
      name: 'Rahmanya Ilaingar Mandram',
      logo: {
        '@type': 'ImageObject',
        url: 'https://masjid-ety.vercel.app/images/general/masjid-emblem.png'
      }
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://masjid-ety.vercel.app/blog/${post.slug}`
    }
  };

  return (
    <div className="py-8 sm:py-12 bg-masjid-cream min-h-screen">
      <SEO
        customTitle={titleText}
        customDescription={descText}
        image={post.image}
        imageAlt={t(post.title)}
        type="article"
        customCanonical={`https://masjid-ety.vercel.app/blog/${post.slug}`}
        jsonLd={articleSchema}
      />
      <div className="container-masjid-narrow space-y-6 sm:space-y-8">
        {/* Back Link */}
        <Link
          to="/blog"
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-masjid-green hover:text-masjid-gold transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{language === 'ta' ? 'அனைத்து பதிவுகளுக்கும் திரும்புக' : 'Back to All Articles'}</span>
        </Link>

        {/* Article Container */}
        <Card className="overflow-hidden bg-white p-4 xs:p-6 sm:p-10 lg:p-12 space-y-6 sm:space-y-8">
          {/* Header Metadata */}
          <div className="space-y-4">
            <Badge variant="gold">
              {t(post.category)}
            </Badge>

            <h1 className="text-xl xs:text-2xl sm:text-4xl lg:text-5xl font-bold text-masjid-green leading-snug">
              {t(post.title)}
            </h1>

            <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs sm:text-sm text-slate-500 pt-2 border-b border-gray-100 pb-4">
              <span className="flex items-center gap-1.5">
                <User className="w-4 h-4 text-masjid-gold" />
                <span className="font-semibold text-slate-800">{t(post.author.name)}</span>
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-masjid-gold" />
                <span>{t(post.dateFormatted)}</span>
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-masjid-gold" />
                <span>{t(post.readTime)}</span>
              </span>
            </div>
          </div>

          {/* Featured Image */}
          {post.image && (
            <div className="rounded-2xl overflow-hidden shadow-soft max-h-96 w-full bg-gray-100">
              <img
                src={post.image}
                alt={t(post.title)}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {/* Article Body Content */}
          <div className="text-slate-800 text-xs sm:text-base leading-relaxed space-y-4 whitespace-pre-line text-left sm:text-justify">
            {t(post.content)}
          </div>

          {/* Share */}
          <div className="pt-6 sm:pt-8 border-t border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              {language === 'ta' ? 'கட்டுரையை பகிர்க:' : 'Share this article:'}
            </span>

            <a
              href={shareWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm transition-colors shadow-soft w-full sm:w-auto"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{language === 'ta' ? 'வாட்ஸ்அப்பில் பகிரவும்' : 'Share on WhatsApp'}</span>
            </a>
          </div>
        </Card>
      </div>
    </div>
  );
}
