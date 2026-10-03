import React, { Component } from 'react';
import 'leaflet/dist/leaflet.css';
import { MapContainer, TileLayer, Marker, Popup, ZoomControl } from 'react-leaflet';
import L from 'leaflet';
import { MapPin, Navigation, Phone, Clock, ExternalLink } from 'lucide-react';
import { siteConfig, siteLocation } from '../../data/site';
import { useLanguage } from '../../context/LanguageContext';
import { getCartoTileConfig } from '../../lib/carto';
import Card from '../common/Card';
import Badge from '../common/Badge';
import MapOverlay, { MapRecenterControl } from '../common/MapOverlay';

// Leaflet default asset fallback configuration
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

// Custom Islamic Masjid Pin for Eathamozhi Muslim Mosque (Retina vector-sharp)
const createMasjidIcon = () => {
  return L.divIcon({
    className: 'masjid-leaflet-marker',
    html: `
      <div style="position: relative; width: 44px; height: 52px; display: flex; flex-direction: column; align-items: center;">
        <div style="
          width: 40px;
          height: 40px;
          background: #064e3b;
          border: 2.5px solid #c59b27;
          border-radius: 50%;
          box-shadow: 0 4px 14px rgba(6, 78, 59, 0.45);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #fdfbf7;
          cursor: pointer;
        ">
          <!-- Mosque Minaret / Crescent SVG Emblem -->
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#c59b27" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 2c-.8 1-2 2.5-2 4.5 0 2 1.2 3.5 2 4.5.8-1 2-2.5 2-4.5 0-2-1.2-3.5-2-4.5Z" fill="#c59b27" fill-opacity="0.3"/>
            <path d="M4 22V11c0-1.7 1.3-3 3-3h10c1.7 0 3 1.3 3 3v11"/>
            <path d="M9 22v-5a3 3 0 0 1 6 0v5"/>
            <circle cx="12" cy="2" r="0.5" fill="#c59b27"/>
          </svg>
        </div>
        <!-- Pin Pointer Tip -->
        <div style="
          width: 10px;
          height: 10px;
          background: #064e3b;
          border-right: 2.5px solid #c59b27;
          border-bottom: 2.5px solid #c59b27;
          transform: translateY(-5px) rotate(45deg);
        "></div>
      </div>
    `,
    iconSize: [44, 52],
    iconAnchor: [22, 50],
    popupAnchor: [0, -48],
  });
};

