import { useState, useEffect, useCallback } from 'react';
import { fetchRandomHadith } from '../lib/hadithApi';

export function useHadith() {
  const [hadith, setHadith] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isFallback, setIsFallback] = useState(false);

  const loadHadith = useCallback(async (forceRefresh = false) => {
    setLoading(true);
    setError(null);

    const result = await fetchRandomHadith(forceRefresh);
    if (result.success && result.data) {
      setHadith(result.data);
      setIsFallback(Boolean(result.isFallback));
      setLoading(false);
    } else {
      setError(result.errorNotice || 'Unable to load Hadith');
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadHadith();
  }, [loadHadith]);

  return {
    hadith,
    loading,
    error,
    isFallback,
    refetch: () => loadHadith(true)
  };
}

export default useHadith;
