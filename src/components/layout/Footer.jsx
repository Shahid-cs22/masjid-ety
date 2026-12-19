import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Phone,
  Mail,
  HeartHandshake,
  Clock,
  ExternalLink,
  MessageCircle,
  Instagram,
  Facebook,
  Droplet,
  ShieldCheck,
  Bell,
  ArrowUpRight,
  Copy,
  Check
} from 'lucide-react';
import { siteConfig } from '../../data/site';
import { contactConfig } from '../../data/contact';
import { socialLinks } from '../../data/social';
import { navigationLinks } from '../../data/navigation';
import { copyToClipboard } from '../../lib/utils';

export default function Footer() {
  const [copiedKey, setCopiedKey] = useState(null);
  const currentYear = new Date().getFullYear();

  const handleCopy = async (key, value) => {
    const ok = await copyToClipboard(value);
    if (ok) {
      setCopiedKey(key);
      setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 2000);
    }
  };

  const PinterestIcon = ({ className = 'w-4 h-4' }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.477 2 12c0 4.237 2.636 7.855 6.356 9.312-.088-.791-.167-2.005.035-2.868.181-.78 1.172-4.97 1.172-4.97s-.299-.6-.299-1.486c0-1.39.806-2.428 1.81-2.428.852 0 1.264.64 1.264 1.408 0 .858-.546 2.14-.828 3.33-.236.995.5 1.807 1.48 1.807 1.778 0 3.144-1.874 3.144-4.58 0-2.393-1.72-4.068-4.176-4.068-2.845 0-4.516 2.135-4.516 4.34 0 .859.331 1.781.745 2.281a.3.3 0 0 1 .069.288l-.278 1.133c-.044.183-.145.223-.335.134-1.249-.581-2.03-2.407-2.03-3.874 0-3.154 2.292-6.052 6.608-6.052 3.469 0 6.165 2.473 6.165 5.776 0 3.447-2.173 6.22-5.19 6.22-1.013 0-1.965-.525-2.291-1.148l-.623 2.378c-.226.869-.835 1.958-1.244 2.621.937.29 1.931.446 2.962.446 5.523 0 10-4.477 10-10S17.523 2 12 2z" />
    </svg>
  );

  const getSocialIcon = (id) => {
    switch (id) {
      case 'whatsapp': return MessageCircle;
      case 'instagram': return Instagram;
      case 'facebook': return Facebook;
      case 'pinterest': return PinterestIcon;
      case 'blood-donors': return Droplet;
      default: return ExternalLink;
    }
  };

  const initiatives = [
    {
      to: '/prayer-times',
      icon: Clock,
      label: 'Daily Prayer Times'
    },
    {
      to: '/donate',
      icon: HeartHandshake,
      label: 'Land Support',
      highlight: true
    },
    {
      href: 'https://bloodhero-nagercoil.vercel.app/',
      icon: Droplet,
      label: 'Blood Donors Network',
      external: true
    },
    {
      to: '/administration',
      icon: ShieldCheck,
      label: 'Jamath Administration'
    },
    {
      to: '/announcements',
      icon: Bell,
      label: 'Official Notices'
    }
  ];

  const contactActions = [
    {
      key: 'email',
      href: `mailto:${contactConfig.email}`,
      icon: Mail,
      label: 'Email Us',
      value: contactConfig.email,
      copyValue: contactConfig.email,
      iconClass: 'bg-masjid-gold text-masjid-green-deep shadow-sm',
      labelClass: 'text-masjid-gold-light/90'
    },
    {
      key: 'phone',
      href: `tel:${siteConfig.contact.phone}`,
      icon: Phone,
      label: 'Call Office',
      value: siteConfig.contact.phone,
      copyValue: siteConfig.contact.phone,
      iconClass: 'bg-white/10 border border-white/15 text-masjid-gold-light',
      labelClass: 'text-white/60'
    },
    {
      key: 'whatsapp',
      href: `https://wa.me/${siteConfig.contact.whatsapp.replace(/[^0-9]/g, '')}`,
      external: true,
      icon: MessageCircle,
      label: 'WhatsApp',
      value: 'Message Directly',
      iconClass: 'bg-emerald-500/15 border border-emerald-400/25 text-emerald-300',
      labelClass: 'text-emerald-300/85'
    }
  ];

  return (
    <footer className="bg-gradient-to-b from-masjid-green-deep to-[#011f18] text-white border-t-2 border-masjid-gold/50 pt-10 sm:pt-12 pb-24 md:pb-10 w-full min-w-0 font-english">
      <div className="container-masjid">
        {/* Centered Bismillah Header */}
        <div className="text-center pb-8 mb-10 border-b border-white/10">
          <p
            className="font-arabic text-center text-amber-200 text-base sm:text-lg tracking-wide drop-shadow-[0_1px_8px_rgba(253,230,138,0.22)]"
            dir="rtl"
          >
            {siteConfig.bismillah.ar}
          </p>
        </div>

        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 w-full min-w-0">
          {/* Col 1: Masjid Intro (4 cols) */}
          <div className="sm:col-span-2 lg:col-span-4 space-y-4 min-w-0">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-full bg-masjid-cream p-1.5 shadow-soft border-2 border-masjid-gold/80 flex items-center justify-center shrink-0">
                <img
                  src="/images/general/masjid-emblem.png"
                  alt="Eathamozhi Masjid Emblem"
                  className="w-full h-full object-contain"
                  onError={(e) => { e.target.style.display = 'none'; }}
                />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="font-bold text-base sm:text-lg text-white leading-snug">
                  {siteConfig.name.en}
                </h3>
                <p className="text-xs text-masjid-gold-light font-medium mt-0.5">
                  {siteConfig.organization.en}
                </p>
              </div>
            </div>

            <p className="text-sm text-white/80 leading-relaxed text-left">
              A dedicated spiritual and community center operating under Eathamozhi Muslim Jamath &amp; Rahmanya Ilaingar Mandram, Kanyakumari District.
            </p>
          </div>

          {/* Col 2: Quick Links (2 cols) */}
          <div className="lg:col-span-2 min-w-0">
            <h4 className="font-bold text-xs text-masjid-gold-light uppercase tracking-wider mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm">
              {navigationLinks.slice(0, 6).map((item) => (
                <li key={item.path} className="min-w-0">
                  <Link
                    to={item.path}
                    className="text-white/80 hover:text-masjid-gold-light transition-colors duration-200 inline-block"
                  >
                    {item.label.en}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Key Initiatives & Support (3 cols) */}
          <div className="lg:col-span-3 min-w-0">
            <h4 className="font-bold text-xs text-masjid-gold-light uppercase tracking-wider mb-4">
              Initiatives &amp; Support
            </h4>
            <ul className="space-y-2.5 text-sm">
              {initiatives.map((item) => {
                const Icon = item.icon;
                const classes = `flex items-center gap-2.5 transition-colors duration-200 ${item.highlight
                  ? 'text-masjid-gold-light font-semibold hover:text-white'
                  : 'text-white/80 hover:text-masjid-gold-light'
                  }`;

                return (
                  <li key={item.label} className="min-w-0">
                    {item.external ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={classes}
                      >
                        <Icon className="w-4 h-4 text-masjid-gold shrink-0" />
                        <span className="truncate">{item.label}</span>
                      </a>
                    ) : (
                      <Link to={item.to} className={classes}>
                        <Icon className="w-4 h-4 text-masjid-gold shrink-0" />
                        <span className="truncate">{item.label}</span>
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Col 4: Direct Contact (3 cols) */}
          <div className="sm:col-span-2 lg:col-span-3 space-y-3 min-w-0">
            <h4 className="font-bold text-xs text-masjid-gold-light uppercase tracking-wider mb-4">
              Get in Touch
            </h4>

            {/* Contact Action Card */}
            <div className="rounded-2xl bg-white/[0.04] border border-white/10 divide-y divide-white/10 overflow-hidden shadow-soft">
              {contactActions.map((item) => {
                const Icon = item.icon;
                const isCopied = copiedKey === item.key;

                return (
                  <div
                    key={item.key}
                    className="group flex items-center justify-between gap-2.5 p-3 hover:bg-white/[0.05] transition-colors"
                  >
                    <a
                      href={item.href}
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noopener noreferrer' : undefined}
                      className="flex items-center gap-3 min-w-0 flex-1"
                    >
                      <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${item.iconClass}`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <span className={`block text-[10px] font-semibold uppercase tracking-wider leading-none ${item.labelClass}`}>
                          {item.label}
                        </span>
                        <span className="block text-xs sm:text-sm font-semibold text-white group-hover:text-masjid-gold-light transition-colors truncate mt-1">
                          {item.value}
                        </span>
                      </div>
                    </a>

                    {item.copyValue ? (
                      <button
                        type="button"
                        onClick={() => handleCopy(item.key, item.copyValue)}
                        aria-label={isCopied ? 'Copied' : `Copy ${item.label}`}
                        title={isCopied ? 'Copied!' : 'Copy'}
                        className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 transition-all duration-200 ${
                          isCopied
                            ? 'bg-emerald-500/20 border-emerald-400/50 text-emerald-300'
                            : 'bg-white/5 hover:bg-white/15 border-white/10 text-white/70 hover:text-white'
                        }`}
                      >
                        {isCopied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    ) : (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={item.label}
                        className="w-8 h-8 rounded-lg bg-white/5 group-hover:bg-emerald-500/20 border border-white/10 group-hover:border-emerald-400/40 text-white/70 group-hover:text-emerald-300 flex items-center justify-center shrink-0 transition-all duration-200"
                      >
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Bar: Utility Links (Left), Social Tiles (Center), Copyright (Right) */}
        <div className="mt-12 pt-7 border-t border-white/10 grid grid-cols-1 md:grid-cols-3 items-center gap-5 w-full min-w-0">
          {/* Left: Quick Utility Links */}
          <div className="flex items-center justify-center md:justify-start gap-5 flex-wrap text-xs text-white/75 order-2 md:order-1">
            <Link to="/donate" className="hover:text-masjid-gold-light transition-colors">
              Donate
            </Link>
            <Link to="/announcements" className="hover:text-masjid-gold-light transition-colors">
              Notices
            </Link>
            <Link to="/contact" className="hover:text-masjid-gold-light transition-colors">
              Contact
            </Link>
            <Link to="/admin" className="hover:text-masjid-gold-light transition-colors">
              Admin
            </Link>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event('open-subscribe-modal'))}
              className="text-masjid-gold-light hover:underline font-semibold transition-colors cursor-pointer"
            >
              Subscribe
            </button>
          </div>

          {/* Center: Square Rounded Social Icon Tiles */}
          <div className="flex items-center justify-center gap-2.5 flex-wrap order-1 md:order-2">
            {socialLinks.map((s) => {
              const IconComponent = getSocialIcon(s.id);
              return (
                <a
                  key={s.id}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-white/10 hover:bg-masjid-gold border border-white/10 hover:border-masjid-gold text-white hover:text-masjid-green-deep flex items-center justify-center transition-all duration-200"
                  aria-label={s.name}
                  title={s.name}
                >
                  <IconComponent className="w-4 h-4" />
                </a>
              );
            })}
          </div>

          {/* Right: Copyright */}
          <p className="text-xs text-white/65 text-center md:text-right order-3 min-w-0">
            &copy; {currentYear} {siteConfig.organization.en}
          </p>
        </div>
      </div>
    </footer>
  );
}
