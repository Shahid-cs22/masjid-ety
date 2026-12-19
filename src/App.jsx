import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import Navbar from './components/layout/Navbar';
import MobileNav from './components/layout/MobileNav';
import AnnouncementBar from './components/layout/AnnouncementBar';
import Footer from './components/layout/Footer';
import SubscribeModal from './components/common/SubscribeModal';

// Pages
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ActivitiesPage from './pages/ActivitiesPage';
import EventsPage from './pages/EventsPage';
import EventDetailPage from './pages/EventDetailPage';
import GalleryPage from './pages/GalleryPage';
import BlogPage from './pages/BlogPage';
import BlogDetailPage from './pages/BlogDetailPage';
import AnnouncementsPage from './pages/AnnouncementsPage';
import AdministrationPage from './pages/AdministrationPage';
import DonationPage from './pages/DonationPage';
import ContactPage from './pages/ContactPage';
import PrayerTimesPage from './pages/PrayerTimesPage';
import NotFoundPage from './pages/NotFoundPage';

// Scroll to top helper on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function MainLayout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [subscribeOpen, setSubscribeOpen] = useState(false);
  const { language } = useLanguage();

  useEffect(() => {
    const handleOpenMenu = () => setMobileMenuOpen(true);
    const handleOpenSubscribe = () => setSubscribeOpen(true);
    window.addEventListener('open-mobile-menu', handleOpenMenu);
    window.addEventListener('open-subscribe-modal', handleOpenSubscribe);
    return () => {
      window.removeEventListener('open-mobile-menu', handleOpenMenu);
      window.removeEventListener('open-subscribe-modal', handleOpenSubscribe);
    };
  }, []);

  return (
    <div className={`min-h-screen flex flex-col w-full min-w-0 ${language === 'ta' ? 'font-tamil' : 'font-english'}`}>
      <ScrollToTop />
      {/* 1. Announcement Bar */}
      <AnnouncementBar />

      {/* 2. Top Navigation */}
      <Navbar onOpenMobileMenu={() => setMobileMenuOpen(true)} />

      {/* 3. Mobile Navigation Drawer & Bottom Bar */}
      <MobileNav
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        onOpen={() => setMobileMenuOpen(true)}
      />

      {/* 4. Page View Content */}
      <main className="flex-1 w-full min-w-0 pb-20 md:pb-0">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/activities" element={<ActivitiesPage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/events/:slug" element={<EventDetailPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogDetailPage />} />
          <Route path="/announcements" element={<AnnouncementsPage />} />
          <Route path="/administration" element={<AdministrationPage />} />
          <Route path="/donate" element={<DonationPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/prayer-times" element={<PrayerTimesPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      {/* 5. Rich Islamic Footer */}
      <Footer />

      {/* 6. Website Subscribe Pop-up */}
      <SubscribeModal
        isOpen={subscribeOpen}
        onOpen={() => setSubscribeOpen(true)}
        onClose={() => setSubscribeOpen(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <MainLayout />
      </BrowserRouter>
    </LanguageProvider>
  );
}
