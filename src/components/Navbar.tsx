import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { UILabels } from '../data/i18n';
import { PageRoute } from '../types/jansetu';
import { getPathForRoute } from '../utils/schemeLogic';

interface NavbarProps {
  activePage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  labels: UILabels;
  bookmarkCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  activePage,
  onNavigate,
  labels,
  bookmarkCount,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: { id: PageRoute; label: string }[] = [
    { id: 'overview', label: labels.navOverview },
    { id: 'finder', label: labels.navFinder },
    { id: 'directory', label: labels.navDirectory },
    { id: 'compliances', label: labels.navCompliances },
    { id: 'states', label: labels.navStates },
    {
      id: 'bookmarks',
      label: bookmarkCount > 0 ? `${labels.navBookmarks} (${bookmarkCount})` : labels.navBookmarks,
    },
    { id: 'sync', label: labels.navSync },
  ];

  const handleSelect = (e: React.MouseEvent, page: PageRoute) => {
    e.preventDefault();
    onNavigate(page);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-6 px-6 py-3.5">
        {/* Zone 1: Single-line wordmark */}
        <a
          href="/"
          onClick={(e) => handleSelect(e, 'overview')}
          className="font-display text-2xl font-bold tracking-tight text-[#0B192C] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C2410C]"
        >
          JanSetu
        </a>

        {/* Zone 2: Concise single-line navigation links mapped to real routes */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-5 text-sm font-medium"
        >
          {navItems.map((item) => {
            const isActive =
              activePage === item.id ||
              (activePage === 'detail' && item.id === 'directory');
            return (
              <a
                key={item.id}
                href={getPathForRoute(item.id)}
                onClick={(e) => handleSelect(e, item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C2410C] ${
                  isActive
                    ? 'text-[#C2410C] font-semibold'
                    : 'text-slate-600 hover:text-[#0B192C]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[15px] h-[2.5px] bg-[#C2410C]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary CTA button + mobile menu trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={getPathForRoute('advisor')}
            onClick={(e) => handleSelect(e, 'advisor')}
            className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2410C] ${
              activePage === 'advisor'
                ? 'bg-[#0B192C] text-white'
                : 'bg-[#C2410C] text-white hover:bg-[#9A3412]'
            }`}
          >
            {labels.navAdvisorCta}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center rounded-lg border border-stone-200 p-2 text-slate-700 hover:bg-stone-50"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-stone-200 bg-white px-6 py-3 flex flex-col gap-1"
        >
          {navItems.map((item) => {
            const isActive = activePage === item.id;
            return (
              <a
                key={item.id}
                href={getPathForRoute(item.id)}
                onClick={(e) => handleSelect(e, item.id)}
                className={`text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
                  isActive
                    ? 'bg-amber-50 text-[#C2410C] font-semibold'
                    : 'text-slate-700 hover:bg-stone-50'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
};
