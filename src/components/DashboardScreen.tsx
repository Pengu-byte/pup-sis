import React from 'react';
import {
  ArrowUpRight,
  Award,
  BookOpenCheck,
  CalendarClock,
  CalendarDays,
  ClipboardCheck,
  FileText,
  GraduationCap,
  Megaphone,
  ShieldCheck,
  Wallet,
} from 'lucide-react';
import { NEXT_CLASS, STUDENT_PROFILE } from '../data/pupData';
import { PortalNotice, TabId } from '../types/portal';
import { StudentAvatar } from './PupCrest';

interface DashboardScreenProps {
  latestNotice: PortalNotice;
  evaluatedCount: number;
  totalSubjects: number;
  onNavigateTab: (tab: TabId) => void;
  onOpenNextClassSchedule: () => void;
  onOpenCor: () => void;
  onOpenEvaluation: () => void;
  onOpenNotice: (notice: PortalNotice) => void;
}

export const DashboardScreen: React.FC<DashboardScreenProps> = ({
  latestNotice,
  evaluatedCount,
  totalSubjects,
  onNavigateTab,
  onOpenNextClassSchedule,
  onOpenCor,
  onOpenEvaluation,
  onOpenNotice,
}) => {
  return (
    <div className="space-y-6">
      {/* Welcome Header Card */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#800000] via-[#6E0000] to-[#5C0000] text-white p-5 sm:p-7 shadow-md shadow-[#800000]/15">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-start sm:items-center gap-4">
            <StudentAvatar initials={STUDENT_PROFILE.initials} size="lg" />
            <div className="min-w-0">
              <p className="text-xs font-medium text-[#F4D06F]">
                {STUDENT_PROFILE.term} · {STUDENT_PROFILE.campus}
              </p>
              <h1 className="text-xl sm:text-2xl font-display font-extrabold tracking-tight text-white mt-0.5">
                Welcome back, {STUDENT_PROFILE.displayName}
              </h1>
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-white/85 mt-1.5">
                <span className="font-mono tabular-nums">{STUDENT_PROFILE.studentNumber}</span>
                <span aria-hidden="true">·</span>
                <span>{STUDENT_PROFILE.program}</span>
              </div>
            </div>
          </div>

          <div className="self-start sm:self-center shrink-0">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#D4A017]/15 border border-[#D4A017]/55 text-[#F4D06F] text-xs font-semibold tracking-wide whitespace-nowrap">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>{STUDENT_PROFILE.enrollmentStatus}</span>
            </span>
          </div>
        </div>
      </section>

      {/* Summary Cards: GWA, Credited Units, Tuition Balance */}
      <section aria-label="Academic and Financial Summary" className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        <div className="bg-white dark:bg-[#161922] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-4 sm:p-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              General Weighted Average
            </p>
            <p className="text-2xl sm:text-3xl font-mono font-bold text-[#800000] dark:text-[#F4D06F] tabular-nums mt-1">
              {STUDENT_PROFILE.gwa}
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
              President&apos;s Lister Standing
            </p>
          </div>
          <div className="w-11 h-11 rounded-xl bg-[#800000]/8 dark:bg-[#D4A017]/15 flex items-center justify-center text-[#800000] dark:text-[#F4D06F] shrink-0">
            <Award className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white dark:bg-[#161922] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-4 sm:p-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Credited Units
            </p>
            <p className="text-2xl sm:text-3xl font-mono font-bold text-[#14171F] dark:text-white tabular-nums mt-1">
              {STUDENT_PROFILE.creditedUnits}
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
              {STUDENT_PROFILE.subjectCount} Enrolled Subjects
            </p>
          </div>
          <div className="w-11 h-11 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-700 dark:text-slate-200 shrink-0">
            <BookOpenCheck className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white dark:bg-[#161922] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-4 sm:p-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Tuition Balance
            </p>
            <p className="text-2xl sm:text-3xl font-mono font-bold text-emerald-700 dark:text-emerald-400 tabular-nums mt-1">
              {STUDENT_PROFILE.tuitionBalance}
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
              FREE under RA 10931
            </p>
          </div>
          <div className="w-11 h-11 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 flex items-center justify-center text-emerald-700 dark:text-emerald-400 shrink-0">
            <Wallet className="w-5 h-5" />
          </div>
        </div>
      </section>

      {/* Quick Modules */}
      <section aria-labelledby="quick-modules-heading">
        <div className="flex items-center justify-between mb-3">
          <h2
            id="quick-modules-heading"
            className="text-base font-display font-bold text-[#14171F] dark:text-white"
          >
            Quick Modules
          </h2>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            {STUDENT_PROFILE.programShort}
          </span>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <button
            type="button"
            onClick={() => onNavigateTab('schedule')}
            className="min-h-[104px] text-left bg-white dark:bg-[#161922] hover:border-[#800000]/40 dark:hover:border-[#D4A017]/50 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-4 flex flex-col justify-between transition-all active:scale-[0.99] cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-[#800000]/10 dark:bg-[#800000]/25 text-[#800000] dark:text-[#F4D06F] flex items-center justify-center">
              <CalendarDays className="w-5 h-5" />
            </div>
            <div className="mt-3">
              <p className="text-sm font-display font-bold text-[#14171F] dark:text-white">
                Class Schedule
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                8 subjects · Mon–Sat
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigateTab('grades')}
            className="min-h-[104px] text-left bg-white dark:bg-[#161922] hover:border-[#800000]/40 dark:hover:border-[#D4A017]/50 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-4 flex flex-col justify-between transition-all active:scale-[0.99] cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-[#D4A017]/15 text-[#8A6500] dark:text-[#F4D06F] flex items-center justify-center">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div className="mt-3">
              <p className="text-sm font-display font-bold text-[#14171F] dark:text-white">
                Grades
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                GWA {STUDENT_PROFILE.gwa} · Scale 1.00–5.00
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={onOpenCor}
            className="min-h-[104px] text-left bg-white dark:bg-[#161922] hover:border-[#800000]/40 dark:hover:border-[#D4A017]/50 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-4 flex flex-col justify-between transition-all active:scale-[0.99] cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 flex items-center justify-center">
              <FileText className="w-5 h-5" />
            </div>
            <div className="mt-3">
              <p className="text-sm font-display font-bold text-[#14171F] dark:text-white">
                Digital COR
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                QR verification & PDF
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={onOpenEvaluation}
            className="min-h-[104px] text-left bg-white dark:bg-[#161922] hover:border-[#800000]/40 dark:hover:border-[#D4A017]/50 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-4 flex flex-col justify-between transition-all active:scale-[0.99] cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 flex items-center justify-center">
              <ClipboardCheck className="w-5 h-5" />
            </div>
            <div className="mt-3">
              <p className="text-sm font-display font-bold text-[#14171F] dark:text-white">
                Faculty Evaluation
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
                {evaluatedCount} of {totalSubjects} completed
              </p>
            </div>
          </button>
        </div>
      </section>

      {/* Next Class & Latest PUPQC Notice */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Next Class Card */}
        <button
          type="button"
          onClick={onOpenNextClassSchedule}
          className="text-left bg-white dark:bg-[#161922] hover:border-[#800000]/40 dark:hover:border-[#D4A017]/50 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-5 flex flex-col justify-between transition-all cursor-pointer group"
        >
          <div>
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#800000] dark:text-[#F4D06F]">
                <CalendarClock className="w-4 h-4 shrink-0" />
                <span>Next Scheduled Class</span>
              </div>
              <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#800000] dark:group-hover:text-[#F4D06F] transition-colors" />
            </div>

            <div className="mt-3">
              <p className="text-xs font-mono font-semibold text-slate-500 dark:text-slate-400">
                {NEXT_CLASS.code} · {NEXT_CLASS.type}
              </p>
              <h3 className="text-lg font-display font-bold text-[#14171F] dark:text-white mt-0.5">
                {NEXT_CLASS.title}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                {NEXT_CLASS.faculty}
              </p>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
            <span className="font-mono font-medium text-[#14171F] dark:text-slate-200 tabular-nums">
              {NEXT_CLASS.schedule}
            </span>
            <span className="text-[#800000] dark:text-[#F4D06F] font-semibold">
              View Saturday
            </span>
          </div>
        </button>

        {/* Latest PUPQC Notice Card */}
        <button
          type="button"
          onClick={() => onOpenNotice(latestNotice)}
          className="text-left bg-white dark:bg-[#161922] hover:border-[#800000]/40 dark:hover:border-[#D4A017]/50 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-5 flex flex-col justify-between transition-all cursor-pointer group"
        >
          <div>
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#800000] dark:text-[#F4D06F]">
                <Megaphone className="w-4 h-4 shrink-0" />
                <span>Latest PUPQC Notice</span>
                {latestNotice.unread && (
                  <span className="px-1.5 py-0.5 rounded bg-[#800000] dark:bg-[#D4A017] text-white dark:text-[#14171F] text-[10px] font-bold">
                    NEW
                  </span>
                )}
              </div>
              <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#800000] dark:group-hover:text-[#F4D06F] transition-colors" />
            </div>

            <div className="mt-3">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {latestNotice.category} · {latestNotice.date} · {latestNotice.reference}
              </p>
              <h3 className="text-base font-display font-bold text-[#14171F] dark:text-white mt-1 line-clamp-2">
                {latestNotice.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1.5 line-clamp-2 leading-relaxed">
                {latestNotice.summary}
              </p>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
            <span className="text-slate-500 dark:text-slate-400 truncate pr-2">
              {latestNotice.office}
            </span>
            <span className="text-[#800000] dark:text-[#F4D06F] font-semibold shrink-0">
              Read Notice
            </span>
          </div>
        </button>
      </section>
    </div>
  );
};
