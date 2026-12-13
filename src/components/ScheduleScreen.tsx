import React, { useMemo, useState } from 'react';
import { BookOpen, Clock, UserCheck } from 'lucide-react';
import { ENROLLED_SUBJECTS, STUDENT_PROFILE } from '../data/pupData';
import { DayFilter, SubjectCourse } from '../types/portal';
import { BottomSheetModal } from './BottomSheetModal';

interface ScheduleScreenProps {
  selectedDay: DayFilter;
  onSelectDay: (day: DayFilter) => void;
  onEvaluateSubject: (subjectCode: string) => void;
}

const DAY_FILTERS: DayFilter[] = ['All', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export const ScheduleScreen: React.FC<ScheduleScreenProps> = ({
  selectedDay,
  onSelectDay,
  onEvaluateSubject,
}) => {
  const [inspectedSubject, setInspectedSubject] = useState<SubjectCourse | null>(null);

  const dayCounts = useMemo(() => {
    const counts: Record<DayFilter, number> = {
      All: ENROLLED_SUBJECTS.length,
      Mon: 0,
      Tue: 0,
      Wed: 0,
      Thu: 0,
      Fri: 0,
      Sat: 0,
    };
    ENROLLED_SUBJECTS.forEach((subject) => {
      subject.sessions.forEach((session) => {
        counts[session.day] += 1;
      });
    });
    return counts;
  }, []);

  const daySessions = useMemo(() => {
    if (selectedDay === 'All') return [];
    return ENROLLED_SUBJECTS.flatMap((subject) =>
      subject.sessions
        .filter((session) => session.day === selectedDay)
        .map((session) => ({
          subject,
          session,
        }))
    ).sort((a, b) => a.session.startMinutes - b.session.startMinutes);
  }, [selectedDay]);

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <p className="text-xs font-medium text-[#800000] dark:text-[#F4D06F]">
            {STUDENT_PROFILE.term} · {STUDENT_PROFILE.programShort}
          </p>
          <h1 className="text-2xl font-display font-extrabold tracking-tight text-[#14171F] dark:text-white mt-0.5">
            Class Schedule
          </h1>
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
          {STUDENT_PROFILE.enrolledLoad}
        </p>
      </div>

      {/* Interactive Day Filters */}
      <div
        role="tablist"
        aria-label="Filter schedule by day"
        className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1"
      >
        {DAY_FILTERS.map((day) => {
          const active = selectedDay === day;
          return (
            <button
              key={day}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onSelectDay(day)}
              className={`min-h-[44px] px-4 py-2 rounded-xl text-xs font-semibold transition-all whitespace-nowrap shrink-0 flex items-center gap-1.5 cursor-pointer ${
                active
                  ? 'bg-[#800000] text-white shadow-sm shadow-[#800000]/20'
                  : 'bg-white dark:bg-[#161922] text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-slate-800 hover:border-[#800000]/35 dark:hover:border-[#D4A017]/40'
              }`}
            >
              <span>{day}</span>
              <span
                className={`text-[11px] font-mono tabular-nums ${
                  active ? 'text-[#F4D06F]' : 'text-slate-400 dark:text-slate-500'
                }`}
              >
                ({dayCounts[day]})
              </span>
            </button>
          );
        })}
      </div>

      {/* All Subjects View vs Specific Day Chronological View */}
      {selectedDay === 'All' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {ENROLLED_SUBJECTS.map((subject) => (
            <button
              key={subject.code}
              type="button"
              onClick={() => setInspectedSubject(subject)}
              className="text-left bg-white dark:bg-[#161922] hover:border-[#800000]/40 dark:hover:border-[#D4A017]/50 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-4 sm:p-5 flex flex-col justify-between transition-all cursor-pointer"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-mono font-bold text-[#800000] dark:text-[#F4D06F]">
                    {subject.code}
                  </span>
                  <span className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                    {subject.units.toFixed(1)} Units
                  </span>
                </div>
                <h2 className="text-base font-display font-bold text-[#14171F] dark:text-white mt-1 leading-snug">
                  {subject.title}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">
                  {subject.faculty}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 space-y-1.5">
                {subject.sessions.map((session) => (
                  <div
                    key={session.id}
                    className="flex items-center justify-between gap-2 text-xs"
                  >
                    <span className="font-mono font-medium text-slate-700 dark:text-slate-200 tabular-nums">
                      {session.day} · {session.timeRange}
                    </span>
                    <span
                      className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-bold ${
                        session.type === 'LAB'
                          ? 'bg-[#D4A017]/15 text-[#8A6500] dark:text-[#F4D06F]'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {session.type}
                    </span>
                  </div>
                ))}
              </div>
            </button>
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          {daySessions.map(({ subject, session }) => (
            <button
              key={session.id}
              type="button"
              onClick={() => setInspectedSubject(subject)}
              className="w-full text-left bg-white dark:bg-[#161922] hover:border-[#800000]/40 dark:hover:border-[#D4A017]/50 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-all cursor-pointer"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs">
                  <span className="font-mono font-bold text-[#800000] dark:text-[#F4D06F]">
                    {subject.code}
                  </span>
                  <span aria-hidden="true" className="text-slate-400">·</span>
                  <span
                    className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-bold ${
                      session.type === 'LAB'
                        ? 'bg-[#D4A017]/15 text-[#8A6500] dark:text-[#F4D06F]'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {session.type}
                  </span>
                  <span aria-hidden="true" className="text-slate-400">·</span>
                  <span className="font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                    {subject.units.toFixed(1)} Units
                  </span>
                </div>
                <h2 className="text-base font-display font-bold text-[#14171F] dark:text-white">
                  {subject.title}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                  {subject.faculty}
                </p>
              </div>

              <div className="flex items-center gap-2 text-xs font-mono font-semibold text-[#14171F] dark:text-white bg-[#F4F5F7] dark:bg-[#0E1015] px-3.5 py-2.5 rounded-xl border border-slate-200/70 dark:border-slate-800 shrink-0 tabular-nums">
                <Clock className="w-4 h-4 text-[#800000] dark:text-[#D4A017] shrink-0" />
                <span>{session.timeRange}</span>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Subject Detail Sheet */}
      <BottomSheetModal
        open={Boolean(inspectedSubject)}
        onClose={() => setInspectedSubject(null)}
        title={inspectedSubject ? `${inspectedSubject.code} — ${inspectedSubject.title}` : ''}
        subtitle={inspectedSubject ? `${inspectedSubject.units.toFixed(1)} Credited Units · ${STUDENT_PROFILE.programShort}` : ''}
      >
        {inspectedSubject && (
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-[#F4F5F7] dark:bg-[#0E1015] border border-slate-200/70 dark:border-slate-800 space-y-2.5">
              <div className="flex items-start gap-2.5">
                <UserCheck className="w-4 h-4 text-[#800000] dark:text-[#D4A017] mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Assigned Faculty</p>
                  <p className="text-sm font-semibold text-[#14171F] dark:text-white">
                    {inspectedSubject.faculty}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <BookOpen className="w-4 h-4 text-[#800000] dark:text-[#D4A017] mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Campus & Section</p>
                  <p className="text-sm font-medium text-[#14171F] dark:text-white">
                    {STUDENT_PROFILE.campus} · {STUDENT_PROFILE.programShort}
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
                Weekly Class Meetings
              </h3>
              <div className="space-y-2">
                {inspectedSubject.sessions.map((session) => (
                  <div
                    key={session.id}
                    className="flex items-center justify-between px-3.5 py-2.5 rounded-xl border border-slate-200/80 dark:border-slate-800 text-xs sm:text-sm"
                  >
                    <span className="font-mono font-medium text-[#14171F] dark:text-white tabular-nums">
                      {session.day} · {session.timeRange}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-[#800000]/10 dark:bg-[#D4A017]/20 text-[#800000] dark:text-[#F4D06F] font-mono text-xs font-bold">
                      {session.type}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  const code = inspectedSubject.code;
                  setInspectedSubject(null);
                  onEvaluateSubject(code);
                }}
                className="min-h-[44px] w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#800000] hover:bg-[#5C0000] text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                Evaluate Faculty for {inspectedSubject.code}
              </button>
            </div>
          </div>
        )}
      </BottomSheetModal>
    </div>
  );
};