// Error Boundary wrapper ensuring the page never crashes if CARTO tiles fail
class MapErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.warn('CARTO Leaflet Map render error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export default function LocationMap() {
  const { t, language } = useLanguage();
  const { contact } = siteConfig;

  // Exact coordinates from centralized site location data: [8.1201004, 77.3848515]
  const position = [siteLocation.coordinates.latitude, siteLocation.coordinates.longitude];
  const zoomLevel = 17;

  // Retrieve authenticated CARTO Voyager basemap tile configuration from utility module
  const cartoConfig = getCartoTileConfig();

  // Bilingual strings according to active LanguageContext
  const directionsLabel = language === 'ta' ? 'வழியைப் பெற' : 'Get Directions';
  const popupTitle = language === 'ta' ? siteLocation.name.ta : siteLocation.name.en;
  const addressText = t(contact.address);

  // Fallback UI if CARTO tiles fail to load
  const fallbackUi = (
    <div className="w-full h-[320px] sm:h-[400px] lg:h-[460px] bg-masjid-cream rounded-2xl border-2 border-masjid-gold/30 p-6 flex flex-col items-center justify-center text-center space-y-4">
      <MapPin className="w-12 h-12 text-masjid-green animate-bounce" />
      <div>
        <h4 className="font-bold text-lg text-masjid-green">{popupTitle}</h4>
        <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-md">{addressText}</p>
        <span className="font-mono text-xs text-masjid-gold-dark mt-1 block">8.1201004° N, 77.3848515° E</span>
      </div>
      <a
        href={contact.directionsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-masjid-green text-white font-bold text-sm shadow-soft hover:bg-masjid-green-light"
      >
        <Navigation className="w-4 h-4 text-masjid-gold" />
        <span>{directionsLabel}</span>
      </a>
    </div>
  );

  return (
    <section className="py-14 sm:py-20 bg-white">
      <div className="container-masjid">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <Badge variant="green" className="mb-2">
            {language === 'ta' ? 'அமைவிடம்' : 'Location'}
          </Badge>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-masjid-green">
            {language === 'ta' ? 'பள்ளிவாசலை வந்தடையும் வழி' : 'Find & Visit Our Masjid'}
          </h2>
          <p className="text-xs sm:text-sm text-masjid-muted mt-1">
            {addressText}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start w-full min-w-0">
          {/* Info Card */}
          <div className="w-full min-w-0 lg:col-span-5 space-y-4">
            <Card className="p-4 sm:p-7 space-y-4 w-full">
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-masjid-green/10 text-masjid-green shrink-0 mt-0.5">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="font-bold text-sm text-slate-800">
                      {language === 'ta' ? 'முகவரி' : 'Address'}
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-600 mt-0.5 text-wrap-safe">
                      {addressText}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-masjid-gold/15 text-masjid-gold-dark shrink-0 mt-0.5">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="font-bold text-sm text-slate-800">
                      {language === 'ta' ? 'திறந்திருக்கும் நேரம்' : 'Open Hours'}
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-600 mt-0.5 text-wrap-safe">
                      {language === 'ta' ? 'தினசரி அதிகாலை 05:00 முதல் இரவு 09:30 வரை' : 'Daily from 05:00 AM to 09:30 PM'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-emerald-50 text-emerald-700 shrink-0 mt-0.5">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="font-bold text-sm text-slate-800">
                      {language === 'ta' ? 'அலைபேசி' : 'Phone'}
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                      <a href={`tel:${contact.phone}`} className="hover:text-masjid-green font-semibold">
                        {contact.phone}
                      </a>
                    </p>
                  </div>
                </div>
              </div>

              {/* Get Directions Button on Info Card */}
              <div className="pt-2">
                <a
                  href={contact.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl bg-masjid-green hover:bg-masjid-green-light text-white font-bold text-sm transition-all shadow-soft"
                >
                  <Navigation className="w-4 h-4 text-masjid-gold shrink-0" />
                  <span className="text-wrap-safe text-center">{directionsLabel}</span>
                </a>
              </div>
            </Card>
          </div>

          {/* Interactive Leaflet Map with CARTO Voyager Basemap Tiles */}
          <div className="w-full min-w-0 lg:col-span-7">
            <MapErrorBoundary fallback={fallbackUi}>
              <div className="w-full space-y-4 min-w-0">
                {/* Responsive Map Container (Mobile: 260-320px, Tablet: 400px, Desktop: 460px) */}
                <div data-responsive-intentional-overflow="map-wrapper" className="masjid-map-wrapper relative w-full h-[260px] xs:h-[320px] sm:h-[400px] lg:h-[460px] rounded-2xl overflow-hidden shadow-elevated border-2 border-masjid-cream-dark z-0 max-w-full min-w-0">
                  <MapContainer
                    center={position}
                    zoom={zoomLevel}
                    scrollWheelZoom={false}
                    zoomControl={false}
                    className="w-full h-full"
                    style={{ minHeight: '100%', width: '100%', zIndex: 1 }}
                  >
                    {/* CARTO Voyager Basemap TileLayer with API key and attribution from cartoConfig */}
                    <TileLayer
                      attribution={cartoConfig.attribution}
                      url={cartoConfig.tileUrl}
                      maxZoom={cartoConfig.maxZoom}
                    />

                    {/* Custom Zoom Controls */}
                    <ZoomControl position="topright" />

                    {/* Recenter Control */}
                    <MapRecenterControl position={position} zoomLevel={zoomLevel} />

                    {/* Masjid Marker positioned at exactly [8.1201004, 77.3848515] */}
                    <Marker position={position} icon={createMasjidIcon()}>
                      <Popup className="masjid-custom-popup">
                        <div className="p-2 space-y-1.5 min-w-[180px] max-w-[240px]">
                          <h4 className="font-bold text-sm text-[#064e3b] leading-tight m-0">
                            {popupTitle}
                          </h4>
                          <p className="text-xs text-slate-600 leading-snug m-0">
                            {addressText}
                          </p>
                          <p className="font-mono text-[11px] text-slate-500 m-0">
                            8.1201004° N, 77.3848515° E
                          </p>
                          <div className="pt-2 border-t border-gray-100">
                            <a
                              href={contact.directionsUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#064e3b] hover:text-[#c59b27] transition-colors"
                            >
                              <Navigation className="w-3.5 h-3.5 text-[#c59b27]" />
                              <span>{directionsLabel}</span>
                            </a>
                          </div>
                        </div>
                      </Popup>
                    </Marker>
                  </MapContainer>

                  {/* Floating Map UI Bubbles Overlay */}
                  <MapOverlay directionsUrl={contact.directionsUrl} />
                </div>

                {/* Get Directions Action Bar below Map */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-3.5 sm:p-4 rounded-xl bg-masjid-cream border border-masjid-gold/30">
                  <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-700">
                    <MapPin className="w-4 h-4 text-masjid-gold shrink-0" />
                    <span className="break-words">
                      <strong>{popupTitle}</strong> (8.1201004° N, 77.3848515° E)
                    </span>
                  </div>

                  <a
                    href={contact.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-masjid-green hover:bg-masjid-green-light text-white font-bold text-xs sm:text-sm transition-all duration-200 shadow-soft hover:shadow-md shrink-0 w-full sm:w-auto"
                  >
                    <Navigation className="w-4 h-4 text-masjid-gold" />
                    <span>{directionsLabel}</span>
                    <ExternalLink className="w-3.5 h-3.5 opacity-70" />
                  </a>
                </div>
              </div>
            </MapErrorBoundary>
          </div>
        </div>
      </div>
    </section>
  );
}
