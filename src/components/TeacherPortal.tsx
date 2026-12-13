import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUpRight,
  Bell,
  BellRing,
  BookOpenCheck,
  CalendarClock,
  CalendarDays,
  CheckCircle2,
  ClipboardEdit,
  Clock,
  LogOut,
  Megaphone,
  Moon,
  ShieldCheck,
  Sun,
  UserRound,
} from 'lucide-react';
import { ENROLLED_SUBJECTS, PUP_GRADING_SCALE, STUDENT_PROFILE } from '../data/pupData';
import { DayFilter, PortalNotice, TeacherTabId } from '../types/portal';
import { NoticesScreen } from './NoticesScreen';
import { PupCrest } from './PupCrest';

interface TeacherPortalProps {
  facultyIdentifier: string;
  notices: PortalNotice[];
  darkMode: boolean;
  onToggleDarkMode: () => void;
  onOpenNotice: (notice: PortalNotice) => void;
  onMarkAllNoticesRead: () => void;
  onRequestSignOut: () => void;
  onNotify: (message: string, tone?: 'success' | 'info' | 'warning' | 'error') => void;
}

const TEACHER_NAV: {
  id: TeacherTabId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'home', label: 'Home', icon: BookOpenCheck },
  { id: 'classes', label: 'Classes', icon: CalendarDays },
  { id: 'grading', label: 'Grading', icon: ClipboardEdit },
  { id: 'notices', label: 'Notices', icon: Bell },
  { id: 'profile', label: 'Profile', icon: UserRound },
];

const TEACHER_DAYS: DayFilter[] = ['All', 'Mon', 'Tue', 'Wed'];

