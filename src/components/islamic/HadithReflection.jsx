import React from 'react';
import { useHadith } from '../../hooks/useHadith';
import { useLanguage } from '../../context/LanguageContext';
import { BookOpen, RefreshCw, CheckCircle2, AlertCircle } from 'lucide-react';
import Card from '../common/Card';
import Badge from '../common/Badge';

export default function HadithReflection() {
  const { hadith, loading, error, isFallback, refetch } = useHadith();
  const { language } = useLanguage();

  return (
    <section className="py-12 bg-gradient-to-b from-masjid-cream to-white w-full min-w-0">
      <div className="container-masjid-narrow">
        {/* Section Header */}
        <div className="text-center mb-6">
          <Badge variant="gold" size="sm" className="mb-2">
            {language === 'ta' ? 'தினசரி நற்போதனை' : 'Daily Islamic Reflection'}
          </Badge>
          <h2 className="text-2xl sm:text-3xl font-bold text-masjid-green">
            {language === 'ta' ? 'நபிகளாரின் பொன்மொழி' : 'Hadith of the Day'}
          </h2>
          <p className="text-xs sm:text-sm text-masjid-muted mt-1">
            {language === 'ta'
              ? 'அங்கீகரிக்கப்பட்ட நபிமொழித் தொகுப்புகளிலிருந்து தினசரி நற்சிந்தனை'
              : 'Authentic reflections from canonical Hadith collections'}
          </p>
        </div>

        {/* Hadith Card */}
        <Card variant="goldBorder" className="p-6 sm:p-8 relative bg-white/95">
          {loading ? (
            /* Skeleton Loading State */
            <div className="space-y-4 animate-pulse py-4">
              <div className="h-6 bg-masjid-cream-dark rounded w-3/4 mx-auto"></div>
              <div className="h-16 bg-masjid-cream-dark rounded w-full"></div>
              <div className="h-10 bg-masjid-cream-dark rounded w-5/6"></div>
              <div className="flex justify-between items-center pt-4">
                <div className="h-4 bg-masjid-cream-dark rounded w-24"></div>
                <div className="h-4 bg-masjid-cream-dark rounded w-20"></div>
              </div>
            </div>
          ) : error && !hadith ? (
            /* Error State */
            <div className="text-center py-6 text-slate-600">
              <AlertCircle className="w-8 h-8 text-amber-600 mx-auto mb-2" />
              <p className="text-sm font-medium">
                {language === 'ta' ? 'ஹதீஸை ஏற்றுவதில் சிரமம் ஏற்பட்டது' : 'Unable to load Hadith right now'}
              </p>
              <button
                type="button"
                onClick={() => refetch()}
                className="mt-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-masjid-green text-white text-xs font-semibold hover:bg-masjid-green-light"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>{language === 'ta' ? 'மீண்டும் முயற்சிக்க' : 'Retry'}</span>
              </button>
            </div>
          ) : hadith ? (
            /* Success State */
            <div className="space-y-6">
              {/* Arabic Text */}
              {hadith.arabic && (
                <div className="py-2">
                  <p
                    className="font-arabic text-xl sm:text-2xl lg:text-3xl text-masjid-green-deep leading-loose text-right font-normal select-text"
                    dir="rtl"
                  >
                    « {hadith.arabic} »
                  </p>
                </div>
              )}

              {/* English Translation */}
              <div className="border-t border-masjid-gold/20 pt-4">
                <p className="font-english text-base sm:text-lg text-slate-800 leading-relaxed italic">
                  "{hadith.english}"
                </p>
              </div>

              {/* Meta & Citations */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-gray-100 text-xs text-slate-600">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="inline-flex items-center gap-1 font-semibold text-masjid-green">
                    <BookOpen className="w-3.5 h-3.5 text-masjid-gold" />
                    <span>{hadith.collection}</span>
                  </span>

                  {hadith.hadithNumber && (
                    <span className="text-slate-500">
                      ({language === 'ta' ? 'எண்' : 'No.'}: {hadith.hadithNumber})
                    </span>
                  )}

                  {hadith.grade && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-[11px] font-semibold">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                      <span>{hadith.grade}</span>
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  {isFallback && (
                    <span className="text-[11px] text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                      {language === 'ta' ? 'நிலையான பதிவு' : 'Canonical Collection'}
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => refetch()}
                    title={language === 'ta' ? 'புதிய ஹதீஸை ஏற்றுக' : 'Load another Hadith'}
                    className="p-1.5 rounded-full text-slate-400 hover:text-masjid-green hover:bg-masjid-cream transition-colors"
                  >
                    <RefreshCw className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ) : null}
        </Card>
      </div>
    </section>
  );
}
