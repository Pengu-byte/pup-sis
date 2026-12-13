import React from 'react';
import {
  BellRing,
  ChevronRight,
  ClipboardCheck,
  FileText,
  LogOut,
  Moon,
  ShieldCheck,
  Sun,
} from 'lucide-react';
import { STUDENT_PROFILE } from '../data/pupData';
import { StudentAvatar } from './PupCrest';

interface ProfileScreenProps {
  darkMode: boolean;
  onToggleDarkMode: () => void;
  gradeAlertsEnabled: boolean;
  onToggleGradeAlerts: () => void;
  onOpenCor: () => void;
  onOpenEvaluation: () => void;
  onRequestSignOut: () => void;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({
  darkMode,
  onToggleDarkMode,
  gradeAlertsEnabled,
  onToggleGradeAlerts,
  onOpenCor,
  onOpenEvaluation,
  onRequestSignOut,
}) => {
  const personalDataRows = [
    { label: 'Full Name', value: STUDENT_PROFILE.fullName, mono: false },
    { label: 'Display Name', value: STUDENT_PROFILE.displayName, mono: false },
    { label: 'Student Number', value: STUDENT_PROFILE.studentNumber, mono: true },
    { label: 'Birth Date', value: STUDENT_PROFILE.birthDateDisplay, mono: false },
    { label: 'Campus', value: STUDENT_PROFILE.campus, mono: false },
    { label: 'Program & Section', value: STUDENT_PROFILE.program, mono: false },
    { label: 'Academic Term', value: STUDENT_PROFILE.term, mono: false },
    { label: 'Enrolled Load', value: STUDENT_PROFILE.enrolledLoad, mono: false },
    { label: 'Tuition Assessment', value: STUDENT_PROFILE.assessment, mono: false },
  ];

  return (
    <div className="space-y-6">
      {/* Profile Identity Banner */}
      <section className="bg-white dark:bg-[#161922] rounded-3xl border border-slate-200/80 dark:border-slate-800 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <StudentAvatar initials={STUDENT_PROFILE.initials} size="lg" />
          <div className="min-w-0">
            <h1 className="text-xl font-display font-extrabold text-[#14171F] dark:text-white truncate">
              {STUDENT_PROFILE.displayName}
            </h1>
            <p className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums mt-0.5">
              {STUDENT_PROFILE.studentNumber} · {STUDENT_PROFILE.programShort}
            </p>
            <p className="text-xs text-[#800000] dark:text-[#F4D06F] font-medium mt-1">
              {STUDENT_PROFILE.campus}
            </p>
          </div>
        </div>

        <span className="self-start sm:self-center inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-600/25 dark:border-emerald-500/35 text-emerald-700 dark:text-emerald-400 text-xs font-bold tracking-wide whitespace-nowrap">
          <ShieldCheck className="w-4 h-4 shrink-0" />
          <span>RA 10931 Free Tuition</span>
        </span>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Personal Data Sheet */}
        <section
          aria-labelledby="personal-data-heading"
          className="lg:col-span-7 bg-white dark:bg-[#161922] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-5"
        >
          <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100 dark:border-slate-800">
            <h2
              id="personal-data-heading"
              className="text-base font-display font-bold text-[#14171F] dark:text-white"
            >
              Personal Data Sheet
            </h2>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Verified SIS Record
            </span>
          </div>

          <dl className="divide-y divide-slate-100 dark:divide-slate-800/80">
            {personalDataRows.map((row) => (
              <div
                key={row.label}
                className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1"
              >
                <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {row.label}
                </dt>
                <dd
                  className={`text-sm font-semibold text-[#14171F] dark:text-white sm:text-right ${
                    row.mono ? 'font-mono tabular-nums' : ''
                  }`}
                >
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Settings, Shortcuts, and Sign Out */}
        <div className="lg:col-span-5 space-y-5">
          {/* Preferences & Toggles */}
          <section
            aria-labelledby="portal-settings-heading"
            className="bg-white dark:bg-[#161922] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-5 space-y-4"
          >
            <h2
              id="portal-settings-heading"
              className="text-base font-display font-bold text-[#14171F] dark:text-white pb-2 border-b border-slate-100 dark:border-slate-800"
            >
              Portal Preferences
            </h2>

            {/* Grade Release Alerts Toggle */}
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#800000]/10 dark:bg-[#D4A017]/15 text-[#800000] dark:text-[#F4D06F] flex items-center justify-center shrink-0">
                  <BellRing className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#14171F] dark:text-white">
                    Grade Release Alerts
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Notify when faculty encode final grades
                  </p>
                </div>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={gradeAlertsEnabled}
                aria-label="Toggle Grade Release Alerts"
                onClick={onToggleGradeAlerts}
                className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
                  gradeAlertsEnabled
                    ? 'bg-[#800000] dark:bg-[#D4A017]'
                    : 'bg-slate-300 dark:bg-slate-700'
                }`}
              >
                <span
                  className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-sm transition-transform ${
                    gradeAlertsEnabled ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            {/* Dark Mode Toggle */}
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
                aria-label="Toggle Dark Mode"
                onClick={onToggleDarkMode}
                className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
                  darkMode
                    ? 'bg-[#800000] dark:bg-[#D4A017]'
                    : 'bg-slate-300 dark:bg-slate-700'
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

          {/* Academic Shortcuts */}
          <section className="bg-white dark:bg-[#161922] rounded-2xl border border-slate-200/80 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800 overflow-hidden">
            <button
              type="button"
              onClick={onOpenCor}
              className="w-full min-h-[56px] px-5 py-3.5 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-3 text-left">
                <FileText className="w-5 h-5 text-[#800000] dark:text-[#F4D06F] shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-[#14171F] dark:text-white">
                    Digital COR
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Certificate of Registration & QR
                  </p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </button>

            <button
              type="button"
              onClick={onOpenEvaluation}
              className="w-full min-h-[56px] px-5 py-3.5 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-3 text-left">
                <ClipboardCheck className="w-5 h-5 text-[#800000] dark:text-[#F4D06F] shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-[#14171F] dark:text-white">
                    Faculty Evaluation
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Submit ratings for 1st Sem AY 2026-2027
                  </p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </button>
          </section>

          {/* Sign Out Button */}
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
  );
};
