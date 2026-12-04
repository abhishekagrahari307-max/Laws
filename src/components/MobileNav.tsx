import React from 'react';
import { Bot, LayoutGrid } from 'lucide-react';
import { BOTTOM_NAV, NavTarget, navLabel } from '../data/navigation';
import { AppView, LanguageMode } from '../types/legal';

interface MobileBottomNavProps {
  lang: LanguageMode;
  currentView: AppView;
  moreOpen: boolean;
  onNavigateTo: (target: NavTarget) => void;
  onOpenMore: () => void;
}

/**
 * Phone / tablet bottom navigation (hidden from lg up, where the header mega menu takes over).
 * Four primary destinations + "All" which opens the existing all-modules drawer (Sidebar).
 */
export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  lang,
  currentView,
  moreOpen,
  onNavigateTo,
  onOpenMore,
}) => {
  const anyActive = BOTTOM_NAV.some((i) => i.activeViews.includes(currentView));
  return (
    <nav
      aria-label={lang === 'hi' ? 'निचला नेविगेशन' : 'Bottom navigation'}
      className="bottom-nav lg:hidden fixed bottom-0 inset-x-0 z-30"
    >
      <ul className="flex items-stretch max-w-xl mx-auto px-1">
        {BOTTOM_NAV.map((item) => {
          const Icon = item.icon;
          const active = !moreOpen && item.activeViews.includes(currentView);
          return (
            <li key={item.id} className="flex flex-1 min-w-0">
              <button
                type="button"
                className="bottom-nav-item"
                data-active={active}
                aria-current={active ? 'page' : undefined}
                onClick={() => onNavigateTo(item.target)}
              >
                <Icon className="w-5 h-5" aria-hidden="true" />
                <span className="truncate max-w-full px-1">{navLabel(lang, item)}</span>
              </button>
            </li>
          );
        })}
        <li className="flex flex-1 min-w-0">
          <button
            type="button"
            className="bottom-nav-item"
            data-active={moreOpen || !anyActive}
            aria-expanded={moreOpen}
            aria-haspopup="dialog"
            onClick={onOpenMore}
          >
            <LayoutGrid className="w-5 h-5" aria-hidden="true" />
            <span className="truncate max-w-full px-1">{lang === 'hi' ? 'सभी' : 'All'}</span>
          </button>
        </li>
      </ul>
    </nav>
  );
};

interface VidhiAiFabProps {
  lang: LanguageMode;
  onOpen: () => void;
}

/** Floating VidhiAI launcher for phones / tablets (desktop has VidhiAI in the header nav). */
export const VidhiAiFab: React.FC<VidhiAiFabProps> = ({ lang, onOpen }) => (
  <button
    type="button"
    onClick={onOpen}
    aria-label={lang === 'hi' ? 'विधि AI सहायक खोलें' : 'Open VidhiAI legal assistant'}
    className="vidhi-fab lg:hidden inline-flex items-center justify-center gap-2 h-12 w-12 sm:w-auto sm:pl-3.5 sm:pr-4 rounded-full font-bold text-[13px] cursor-pointer"
  >
    <Bot className="w-5 h-5" aria-hidden="true" />
    <span className="hidden sm:inline">VidhiAI</span>
  </button>
);
