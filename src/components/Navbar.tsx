import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ProjectLogo } from './ProjectLogo';

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Preparedness', href: '#preparedness' },
  { label: 'Disaster Information', href: '#disaster-info' },
  { label: 'Emergency Services', href: '#emergency-services' },
  { label: 'Team', href: '#team' },
];

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 inset-x-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Left: Simple Project Logo + Short Project Name */}
        <a
          href="#home"
          className="flex items-center gap-2.5 text-slate-900 hover:text-sky-600 transition-colors shrink-0"
        >
          <ProjectLogo size="sm" />
          <span className="text-sm sm:text-base font-bold tracking-tight whitespace-nowrap">
            CDPEIS <span className="font-normal text-slate-500 hidden sm:inline">· Community Safety</span>
          </span>
        </a>

        {/* Right: Clean Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-sky-600 transition-colors whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Light-Blue Highlighted Button: Emergency Help + Mobile Toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href="#emergency-services"
            className="inline-flex items-center justify-center px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 transition-colors whitespace-nowrap shrink-0"
          >
            Emergency Help
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Compact Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 py-3">
          <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:text-sky-600 hover:bg-sky-50/60 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};
