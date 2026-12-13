import React from 'react';
import {
  Bell,
  CalendarDays,
  GraduationCap,
  Home,
  LogOut,
  Moon,
  Sun,
  UserRound,
} from 'lucide-react';
import { STUDENT_PROFILE } from '../data/pupData';
import { TabId } from '../types/portal';
import { PupCrest, StudentAvatar } from './PupCrest';

interface PortalShellProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  unreadNoticesCount: number;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  onRequestSignOut: () => void;
  children: React.ReactNode;
}

const NAV_ITEMS: { id: TabId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'schedule', label: 'Schedule', icon: CalendarDays },
  { id: 'grades', label: 'Grades', icon: GraduationCap },
  { id: 'notices', label: 'Notices', icon: Bell },
  { id: 'profile', label: 'Profile', icon: UserRound },
];

export const PortalShell: React.FC<PortalShellProps> = ({
  activeTab,
  onSelectTab,
  unreadNoticesCount,
  darkMode,
  onToggleDarkMode,
  onRequestSignOut,
  children,
}) => {
  const activeTitle = NAV_ITEMS.find((item) => item.id === activeTab)?.label ?? 'Home';

  return (
    <div className="min-h-screen bg-[#F4F5F7] dark:bg-[#0E1015] text-[#14171F] dark:text-[#F4F5F7] lg:flex">
      {/* Desktop Sidebar Rail */}
      <aside className="hidden lg:flex lg:flex-col lg:w-68 lg:shrink-0 lg:sticky lg:top-0 lg:h-screen bg-white dark:bg-[#141720] border-r border-slate-200/80 dark:border-slate-800 px-4 py-6 justify-between">
        <div>
          <div className="flex items-center gap-3 px-2 pb-6 border-b border-slate-100 dark:border-slate-800">
            <PupCrest className="w-10 h-10 shrink-0" />
            <div className="min-w-0">
              <p className="text-sm font-display font-bold tracking-tight text-[#800000] dark:text-[#F4D06F] truncate">
                PUP SIS Portal
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                Quezon City · Commonwealth
              </p>
            </div>
          </div>

          <nav className="mt-6 space-y-1.5" aria-label="Portal Navigation">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-xl flex items-center justify-between text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'bg-[#800000] text-white shadow-sm shadow-[#800000]/20'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </span>
                  {item.id === 'notices' && unreadNoticesCount > 0 && (
                    <span
                      className={`px-2 py-0.5 rounded-md text-[11px] font-mono font-semibold tabular-nums ${
                        isActive
                          ? 'bg-[#D4A017] text-[#14171F]'
                          : 'bg-[#800000]/10 text-[#800000] dark:bg-[#D4A017]/20 dark:text-[#F4D06F]'
                      }`}
                    >
                      {unreadNoticesCount}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-3 px-2 py-2">
            <StudentAvatar initials={STUDENT_PROFILE.initials} size="sm" />
            <div className="min-w-0">
              <p className="text-xs font-display font-bold text-[#14171F] dark:text-white truncate">
                {STUDENT_PROFILE.displayName}
              </p>
              <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400 truncate tabular-nums">
                {STUDENT_PROFILE.studentNumber}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={onToggleDarkMode}
              className="min-h-[44px] px-3 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              {darkMode ? (
                <>
                  <Sun className="w-4 h-4 text-[#D4A017]" />
                  <span>Light</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4 text-[#800000]" />
                  <span>Dark</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onRequestSignOut}
              className="min-h-[44px] px-3 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-medium text-rose-700 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Viewport Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Compact Mobile Top App Bar (48px height, well under 15% sticky cap with bottom bar) */}
        <header className="lg:hidden sticky top-0 z-30 h-12 px-4 bg-white/90 dark:bg-[#141720]/90 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onSelectTab('home')}
            className="flex items-center gap-2.5 min-w-0 cursor-pointer"
          >
            <PupCrest className="w-7 h-7 shrink-0" />
            <span className="text-sm font-display font-bold tracking-tight text-[#800000] dark:text-[#F4D06F] whitespace-nowrap">
              PUP SIS
            </span>
          </button>

          <span className="text-sm font-display font-semibold text-[#14171F] dark:text-white truncate">
            {activeTitle}
          </span>

          <button
            type="button"
            onClick={onToggleDarkMode}
            className="min-w-[44px] min-h-[44px] -mr-2 flex items-center justify-center rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {darkMode ? <Sun className="w-4 h-4 text-[#D4A017]" /> : <Moon className="w-4 h-4 text-[#800000]" />}
          </button>
        </header>

        {/* Scrollable Page Content */}
        <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-24 lg:py-8">
          {children}
        </main>
      </div>

      {/* Fixed 5-Tab Bottom Navigation (Mobile / Tablet) */}
      <nav
        aria-label="Mobile Bottom Navigation"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-[#141720]/95 backdrop-blur-md border-t border-slate-200/80 dark:border-slate-800 pb-safe"
      >
        <div className="grid grid-cols-5 h-[60px] max-w-xl mx-auto">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`relative flex flex-col items-center justify-center min-h-[44px] transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#800000] dark:text-[#F4D06F]'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                {isActive && (
                  <span
                    className="absolute top-0 w-8 h-0.5 rounded-full bg-[#800000] dark:bg-[#D4A017]"
                    aria-hidden="true"
                  />
                )}
                <div className="relative">
                  <Icon className="w-5 h-5" />
                  {item.id === 'notices' && unreadNoticesCount > 0 && (
                    <span className="absolute -top-1.5 -right-2.5 min-w-[16px] h-4 px-1 rounded-md bg-[#800000] dark:bg-[#D4A017] text-white dark:text-[#14171F] text-[10px] font-mono font-bold flex items-center justify-center tabular-nums">
                      {unreadNoticesCount}
                    </span>
                  )}
                </div>
                <span className="text-[11px] font-medium tracking-tight mt-0.5 whitespace-nowrap">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
};
