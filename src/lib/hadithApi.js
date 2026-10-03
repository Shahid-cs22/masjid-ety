/**
 * Hadith API integration with UmmahAPI (https://ummahapi.com)
 * Direct browser calls with date-based caching to prevent redundant requests
 */

const HADITH_CACHE_PREFIX = 'masjid_ety_hadith_';

export async function fetchRandomHadith(forceRefresh = false) {
  const todayKey = new Date().toISOString().split('T')[0];
  const cacheKey = `${HADITH_CACHE_PREFIX}${todayKey}`;

  // 1. Check date-based cache unless force refresh
  if (!forceRefresh) {
    try {
      const cached = localStorage.getItem(cacheKey);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (parsed && (parsed.arabic || parsed.text_ar || parsed.english || parsed.text_en)) {
          return { success: true, data: parsed, fromCache: true };
        }
      }
    } catch (e) {
      console.warn('Hadith cache read error', e);
    }
  }

  // 2. Fetch from UmmahAPI using centralized base URL
  const ummahBaseUrl = (import.meta.env.VITE_UMMAH_API_BASE_URL || 'https://ummahapi.com/api').replace(/\/+$/, '');
  const endpoints = [
    `${ummahBaseUrl}/hadith/random`,
    `${ummahBaseUrl}/hadith/bukhari/random`
  ];

  let lastError = null;

  for (const url of endpoints) {
    try {
      const response = await fetch(url, {
        headers: { 'Accept': 'application/json' },
        signal: AbortSignal.timeout(8000)
      });

      if (!response.ok) {
        throw new Error(`UmmahAPI responded with HTTP ${response.status}`);
      }

      const json = await response.json();
      const raw = json.data || json.hadith || json;

      if (raw) {
        const normalized = {
          arabic: raw.arabic || raw.text_ar || raw.hadith_ar || '',
          english: raw.english || raw.text_en || raw.hadith_en || raw.translation || '',
          collection: raw.collection || raw.book_name || 'Sahih Bukhari',
          bookNumber: raw.book || raw.bookNumber || '',
          hadithNumber: raw.hadithNumber || raw.number || raw.id || '',
          chapter: raw.chapter || raw.chapter_en || '',
          grade: raw.grade || raw.status || (raw.collection?.toLowerCase().includes('bukhari') ? 'Sahih' : null)
        };

        // Cache the normalized Hadith
        try {
          localStorage.setItem(cacheKey, JSON.stringify(normalized));
        } catch (cacheErr) {
          console.warn('Failed to cache Hadith', cacheErr);
        }

        return { success: true, data: normalized, fromCache: false };
      }
    } catch (err) {
      lastError = err;
      // Try next endpoint or continue
    }
  }

  // 3. Fallback: Authenticated canonical Hadith from Sahih Bukhari (Book 2, Hadith 13)
  const canonicalFallback = {
    arabic: "لاَ يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ",
    english: "The Prophet ﷺ said: 'None of you truly believes until he loves for his brother what he loves for himself.'",
    collection: "Sahih al-Bukhari",
    bookNumber: "2",
    hadithNumber: "13",
    chapter: "Belief (Faith)",
    grade: "Sahih",
    isFallback: true
  };

  return {
    success: true,
    data: canonicalFallback,
    fromCache: false,
    isFallback: true,
    errorNotice: lastError?.message || 'UmmahAPI temporarily unreachable'
  };
}
