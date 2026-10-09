import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { blogPosts } from '../data/blog';
import { Calendar, Clock, ArrowRight, User } from 'lucide-react';
import Card from '../components/common/Card';
import Badge from '../components/common/Badge';
import SEO from '../components/common/SEO';

export default function BlogPage() {
  const { t, language } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Extract unique categories from existing blog posts preserving bilingual data
  const categories = useMemo(() => {
    const cats = [];
    const seen = new Set();
    for (const post of blogPosts) {
      const key = post.category?.en || post.category?.ta;
      if (key && !seen.has(key)) {
        seen.add(key);
        cats.push(post.category);
      }
    }
    return cats;
  }, []);

  const filteredPosts = selectedCategory === 'all'
    ? blogPosts
    : blogPosts.filter(p => (p.category?.en === selectedCategory || p.category?.ta === selectedCategory));

  return (
    <div className="py-8 sm:py-12 bg-masjid-cream min-h-screen">
      <SEO pageKey="blog" />
      <div className="container-masjid space-y-8 sm:space-y-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <Badge variant="green">
            {language === 'ta' ? 'இஸ்லாமிய கட்டுரைகள்' : 'Islamic Articles'}
          </Badge>
          <h1 className="text-2xl xs:text-3xl sm:text-5xl font-bold text-masjid-green">
            {language === 'ta' ? 'இஸ்லாமிய பதிவுகள் & சிந்தனைகள்' : 'Islamic Blog & Insights'}
          </h1>
          <p className="text-xs sm:text-base text-slate-600">
            {language === 'ta'
              ? 'குர்ஆன், சுன்னத், தொழுகை ஒழுக்கங்கள் மற்றும் சமூக சிந்தனைகள் குறித்த பயனுள்ள கட்டுரைகள்.'
              : 'Enlightening articles on Islamic jurisprudence, prophetic character, and community ethics.'}
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap justify-center gap-2 xs:gap-3">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`px-3 xs:px-4 py-1.5 xs:py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
              selectedCategory === 'all'
                ? 'bg-masjid-green text-white shadow-soft'
                : 'bg-white text-slate-600 border border-gray-200 hover:border-masjid-gold'
            }`}
          >
            {language === 'ta' ? 'அனைத்து கட்டுரைகள்' : 'All Articles'}
          </button>
          {categories.map((cat) => {
            const catKey = cat.en || cat.ta;
            const isSelected = selectedCategory === catKey;
            return (
              <button
                key={catKey}
                type="button"
                onClick={() => setSelectedCategory(catKey)}
                className={`px-3 xs:px-4 py-1.5 xs:py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                  isSelected
                    ? 'bg-masjid-green text-white shadow-soft'
                    : 'bg-white text-slate-600 border border-gray-200 hover:border-masjid-gold'
                }`}
              >
                {t(cat)}
              </button>
            );
          })}
        </div>

        {/* Blog Posts Grid */}
        {filteredPosts.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-xl border border-gray-100 p-8">
            <p className="text-slate-600 text-sm sm:text-base">
              {language === 'ta' ? 'இப்பிரிவில் கட்டுரைகள் எதுவும் இல்லை.' : 'No articles found in this category.'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 w-full min-w-0">
            {filteredPosts.map((post) => (
              <Card key={post.id} className="flex flex-col h-full bg-white">
                {/* Cover Image */}
                <div className="h-44 xs:h-52 overflow-hidden bg-gray-100 relative">
                  <img
                    src={post.image}
                    alt={t(post.title)}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3">
                    <Badge variant="gold" size="xs">
                      {t(post.category)}
                    </Badge>
                  </div>
                </div>

                {/* Body */}
                <div className="p-4 xs:p-6 flex-1 flex flex-col justify-between space-y-4 min-w-0">
                  <div className="space-y-3 min-w-0">
                    <div className="flex items-center gap-2 xs:gap-3 text-xs text-slate-500 flex-wrap min-w-0">
                      <span className="inline-flex items-center gap-1 shrink-0">
                        <Calendar className="w-3.5 h-3.5 text-masjid-gold" />
                        <span>{t(post.dateFormatted)}</span>
                      </span>
                      <span className="inline-flex items-center gap-1 shrink-0">
                        <Clock className="w-3.5 h-3.5 text-masjid-gold" />
                        <span>{t(post.readTime)}</span>
                      </span>
                    </div>

                    <h3 className="font-bold text-lg text-slate-900 leading-snug line-clamp-2">
                      {t(post.title)}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-600 line-clamp-3 leading-relaxed text-justify">
                      {t(post.excerpt)}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-xs text-slate-600">
                      <User className="w-3.5 h-3.5 text-masjid-gold" />
                      <span className="truncate max-w-[150px]">{t(post.author.name)}</span>
                    </div>

                    <Link
                      to={`/blog/${post.slug}`}
                      className="text-xs sm:text-sm font-bold text-masjid-green hover:text-masjid-gold flex items-center gap-1"
                    >
                      <span>{language === 'ta' ? 'வாசிக்க' : 'Read Article'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
