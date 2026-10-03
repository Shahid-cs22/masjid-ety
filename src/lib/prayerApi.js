import { prayerConfig } from '../data/prayers.js';

export const MASJID_TIMEZONE = 'Asia/Kolkata';

/**
 * Returns today's calendar date as YYYY-MM-DD formatted specifically in Asia/Kolkata.
 * Strictly avoids UTC and visitor device timezone distortion.
 */
export function getMasjidTodayDate() {
  const formatter = new Intl.DateTimeFormat('en-CA', {
    timeZone: MASJID_TIMEZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  });
  return formatter.format(new Date());
}

/**
 * Adds or subtracts days from a YYYY-MM-DD date string using pure calendar arithmetic.
 */
export function addDaysToDateString(dateStr, days = 1) {
  const [year, month, day] = dateStr.split('-').map(Number);
  const dt = new Date(Date.UTC(year, month - 1, day + days));
  const y = dt.getUTCFullYear();
  const m = String(dt.getUTCMonth() + 1).padStart(2, '0');
  const d = String(dt.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/**
 * Validates the requested date against today's date in Asia/Kolkata.
 * Rejects yesterday and any past dates.
 * Accepts "today", "tomorrow", or "YYYY-MM-DD" string.
 *
 * @param {string|Date} dateInput
 * @returns {{ targetDateStr: string, todayDateStr: string, isToday: boolean, isTomorrow: boolean }}
 */
export function resolveAndValidateDate(dateInput = 'today') {
  const today = getMasjidTodayDate();

  let targetDateStr;
  if (!dateInput || dateInput === 'today') {
    targetDateStr = today;
  } else if (dateInput === 'tomorrow') {
    targetDateStr = addDaysToDateString(today, 1);
  } else if (typeof dateInput === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(dateInput)) {
    targetDateStr = dateInput;
  } else if (dateInput instanceof Date && !isNaN(dateInput)) {
    const formatter = new Intl.DateTimeFormat('en-CA', {
      timeZone: MASJID_TIMEZONE,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    });
    targetDateStr = formatter.format(dateInput);
  } else {
    throw new Error(`Invalid date format: ${dateInput}. Expected 'today', 'tomorrow', or 'YYYY-MM-DD'.`);
  }

  // Strict validation: Reject past dates!
  if (targetDateStr < today) {
    throw new Error(`Past dates (${targetDateStr}) are not supported. Only today (${today}), tomorrow, and future dates are available.`);
  }

  const tomorrowStr = addDaysToDateString(today, 1);

  return {
    targetDateStr,
    todayDateStr: today,
    isToday: targetDateStr === today,
    isTomorrow: targetDateStr === tomorrowStr
  };
}

/**
 * Fetch daily astronomical prayer timings from official AlAdhan API.
 * Uses exact Masjid coordinates (8.1201004, 77.3848515) and Asia/Kolkata timezone.
 * Enforces TODAY, TOMORROW, and FUTURE dates only. Never requests past dates.
 *
 * @param {string|Date} dateInput 'today' | 'tomorrow' | 'YYYY-MM-DD'
 * @returns {Promise<{ success: boolean, data?: object, error?: string, fromCache?: boolean, isToday: boolean, isTomorrow: boolean, dateStr: string }>}
 */
export async function getPrayerTimes(dateInput = 'today') {
  const { latitude, longitude, timezone } = prayerConfig.location;
  const { method, school, latitudeAdjustmentMethod } = prayerConfig.apiSettings;

  let dateMeta;
  try {
    dateMeta = resolveAndValidateDate(dateInput);
  } catch (validationErr) {
    console.warn('Prayer times date validation rejected:', validationErr.message);
    return {
      success: false,
      error: validationErr.message,
      isPastDateRejected: true
    };
  }

  const { targetDateStr, isToday, isTomorrow } = dateMeta;

  // Cache key separated by date and calculation settings: prayer-times:YYYY-MM-DD:m1:s1
  const cacheKey = `prayer-times:${targetDateStr}:m${method}:s${school}`;

  // 1. Check local cache first (if browser environment)
  try {
    if (typeof localStorage !== 'undefined') {
      const cached = localStorage.getItem(cacheKey);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (parsed && parsed.data && parsed.data.timings) {
          return {
            success: true,
            data: parsed.data,
            fromCache: true,
            dateStr: targetDateStr,
            isToday,
            isTomorrow
          };
        }
      }
    }
  } catch (e) {
    console.warn('Local cache read failed for prayer times', e);
  }

  // 2. Format date as DD-MM-YYYY for AlAdhan API endpoint
  const [year, month, day] = targetDateStr.split('-');
  const aladhanDateParam = `${day}-${month}-${year}`;

  const envBaseUrl = typeof import.meta !== 'undefined' && import.meta.env?.VITE_ALADHAN_BASE_URL;
  const aladhanBaseUrl = (envBaseUrl || 'https://api.aladhan.com/v1').replace(/\/+$/, '');
  const url = `${aladhanBaseUrl}/timings/${aladhanDateParam}?latitude=${latitude}&longitude=${longitude}&method=${method}&school=${school}&latitudeAdjustmentMethod=${latitudeAdjustmentMethod}&timezonestring=${encodeURIComponent(timezone)}`;

  try {
    const response = await fetch(url, {
      headers: { 'Accept': 'application/json' }
    });

    if (!response.ok) {
      throw new Error(`AlAdhan API responded with HTTP status ${response.status}`);
    }

    const json = await response.json();
    if (json.code === 200 && json.data) {
      // Cache response for this specific date
      try {
        if (typeof localStorage !== 'undefined') {
          localStorage.setItem(cacheKey, JSON.stringify(json));
        }
      } catch (cacheErr) {
        console.warn('Failed to cache prayer timings for date', targetDateStr, cacheErr);
      }

      return {
        success: true,
        data: json.data,
        fromCache: false,
        dateStr: targetDateStr,
        isToday,
        isTomorrow
      };
    } else {
      throw new Error(json.status || 'Invalid response from AlAdhan API');
    }
  } catch (error) {
    console.error(`AlAdhan API fetch error for date ${targetDateStr}:`, error);

    return {
      success: false,
      error: error.message || 'Unable to fetch prayer timings from AlAdhan',
      dateStr: targetDateStr,
      isToday,
      isTomorrow
    };
  }
}

// Backward-compatible alias for existing callers
export const fetchDailyPrayerTimes = getPrayerTimes;

/**
 * Convert 24-hour HH:MM time string to 12-hour AM/PM display
 */
export function format12Hour(time24) {
  if (!time24) return '--:--';
  const cleanTime = time24.split(' ')[0];
  const [hoursStr, minutesStr] = cleanTime.split(':');
  let hours = parseInt(hoursStr, 10);
  const minutes = minutesStr ? minutesStr.padStart(2, '0') : '00';
  if (isNaN(hours)) return time24;

  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12;
  hours = hours ? hours : 12;
  return `${String(hours).padStart(2, '0')}:${minutes} ${ampm}`;
}

/**
 * Determine the next upcoming prayer and compute exact remaining countdown.
 * ONLY valid when computing against today's prayer times.
 */
export function calculateNextPrayer(timings, now = new Date()) {
  if (!timings) return null;

  const prayerKeys = ['Fajr', 'Sunrise', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];

  const prayerTimesList = prayerKeys.map(key => {
    const rawTime = timings[key];
    if (!rawTime) return null;
    const cleanTime = rawTime.split(' ')[0];
    const [h, m] = cleanTime.split(':').map(Number);
    const prayerDate = new Date(now);
    prayerDate.setHours(h, m, 0, 0);
    return {
      key,
      date: prayerDate,
      rawTime: cleanTime
    };
  }).filter(Boolean);

  // Find the first prayer strictly after `now`
  let next = prayerTimesList.find(p => p.date > now);
  let isTomorrow = false;

  // If all prayers today have passed, next is tomorrow's Fajr
  if (!next) {
    const tomorrowFajr = prayerTimesList.find(p => p.key === 'Fajr');
    if (tomorrowFajr) {
      const tomorrowDate = new Date(tomorrowFajr.date);
      tomorrowDate.setDate(tomorrowDate.getDate() + 1);
      next = {
        key: 'Fajr',
        date: tomorrowDate,
        rawTime: tomorrowFajr.rawTime
      };
      isTomorrow = true;
    }
  }

  if (!next) return null;

  const diffMs = next.date.getTime() - now.getTime();
  const totalSeconds = Math.max(0, Math.floor(diffMs / 1000));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    key: next.key,
    date: next.date,
    rawTime: next.rawTime,
    formattedTime: format12Hour(next.rawTime),
    isTomorrow,
    totalSeconds,
    hours,
    minutes,
    seconds,
    countdownText: `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
  };
}
