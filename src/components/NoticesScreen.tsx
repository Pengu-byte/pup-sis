import React, { useMemo, useState } from 'react';
import { Bell, CheckCheck, ChevronRight } from 'lucide-react';
import { STUDENT_PROFILE } from '../data/pupData';
import { NoticeCategory, PortalNotice } from '../types/portal';

interface NoticesScreenProps {
  notices: PortalNotice[];
  onOpenNotice: (notice: PortalNotice) => void;
  onMarkAllRead: () => void;
}

const CATEGORIES: NoticeCategory[] = ['All', 'Registrar', 'Academics', 'Enrollment'];

export const NoticesScreen: React.FC<NoticesScreenProps> = ({
  notices,
  onOpenNotice,
  onMarkAllRead,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<NoticeCategory>('All');

  const unreadCount = useMemo(
    () => notices.filter((notice) => notice.unread).length,
    [notices]
  );

  const filteredNotices = useMemo(() => {
    if (selectedCategory === 'All') return notices;
    return notices.filter((notice) => notice.category === selectedCategory);
  }, [notices, selectedCategory]);

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-[#800000] dark:text-[#F4D06F]">
            {STUDENT_PROFILE.campus}
          </p>
          <h1 className="text-2xl font-display font-extrabold tracking-tight text-[#14171F] dark:text-white mt-0.5">
            Campus Notices
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs font-medium text-slate-600 dark:text-slate-300 tabular-nums">
            {unreadCount} unread {unreadCount === 1 ? 'notice' : 'notices'}
          </span>
          {unreadCount > 0 && (
            <button
              type="button"
              onClick={onMarkAllRead}
              className="min-h-[44px] px-3.5 py-2 rounded-xl bg-white dark:bg-[#161922] border border-slate-200/80 dark:border-slate-800 hover:border-[#800000]/40 text-xs font-semibold text-[#800000] dark:text-[#F4D06F] flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <CheckCheck className="w-4 h-4" />
              <span>Mark all read</span>
            </button>
          )}
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div
        role="tablist"
        aria-label="Filter notices by category"
        className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1"
      >
        {CATEGORIES.map((category) => {
          const active = selectedCategory === category;
          const categoryCount =
            category === 'All'
              ? notices.length
              : notices.filter((n) => n.category === category).length;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCategory(category)}
              className={`min-h-[44px] px-4 py-2 rounded-xl text-xs font-semibold transition-all whitespace-nowrap shrink-0 flex items-center gap-1.5 cursor-pointer ${
                active
                  ? 'bg-[#800000] text-white shadow-sm shadow-[#800000]/20'
                  : 'bg-white dark:bg-[#161922] text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-slate-800 hover:border-[#800000]/35 dark:hover:border-[#D4A017]/40'
              }`}
            >
              <span>{category}</span>
              <span
                className={`text-[11px] font-mono tabular-nums ${
                  active ? 'text-[#F4D06F]' : 'text-slate-400 dark:text-slate-500'
                }`}
              >
                ({categoryCount})
              </span>
            </button>
          );
        })}
      </div>

      {/* Notices Feed */}
      {filteredNotices.length === 0 ? (
        <div className="bg-white dark:bg-[#161922] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-8 text-center">
          <Bell className="w-8 h-8 text-slate-400 mx-auto mb-2" />
          <p className="text-sm font-semibold text-[#14171F] dark:text-white">
            No notices in {selectedCategory}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Try selecting another category filter above.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredNotices.map((notice) => (
            <button
              key={notice.id}
              type="button"
              onClick={() => onOpenNotice(notice)}
              className={`w-full text-left rounded-2xl border p-4 sm:p-5 flex items-start justify-between gap-4 transition-all cursor-pointer ${
                notice.unread
                  ? 'bg-white dark:bg-[#181C26] border-[#800000]/30 dark:border-[#D4A017]/40 shadow-sm'
                  : 'bg-white dark:bg-[#161922] border-slate-200/80 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
              }`}
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
                  {notice.unread && (
                    <span className="px-1.5 py-0.5 rounded bg-[#800000] dark:bg-[#D4A017] text-white dark:text-[#14171F] text-[10px] font-bold tracking-wide">
                      UNREAD
                    </span>
                  )}
                  <span className="font-semibold text-[#800000] dark:text-[#F4D06F]">
                    {notice.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{notice.date}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono">{notice.reference}</span>
                </div>

                <h2 className="text-base font-display font-bold text-[#14171F] dark:text-white mt-1.5 leading-snug">
                  {notice.title}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1.5 line-clamp-2 leading-relaxed">
                  {notice.summary}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-2.5">
                  {notice.office}
                </p>
              </div>

              <ChevronRight className="w-5 h-5 text-slate-400 shrink-0 mt-1" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
