import { useState, useEffect, useCallback, useRef } from 'react';
import {
  getPrayerTimes,
  calculateNextPrayer,
  getMasjidTodayDate,
  addDaysToDateString
} from '../lib/prayerApi';

export function usePrayerTimes(initialDate = 'today') {
  const [selectedDate, setSelectedDate] = useState(() => {
    if (initialDate === 'tomorrow') {
      return addDaysToDateString(getMasjidTodayDate(), 1);
    }
    if (initialDate === 'today' || !initialDate) {
      return getMasjidTodayDate();
    }
    const today = getMasjidTodayDate();
    return initialDate < today ? today : initialDate;
  });

  const [timings, setTimings] = useState(null);
  const [hijriDate, setHijriDate] = useState(null);
  const [gregorianDate, setGregorianDate] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [nextPrayer, setNextPrayer] = useState(null);
  const [isToday, setIsToday] = useState(true);
  const [isTomorrow, setIsTomorrow] = useState(false);

  const todayStr = getMasjidTodayDate();
  const currentDateRef = useRef(todayStr);

  const loadTimings = useCallback(async (targetDate) => {
    setLoading(true);
    setError(null);

    const result = await getPrayerTimes(targetDate);

    if (result.success && result.data) {
      setTimings(result.data.timings);
      setHijriDate(result.data.date?.hijri);
      setGregorianDate(result.data.date?.gregorian);
      setIsToday(Boolean(result.isToday));
      setIsTomorrow(Boolean(result.isTomorrow));

      // ONLY compute next prayer countdown when viewing TODAY
      if (result.isToday) {
        setNextPrayer(calculateNextPrayer(result.data.timings, new Date()));
      } else {
        setNextPrayer(null); // No misleading live countdown for tomorrow or future dates
      }
      setLoading(false);
    } else {
      setError(result.error || 'Failed to fetch prayer timings');
      setLoading(false);
    }
  }, []);

  // Fetch when selectedDate changes
  useEffect(() => {
    loadTimings(selectedDate);
  }, [selectedDate, loadTimings]);

  // Live countdown timer: ONLY active for TODAY
  useEffect(() => {
    if (!isToday || !timings) return;

    const timer = setInterval(() => {
      const now = new Date();
      const currentToday = getMasjidTodayDate();

      // Check for midnight day-rollover in Asia/Kolkata
      if (currentToday !== currentDateRef.current) {
        currentDateRef.current = currentToday;
        setSelectedDate(currentToday);
        return;
      }

      setNextPrayer(calculateNextPrayer(timings, now));
    }, 1000);

    return () => clearInterval(timer);
  }, [isToday, timings]);

  // Date Navigation Actions
  const goToToday = useCallback(() => {
    setSelectedDate(getMasjidTodayDate());
  }, []);

  const goToTomorrow = useCallback(() => {
    const today = getMasjidTodayDate();
    setSelectedDate(addDaysToDateString(today, 1));
  }, []);

  const goToPrevDay = useCallback(() => {
    const today = getMasjidTodayDate();
    // Strictly prevent navigating before today
    if (selectedDate <= today) return;
    const prevDay = addDaysToDateString(selectedDate, -1);
    setSelectedDate(prevDay < today ? today : prevDay);
  }, [selectedDate]);

  const goToNextDay = useCallback(() => {
    setSelectedDate(prev => addDaysToDateString(prev, 1));
  }, []);

  const setCustomDate = useCallback((newDateStr) => {
    const today = getMasjidTodayDate();
    if (!newDateStr) return;
    // Reject past dates by clamping to today
    if (newDateStr < today) {
      setSelectedDate(today);
      return;
    }
    setSelectedDate(newDateStr);
  }, []);

  const minSelectableDate = getMasjidTodayDate();
  const canGoPrev = selectedDate > minSelectableDate;
  const isFuture = !isToday && !isTomorrow;

  return {
    timings,
    hijriDate,
    gregorianDate,
    nextPrayer,
    loading,
    error,
    selectedDate,
    isToday,
    isTomorrow,
    isFuture,
    minSelectableDate,
    canGoPrev,
    goToToday,
    goToTomorrow,
    goToPrevDay,
    goToNextDay,
    setDate: setCustomDate,
    refetch: () => loadTimings(selectedDate)
  };
}

export default usePrayerTimes;