export const TeacherPortal: React.FC<TeacherPortalProps> = ({
  facultyIdentifier,
  notices,
  darkMode,
  onToggleDarkMode,
  onOpenNotice,
  onMarkAllNoticesRead,
  onRequestSignOut,
  onNotify,
}) => {
  const [activeTab, setActiveTab] = useState<TeacherTabId>('home');
  const [dayFilter, setDayFilter] = useState<DayFilter>('All');
  const [selectedCourseCode, setSelectedCourseCode] = useState<string>('COMP 006');
  const [encodedGrades, setEncodedGrades] = useState<Record<string, string>>({
    'COMP 006': '1.50',
    'COMP 007': '1.50',
  });
  const [facultyAlerts, setFacultyAlerts] = useState<boolean>(true);

  const facultyCourses = useMemo(
    () =>
      ENROLLED_SUBJECTS.filter((s) =>
        s.faculty.includes('Prof. Ernesto G. Odpaga')
      ),
    []
  );

  const unreadCount = useMemo(
    () => notices.filter((n) => n.unread).length,
    [notices]
  );

  const daySessions = useMemo(() => {
    if (dayFilter === 'All') return [];
    return facultyCourses
      .flatMap((course) =>
        course.sessions
          .filter((session) => session.day === dayFilter)
          .map((session) => ({ course, session }))
      )
      .sort((a, b) => a.session.startMinutes - b.session.startMinutes);
  }, [dayFilter, facultyCourses]);

  const activeTitle =
    TEACHER_NAV.find((item) => item.id === activeTab)?.label ?? 'Home';

  const handleSaveGradeSheet = () => {
    onNotify(
      `Grade sheet saved for ${selectedCourseCode} (${STUDENT_PROFILE.programShort}).`,
      'success'
    );
  };

  return (
    <div className="min-h-screen bg-[#F4F5F7] dark:bg-[#0E1015] text-[#14171F] dark:text-[#F4F5F7] lg:flex">
      {/* Desktop Sidebar Rail */}
      <aside className="hidden lg:flex lg:flex-col lg:w-68 lg:shrink-0 lg:sticky lg:top-0 lg:h-screen bg-white dark:bg-[#141720] border-r border-slate-200/80 dark:border-slate-800 px-4 py-6 justify-between">
        <div>
          <div className="flex items-center gap-3 px-2 pb-6 border-b border-slate-100 dark:border-slate-800">
            <PupCrest className="w-10 h-10 shrink-0" />
            <div className="min-w-0">
              <p className="text-sm font-display font-bold tracking-tight text-[#800000] dark:text-[#F4D06F] truncate">
                PUP SIS Faculty
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                Quezon City · Commonwealth
              </p>
            </div>
          </div>

          <nav className="mt-6 space-y-1.5" aria-label="Faculty Portal Navigation">
            {TEACHER_NAV.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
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
                  {item.id === 'notices' && unreadCount > 0 && (
                    <span
                      className={`px-2 py-0.5 rounded-md text-[11px] font-mono font-semibold tabular-nums ${
                        isActive
                          ? 'bg-[#D4A017] text-[#14171F]'
                          : 'bg-[#800000]/10 text-[#800000] dark:bg-[#D4A017]/20 dark:text-[#F4D06F]'
                      }`}
                    >
                      {unreadCount}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-3 px-2 py-2">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#800000] to-[#5C0000] text-white font-display font-bold text-xs flex items-center justify-center ring-2 ring-[#D4A017]/80 shrink-0">
              EO
            </div>
            <div className="min-w-0">
              <p className="text-xs font-display font-bold text-[#14171F] dark:text-white truncate">
                Prof. Ernesto G. Odpaga
              </p>
              <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400 truncate tabular-nums">
                {facultyIdentifier}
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

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="lg:hidden sticky top-0 z-30 h-12 px-4 bg-white/90 dark:bg-[#141720]/90 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => setActiveTab('home')}
            className="flex items-center gap-2.5 min-w-0 cursor-pointer"
          >
            <PupCrest className="w-7 h-7 shrink-0" />
            <span className="text-sm font-display font-bold tracking-tight text-[#800000] dark:text-[#F4D06F] whitespace-nowrap">
              PUP Faculty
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

        <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-24 lg:py-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            >
              {activeTab === 'home' && (
                <div className="space-y-6">
                  <section className="rounded-3xl bg-gradient-to-br from-[#800000] via-[#6E0000] to-[#5C0000] text-white p-5 sm:p-7 shadow-md shadow-[#800000]/15">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex items-start sm:items-center gap-4">
                        <div className="w-16 h-16 rounded-2xl bg-white/10 border border-[#D4A017]/60 text-white font-display font-bold text-xl flex items-center justify-center shrink-0">
                          EO
                        </div>
                        <div>
                          <p className="text-xs font-medium text-[#F4D06F]">
                            {STUDENT_PROFILE.term} · {STUDENT_PROFILE.campus}
                          </p>
                          <h1 className="text-xl sm:text-2xl font-display font-extrabold tracking-tight text-white mt-0.5">
                            Prof. Ernesto G. Odpaga
                          </h1>
                          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-white/85 mt-1.5">
                            <span className="font-mono tabular-nums">{facultyIdentifier}</span>
                            <span aria-hidden="true">·</span>
                            <span>BSIT Department · PUPQC</span>
                          </div>
                        </div>
                      </div>

                      <span className="self-start sm:self-center inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#D4A017]/15 border border-[#D4A017]/55 text-[#F4D06F] text-xs font-semibold tracking-wide whitespace-nowrap">
                        <ShieldCheck className="w-4 h-4 shrink-0" />
                        <span>ACTIVE FACULTY</span>
                      </span>
                    </div>
                  </section>

                  <section className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                    <div className="bg-white dark:bg-[#161922] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-4 sm:p-5">
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        Assigned Courses
                      </p>
                      <p className="text-2xl sm:text-3xl font-mono font-bold text-[#800000] dark:text-[#F4D06F] tabular-nums mt-1">
                        {facultyCourses.length}
                      </p>
                      <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                        COMP 006 &amp; COMP 007
                      </p>
                    </div>

                    <div className="bg-white dark:bg-[#161922] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-4 sm:p-5">
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        Teaching Load
                      </p>
                      <p className="text-2xl sm:text-3xl font-mono font-bold text-[#14171F] dark:text-white tabular-nums mt-1">
                        6.0 Units
                      </p>
                      <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                        {STUDENT_PROFILE.programShort}
                      </p>
                    </div>

                    <div className="bg-white dark:bg-[#161922] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-4 sm:p-5">
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        Grade Encoding Window
                      </p>
                      <p className="text-2xl sm:text-3xl font-display font-bold text-emerald-700 dark:text-emerald-400 mt-1">
                        Open
                      </p>
                      <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                        1st Sem AY 2026-2027
                      </p>
                    </div>
                  </section>

                  <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    <button
                      type="button"
                      onClick={() => setActiveTab('classes')}
                      className="text-left bg-white dark:bg-[#161922] hover:border-[#800000]/40 dark:hover:border-[#D4A017]/50 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-5 flex flex-col justify-between transition-all cursor-pointer group"
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="flex items-center gap-2 text-xs font-semibold text-[#800000] dark:text-[#F4D06F]">
                            <CalendarClock className="w-4 h-4" />
                            <span>Next Teaching Block</span>
                          </span>
                          <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#800000]" />
                        </div>
                        <p className="text-xs font-mono font-semibold text-slate-500 dark:text-slate-400 mt-3">
                          COMP 007 · LEC
                        </p>
                        <h2 className="text-lg font-display font-bold text-[#14171F] dark:text-white mt-0.5">
                          Operating Systems
                        </h2>
                        <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                          Co-faculty: Prof. Alma C. Fernandez
                        </p>
                      </div>
                      <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                        <span className="font-mono tabular-nums text-[#14171F] dark:text-slate-200">
                          Monday, 7:30 AM – 8:30 AM
                        </span>
                        <span className="font-semibold text-[#800000] dark:text-[#F4D06F]">
                          View Classes
                        </span>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => onOpenNotice(notices[0])}
                      className="text-left bg-white dark:bg-[#161922] hover:border-[#800000]/40 dark:hover:border-[#D4A017]/50 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-5 flex flex-col justify-between transition-all cursor-pointer group"
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="flex items-center gap-2 text-xs font-semibold text-[#800000] dark:text-[#F4D06F]">
                            <Megaphone className="w-4 h-4" />
                            <span>Latest PUPQC Advisory</span>
                          </span>
                          <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#800000]" />
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-3">
                          {notices[0].category} · {notices[0].date}
                        </p>
                        <h2 className="text-base font-display font-bold text-[#14171F] dark:text-white mt-1 line-clamp-2">
                          {notices[0].title}
                        </h2>
                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1.5 line-clamp-2">
                          {notices[0].summary}
                        </p>
                      </div>
                      <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                        <span className="text-slate-500 dark:text-slate-400 truncate pr-2">
                          {notices[0].office}
                        </span>
                        <span className="font-semibold text-[#800000] dark:text-[#F4D06F] shrink-0">
                          Read Notice
                        </span>
                      </div>
                    </button>
                  </section>
                </div>
              )}

              {activeTab === 'classes' && (
                <div className="space-y-5">
                  <div>
                    <p className="text-xs font-medium text-[#800000] dark:text-[#F4D06F]">
                      {STUDENT_PROFILE.term} · {STUDENT_PROFILE.programShort}
                    </p>
                    <h1 className="text-2xl font-display font-extrabold tracking-tight text-[#14171F] dark:text-white mt-0.5">
                      Teaching Schedule
                    </h1>
                  </div>

                  <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
                    {TEACHER_DAYS.map((day) => {
                      const active = dayFilter === day;
                      return (
                        <button
                          key={day}
                          type="button"
                          onClick={() => setDayFilter(day)}
                          className={`min-h-[44px] px-4 py-2 rounded-xl text-xs font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                            active
                              ? 'bg-[#800000] text-white'
                              : 'bg-white dark:bg-[#161922] text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-slate-800'
                          }`}
                        >
                          {day}
                        </button>
                      );
                    })}
                  </div>

                  {dayFilter === 'All' ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {facultyCourses.map((course) => (
                        <div
                          key={course.code}
                          className="bg-white dark:bg-[#161922] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-5 space-y-3"
                        >
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-mono font-bold text-[#800000] dark:text-[#F4D06F]">
                              {course.code}
                            </span>
                            <span className="font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                              {course.units.toFixed(1)} Units
                            </span>
                          </div>
                          <div>
                            <h2 className="text-base font-display font-bold text-[#14171F] dark:text-white">
                              {course.title}
                            </h2>
                            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                              {course.faculty}
                            </p>
                          </div>
                          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-1.5">
                            {course.sessions.map((session) => (
                              <div
                                key={session.id}
                                className="flex items-center justify-between text-xs"
                              >
                                <span className="font-mono text-slate-700 dark:text-slate-200 tabular-nums">
                                  {session.day} · {session.timeRange}
                                </span>
                                <span className="px-1.5 py-0.5 rounded bg-[#D4A017]/15 text-[#8A6500] dark:text-[#F4D06F] font-mono text-[10px] font-bold">
                                  {session.type}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {daySessions.map(({ course, session }) => (
                        <div
                          key={session.id}
                          className="bg-white dark:bg-[#161922] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                        >
                          <div>
                            <p className="text-xs font-mono font-bold text-[#800000] dark:text-[#F4D06F]">
                              {course.code} · {session.type}
                            </p>
                            <h2 className="text-base font-display font-bold text-[#14171F] dark:text-white mt-0.5">
                              {course.title}
                            </h2>
                            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                              {STUDENT_PROFILE.program}
                            </p>
                          </div>
                          <div className="flex items-center gap-2 text-xs font-mono font-semibold bg-[#F4F5F7] dark:bg-[#0E1015] px-3.5 py-2.5 rounded-xl border border-slate-200/70 dark:border-slate-800 tabular-nums">
                            <Clock className="w-4 h-4 text-[#800000] dark:text-[#D4A017]" />
                            <span>{session.timeRange}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'grading' && (
                <div className="space-y-5">
                  <div>
                    <p className="text-xs font-medium text-[#800000] dark:text-[#F4D06F]">
                      SIS Grade Encoding · {STUDENT_PROFILE.programShort}
                    </p>
                    <h1 className="text-2xl font-display font-extrabold tracking-tight text-[#14171F] dark:text-white mt-0.5">
                      Class Grade Sheet
                    </h1>
                  </div>

                  <div className="grid grid-cols-2 gap-2 p-1.5 bg-white dark:bg-[#161922] rounded-2xl border border-slate-200/80 dark:border-slate-800">
                    {facultyCourses.map((course) => {
                      const active = selectedCourseCode === course.code;
                      return (
                        <button
                          key={course.code}
                          type="button"
                          onClick={() => setSelectedCourseCode(course.code)}
                          className={`min-h-[44px] px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                            active
                              ? 'bg-[#800000] text-white'
                              : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                          }`}
                        >
                          {course.code}
                        </button>
                      );
                    })}
                  </div>

                  <div className="bg-white dark:bg-[#161922] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-5 space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
                      <div>
                        <p className="text-xs font-mono font-bold text-[#800000] dark:text-[#F4D06F]">
                          {selectedCourseCode} · {STUDENT_PROFILE.programShort}
                        </p>
                        <h2 className="text-base font-display font-bold text-[#14171F] dark:text-white">
                          {facultyCourses.find((c) => c.code === selectedCourseCode)?.title}
                        </h2>
                      </div>
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-600/25 text-emerald-700 dark:text-emerald-400 text-xs font-bold self-start sm:self-center">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Official Roster</span>
                      </span>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-[#F4F5F7] dark:bg-[#0E1015] border border-slate-200/70 dark:border-slate-800">
                      <div>
                        <p className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                          {STUDENT_PROFILE.studentNumber}
                        </p>
                        <p className="text-sm font-display font-bold text-[#14171F] dark:text-white mt-0.5">
                          {STUDENT_PROFILE.fullName}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                          {STUDENT_PROFILE.program}
                        </p>
                      </div>

                      <div className="flex items-center gap-3">
                        <label
                          htmlFor="grade-select"
                          className="text-xs font-semibold text-slate-600 dark:text-slate-300"
                        >
                          Final Grade
                        </label>
                        <select
                          id="grade-select"
                          value={encodedGrades[selectedCourseCode] ?? '1.50'}
                          onChange={(e) =>
                            setEncodedGrades((prev) => ({
                              ...prev,
                              [selectedCourseCode]: e.target.value,
                            }))
                          }
                          className="h-11 px-3 rounded-xl bg-white dark:bg-[#161922] border border-slate-200 dark:border-slate-700 text-sm font-mono font-bold text-[#800000] dark:text-[#F4D06F]"
                        >
                          {PUP_GRADING_SCALE.map((row) => (
                            <option key={row.grade} value={row.grade}>
                              {row.grade} ({row.description})
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={handleSaveGradeSheet}
                        className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#800000] hover:bg-[#5C0000] text-white text-xs font-semibold transition-colors cursor-pointer"
                      >
                        Save Grade Sheet
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'notices' && (
                <NoticesScreen
                  notices={notices}
                  onOpenNotice={onOpenNotice}
                  onMarkAllRead={onMarkAllNoticesRead}
                />
              )}

              {activeTab === 'profile' && (
                <div className="space-y-6">
                  <section className="bg-white dark:bg-[#161922] rounded-3xl border border-slate-200/80 dark:border-slate-800 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#800000] to-[#5C0000] text-white font-display font-bold text-xl flex items-center justify-center ring-2 ring-[#D4A017]/80 shrink-0">
                        EO
                      </div>
                      <div>
                        <h1 className="text-xl font-display font-extrabold text-[#14171F] dark:text-white">
                          Prof. Ernesto G. Odpaga
                        </h1>
                        <p className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums mt-0.5">
                          {facultyIdentifier} · BSIT Department
                        </p>
                        <p className="text-xs text-[#800000] dark:text-[#F4D06F] font-medium mt-1">
                          {STUDENT_PROFILE.campus}
                        </p>
                      </div>
                    </div>
                  </section>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                    <section className="lg:col-span-7 bg-white dark:bg-[#161922] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-5">
                      <h2 className="text-base font-display font-bold text-[#14171F] dark:text-white pb-3 mb-3 border-b border-slate-100 dark:border-slate-800">
                        Faculty Record
                      </h2>
                      <dl className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
                        <div className="py-3 flex justify-between gap-4">
                          <dt className="text-xs text-slate-500 dark:text-slate-400">Faculty Name</dt>
                          <dd className="font-semibold text-[#14171F] dark:text-white">Prof. Ernesto G. Odpaga</dd>
                        </div>
                        <div className="py-3 flex justify-between gap-4">
                          <dt className="text-xs text-slate-500 dark:text-slate-400">Faculty ID</dt>
                          <dd className="font-mono font-semibold text-[#14171F] dark:text-white">{facultyIdentifier}</dd>
                        </div>
                        <div className="py-3 flex justify-between gap-4">
                          <dt className="text-xs text-slate-500 dark:text-slate-400">Campus</dt>
                          <dd className="font-semibold text-[#14171F] dark:text-white">{STUDENT_PROFILE.campus}</dd>
                        </div>
                        <div className="py-3 flex justify-between gap-4">
                          <dt className="text-xs text-slate-500 dark:text-slate-400">Assigned Subjects</dt>
                          <dd className="font-semibold text-[#14171F] dark:text-white">COMP 006, COMP 007</dd>
                        </div>
                      </dl>
                    </section>

                    <div className="lg:col-span-5 space-y-5">
                      <section className="bg-white dark:bg-[#161922] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-5 space-y-4">
                        <h2 className="text-base font-display font-bold text-[#14171F] dark:text-white pb-2 border-b border-slate-100 dark:border-slate-800">
                          Portal Preferences
                        </h2>
                        <div className="flex items-center justify-between gap-4">
                          <div className="flex items-start gap-3">
                            <div className="w-9 h-9 rounded-xl bg-[#800000]/10 dark:bg-[#D4A017]/15 text-[#800000] dark:text-[#F4D06F] flex items-center justify-center shrink-0">
                              <BellRing className="w-4 h-4" />
                            </div>
                            <div>
                              <p className="text-sm font-semibold text-[#14171F] dark:text-white">
                                Grade Encoding Reminders
                              </p>
                              <p className="text-xs text-slate-500 dark:text-slate-400">
                                Deadline alerts from Registrar
                              </p>
                            </div>
                          </div>
                          <button
                            type="button"
                            role="switch"
                            aria-checked={facultyAlerts}
                            onClick={() => {
                              setFacultyAlerts((prev) => {
                                const next = !prev;
                                onNotify(
                                  next
                                    ? 'Grade Encoding Reminders turned on.'
                                    : 'Grade Encoding Reminders turned off.',
                                  next ? 'success' : 'info'
                                );
                                return next;
                              });
                            }}
                            className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
                              facultyAlerts ? 'bg-[#800000] dark:bg-[#D4A017]' : 'bg-slate-300 dark:bg-slate-700'
                            }`}
                          >
                            <span
                              className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-sm transition-transform ${
                                facultyAlerts ? 'translate-x-6' : 'translate-x-1'
                              }`}
                            />
                          </button>
                        </div>

                        <div className="flex items-center justify-between gap-4 pt-2 border-t border-slate-100 dark:border-slate-800">
                          <div className="flex items-start gap-3">
                            <div className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-[#F4D06F] flex items-center justify-center shrink-0">
                              {darkMode ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
                            </div>
                            <div>
                              <p className="text-sm font-semibold text-[#14171F] dark:text-white">
                                Dark Mode
                              </p>
                              <p className="text-xs text-slate-500 dark:text-slate-400">
                                {darkMode ? 'Dark slate appearance active' : 'Light campus appearance active'}
                              </p>
                            </div>
                          </div>
                          <button
                            type="button"
                            role="switch"
                            aria-checked={darkMode}
                            onClick={onToggleDarkMode}
                            className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
                              darkMode ? 'bg-[#800000] dark:bg-[#D4A017]' : 'bg-slate-300 dark:bg-slate-700'
                            }`}
                          >
                            <span
                              className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-sm transition-transform ${
                                darkMode ? 'translate-x-6' : 'translate-x-1'
                              }`}
                            />
                          </button>
                        </div>
                      </section>

                      <button
                        type="button"
                        onClick={onRequestSignOut}
                        className="w-full min-h-[48px] px-5 py-3 rounded-2xl bg-rose-50 dark:bg-rose-950/35 hover:bg-rose-100 dark:hover:bg-rose-950/55 border border-rose-200 dark:border-rose-900/60 text-rose-700 dark:text-rose-400 text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>Sign Out of Portal</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Fixed 5-Tab Bottom Navigation (Mobile / Tablet) */}
      <nav
        aria-label="Faculty Bottom Navigation"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-[#141720]/95 backdrop-blur-md border-t border-slate-200/80 dark:border-slate-800 pb-safe"
      >
        <div className="grid grid-cols-5 h-[60px] max-w-xl mx-auto">
          {TEACHER_NAV.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`relative flex flex-col items-center justify-center min-h-[44px] transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#800000] dark:text-[#F4D06F]'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                {isActive && (
                  <span className="absolute top-0 w-8 h-0.5 rounded-full bg-[#800000] dark:bg-[#D4A017]" />
                )}
                <div className="relative">
                  <Icon className="w-5 h-5" />
                  {item.id === 'notices' && unreadCount > 0 && (
                    <span className="absolute -top-1.5 -right-2.5 min-w-[16px] h-4 px-1 rounded-md bg-[#800000] dark:bg-[#D4A017] text-white dark:text-[#14171F] text-[10px] font-mono font-bold flex items-center justify-center tabular-nums">
                      {unreadCount}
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
