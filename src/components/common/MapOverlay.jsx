import React, { useState, useEffect } from 'react';
import { useMap } from 'react-leaflet';
import L from 'leaflet';
import { MapPin, ExternalLink } from 'lucide-react';

/**
 * Helper to get the live formatted time in Asia/Kolkata (IST) timezone
 * e.g. "11:53 pm" matching reference image format
 */
function getIstTime() {
  try {
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Kolkata',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
    return formatter.format(new Date()).toLowerCase();
  } catch {
    return new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }).toLowerCase();
  }
}

/**
 * TOP-LEFT: "BASED IN" pill
 */
function BasedInBubble() {
  return (
    <div
      data-map-bubble="based-in"
      className="pointer-events-auto shrink-0"
    >
      <div className="inline-flex items-center px-2.5 py-1 sm:px-4 sm:py-2 rounded-full bg-white border border-slate-200/90 shadow-sm text-slate-800 text-[10px] sm:text-xs font-bold tracking-wider uppercase select-none">
        BASED IN
      </div>
    </div>
  );
}

/**
 * TOP-RIGHT: "View map ↗" button
 */
function ViewMapBubble({ directionsUrl }) {
  return (
    <div
      data-map-bubble="view-map"
      className="pointer-events-auto shrink-0"
    >
      <a
        href={directionsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 px-2.5 py-1 sm:px-4 sm:py-2 rounded-full bg-white hover:bg-slate-50 border border-slate-200/90 shadow-sm text-slate-800 text-[11px] xs:text-xs sm:text-sm font-semibold transition-colors cursor-pointer select-none group"
      >
        <span>View map</span>
        <ExternalLink className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-700 group-hover:text-slate-900 transition-colors shrink-0" />
      </a>
    </div>
  );
}

/**
 * BOTTOM-LEFT: Location Bubble "[pin] Eathamozhi · Tamil Nadu"
 */
function LocationBubble() {
  return (
    <div
      data-map-bubble="location"
      className="pointer-events-auto max-w-full"
    >
      <div className="inline-flex items-center gap-1 xs:gap-1.5 sm:gap-2 px-2.5 py-1 sm:px-4 sm:py-2 rounded-full bg-white border border-slate-200/90 shadow-sm text-slate-800 text-[10px] xs:text-xs sm:text-sm select-none leading-tight flex-wrap">
        <MapPin className="w-3 h-3 xs:w-3.5 xs:h-3.5 sm:w-4 sm:h-4 text-teal-600 shrink-0" />
        <span className="font-bold text-slate-900 whitespace-nowrap">Eathamozhi</span>
        <span className="text-slate-400 font-bold mx-0.5">·</span>
        <span className="text-slate-500 font-medium whitespace-nowrap">Tamil Nadu</span>
      </div>
    </div>
  );
}

/**
 * BOTTOM-RIGHT: Dynamic IST Time Bubble "11:53 pm  IST  ●"
 */
function TimeBubble() {
  const [time, setTime] = useState(() => getIstTime());

  useEffect(() => {
    const updateTime = () => setTime(getIstTime());
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      data-map-bubble="time"
      className="pointer-events-auto shrink-0 max-w-full"
    >
      <div className="inline-flex items-center gap-1.5 xs:gap-2 px-2.5 py-1 sm:px-4 sm:py-2 rounded-full bg-white border border-slate-200/90 shadow-sm text-slate-800 text-[10px] xs:text-xs sm:text-sm select-none">
        <span className="font-mono font-semibold text-slate-800 tracking-tight whitespace-nowrap">{time}</span>
        <span className="text-[9px] xs:text-[10px] sm:text-xs font-semibold text-slate-500 uppercase tracking-wide">IST</span>
        <span className="flex h-3 w-3 sm:h-3.5 sm:w-3.5 items-center justify-center rounded-full bg-teal-100 shrink-0">
          <span className="h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-teal-600"></span>
        </span>
      </div>
    </div>
  );
}

/**
 * Recenter control button positioned right below the ZoomControl inside Leaflet's control container
 */
export function MapRecenterControl({ position, zoomLevel }) {
  const map = useMap();

  useEffect(() => {
    if (!map) return;

    const control = L.control({ position: 'topright' });

    control.onAdd = function () {
      const container = L.DomUtil.create('div', 'leaflet-bar leaflet-control masjid-recenter-control');
      const button = L.DomUtil.create('a', '', container);
      button.href = '#';
      button.role = 'button';
      button.title = 'Recenter map';
      button.setAttribute('aria-label', 'Recenter to Eathamozhi Masjid');
      button.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/>
          <path d="M3 3v5h5"/>
        </svg>
      `;

      L.DomEvent.disableClickPropagation(container);
      L.DomEvent.disableScrollPropagation(container);

      L.DomEvent.on(button, 'click', function (e) {
        L.DomEvent.preventDefault(e);
        map.flyTo(position, zoomLevel, { duration: 1 });
      });

      return container;
    };

    control.addTo(map);

    return () => {
      control.remove();
    };
  }, [map, position, zoomLevel]);

  return null;
}

/**
 * Floating Map Overlay component containing all 4 UI bubbles
 */
export default function MapOverlay({ directionsUrl }) {
  return (
    <div className="absolute inset-0 pointer-events-none z-[400] p-2.5 xs:p-3 sm:p-4 flex flex-col justify-between overflow-hidden">
      {/* Top Floating Row */}
      <div className="flex flex-wrap items-start justify-between gap-2 w-full">
        <BasedInBubble />
        <ViewMapBubble directionsUrl={directionsUrl} />
      </div>

      {/* Bottom Floating Row */}
      <div className="flex flex-wrap items-end justify-between gap-2 w-full">
        <LocationBubble />
        <TimeBubble />
      </div>
    </div>
  );
}
