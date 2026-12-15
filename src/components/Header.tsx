import React from 'react';
import type { AppRoute } from '../types/liturgy';

interface HeaderProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
  savedCount: number;
  onOpenSaved: () => void;
}

const NAV_ITEMS: Array<{ route: AppRoute; label: string; hash: string }> = [
  { route: 'liturgia', label: 'Liturgia', hash: '#/liturgia' },
  { route: 'lecturas', label: 'Lecturas', hash: '#/lecturas' },
  { route: 'santoral', label: 'Santoral', hash: '#/santoral' },
  { route: 'angelus', label: 'Ángelus', hash: '#/angelus' },
  { route: 'reflexiones', label: 'Reflexiones', hash: '#/reflexiones' },
  { route: 'moniciones', label: 'Moniciones', hash: '#/moniciones' },
  { route: 'noticias', label: 'Noticias', hash: '#/noticias' },
];

export const Header: React.FC<HeaderProps> = ({
  currentRoute,
  onNavigate,
  savedCount,
  onOpenSaved,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-[#FAFAF9]/95 backdrop-blur-sm border-b border-stone-200 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('inicio');
          }}
          aria-current={currentRoute === 'inicio' ? 'page' : undefined}
          className="font-serif text-xl sm:text-2xl font-semibold tracking-tight text-stone-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-stone-900"
        >
          Seminarista al Día
        </a>

        <nav
          aria-label="Secciones principales"
          className="hidden lg:flex items-center gap-5 text-sm font-medium text-stone-600"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = currentRoute === item.route;
            return (
              <a
                key={item.route}
                href={item.hash}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.route);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`transition-colors whitespace-nowrap shrink-0 py-2 underline-offset-4 ${
                  isActive
                    ? 'text-stone-950 font-semibold underline decoration-stone-900'
                    : 'hover:text-stone-950 hover:underline'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenSaved}
            className="px-4 py-2 min-h-[40px] text-xs sm:text-sm font-medium text-stone-50 bg-stone-900 hover:bg-stone-800 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900"
          >
            Mis preparaciones ({savedCount})
          </button>
        </div>
      </div>
    </header>
  );
};
