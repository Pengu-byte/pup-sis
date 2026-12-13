import React, { useState } from 'react';
import { Award, CheckCircle2, ChevronDown, ChevronUp, Info } from 'lucide-react';
import { PUP_GRADING_SCALE, SEMESTER_GRADES, STUDENT_PROFILE } from '../data/pupData';
import { SemesterKey } from '../types/portal';

export const GradesScreen: React.FC = () => {
  const [selectedSemester, setSelectedSemester] = useState<SemesterKey>('1st Sem AY 2026-2027');
  const [scaleExpanded, setScaleExpanded] = useState<boolean>(false);

  const currentTerm =
    SEMESTER_GRADES.find((term) => term.semester === selectedSemester) ?? SEMESTER_GRADES[0];

  return (
    <div className="space-y-5">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <p className="text-xs font-medium text-[#800000] dark:text-[#F4D06F]">
            {STUDENT_PROFILE.campus} · {STUDENT_PROFILE.studentNumber}
          </p>
          <h1 className="text-2xl font-display font-extrabold tracking-tight text-[#14171F] dark:text-white mt-0.5">
            Academic Grades
          </h1>
        </div>
        <button
          type="button"
          onClick={() => setScaleExpanded((prev) => !prev)}
          className="min-h-[44px] self-start sm:self-auto px-3.5 py-2 rounded-xl bg-white dark:bg-[#161922] border border-slate-200/80 dark:border-slate-800 text-xs font-semibold text-[#800000] dark:text-[#F4D06F] flex items-center gap-2 hover:border-[#800000]/40 transition-colors cursor-pointer"
        >
          <Info className="w-4 h-4" />
          <span>PUP Grading Scale (1.00–5.00)</span>
          {scaleExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
      </div>

      {/* Collapsible Official PUP Grading Scale */}
      {scaleExpanded && (
        <section
          aria-label="Official PUP Grading Scale"
          className="bg-white dark:bg-[#161922] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-4 sm:p-5"
        >
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-display font-bold text-[#14171F] dark:text-white">
              Official PUP Grading System
            </h2>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              1.00 Highest · 3.00 Passing · 5.00 Failed
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
            {PUP_GRADING_SCALE.map((row) => (
              <div
                key={row.grade}
                className="px-3 py-2 rounded-xl bg-[#F4F5F7] dark:bg-[#0E1015] border border-slate-200/60 dark:border-slate-800 flex items-center justify-between gap-2"
              >
                <div>
                  <p className="text-sm font-mono font-bold text-[#800000] dark:text-[#F4D06F] tabular-nums">
                    {row.grade}
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">{row.description}</p>
                </div>
                <span className="text-xs font-mono text-slate-700 dark:text-slate-300 tabular-nums">
                  {row.equivalence}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Semester Filter Segmented Control */}
      <div
        role="tablist"
        aria-label="Select semester"
        className="grid grid-cols-2 gap-2 p-1.5 bg-white dark:bg-[#161922] rounded-2xl border border-slate-200/80 dark:border-slate-800"
      >
        {SEMESTER_GRADES.map((sem) => {
          const active = sem.semester === selectedSemester;
          return (
            <button
              key={sem.semester}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedSemester(sem.semester)}
              className={`min-h-[44px] px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer truncate ${
                active
                  ? 'bg-[#800000] text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70'
              }`}
            >
              {sem.semester}
            </button>
          );
        })}
      </div>

      {/* GWA & Honor Standing Summary Card */}
      <section className="rounded-2xl bg-gradient-to-r from-[#800000] to-[#5C0000] text-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-white/10 border border-[#D4A017]/50 flex items-center justify-center text-[#F4D06F] shrink-0">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-[#F4D06F] font-medium">
              {currentTerm.semester} · {currentTerm.section}
            </p>
            <h2 className="text-lg sm:text-xl font-display font-bold text-white mt-0.5">
              {currentTerm.honorStanding}
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-6 sm:text-right border-t sm:border-t-0 border-white/15 pt-3 sm:pt-0">
          <div>
            <p className="text-xs text-white/75">Semestral GWA</p>
            <p className="text-2xl font-mono font-extrabold text-[#F4D06F] tabular-nums">
              {currentTerm.gwa}
            </p>
          </div>
          <div>
            <p className="text-xs text-white/75">Credited Units</p>
            <p className="text-2xl font-mono font-extrabold text-white tabular-nums">
              {currentTerm.totalUnits.toFixed(1)}
            </p>
          </div>
        </div>
      </section>

      {/* Subject Grades List */}
      <section aria-label="Subject Grades" className="space-y-2.5">
        {currentTerm.records.map((record) => (
          <div
            key={record.code}
            className="bg-white dark:bg-[#161922] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-4 flex items-center justify-between gap-4"
          >
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-xs">
                <span className="font-mono font-bold text-[#800000] dark:text-[#F4D06F]">
                  {record.code}
                </span>
                <span aria-hidden="true" className="text-slate-400">·</span>
                <span className="font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                  {record.units.toFixed(1)} Units
                </span>
              </div>
              <h3 className="text-sm sm:text-base font-display font-bold text-[#14171F] dark:text-white mt-0.5 truncate">
                {record.title}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                {record.facultyOrContext}
              </p>
            </div>

            <div className="flex flex-col items-end gap-1.5 shrink-0">
              <span className="text-xl font-mono font-extrabold text-[#14171F] dark:text-white tabular-nums">
                {record.grade}
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-600/25 dark:border-emerald-500/35 text-emerald-700 dark:text-emerald-400 text-[10px] font-bold tracking-wide">
                <CheckCircle2 className="w-3 h-3 shrink-0" />
                <span>{record.remarks}</span>
              </span>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
};
