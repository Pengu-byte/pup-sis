import React, { useEffect, useState } from 'react';
import { CheckCircle2, Star } from 'lucide-react';
import { ENROLLED_SUBJECTS } from '../data/pupData';
import { FacultyEvaluationSubmission } from '../types/portal';
import { BottomSheetModal } from './BottomSheetModal';

interface FacultyEvaluationSheetProps {
  open: boolean;
  initialSubjectCode?: string;
  evaluations: Record<string, FacultyEvaluationSubmission>;
  onSubmitEvaluation: (submission: FacultyEvaluationSubmission) => void;
  onClose: () => void;
  onNotify: (message: string, tone?: 'success' | 'info' | 'warning' | 'error') => void;
}

const CRITERIA: {
  key: keyof FacultyEvaluationSubmission['ratings'];
  label: string;
}[] = [
  { key: 'mastery', label: 'Subject Mastery & Preparedness' },
  { key: 'clarity', label: 'Instructional Clarity & Syllabus Pacing' },
  { key: 'engagement', label: 'Student Engagement & Fair Assessment' },
  { key: 'punctuality', label: 'Punctuality & Consultation Availability' },
];

export const FacultyEvaluationSheet: React.FC<FacultyEvaluationSheetProps> = ({
  open,
  initialSubjectCode,
  evaluations,
  onSubmitEvaluation,
  onClose,
  onNotify,
}) => {
  const [selectedCode, setSelectedCode] = useState<string>(
    initialSubjectCode || ENROLLED_SUBJECTS[0].code
  );
  const [ratings, setRatings] = useState<FacultyEvaluationSubmission['ratings']>({
    mastery: 5,
    clarity: 5,
    engagement: 5,
    punctuality: 5,
  });
  const [comment, setComment] = useState<string>('');

  useEffect(() => {
    if (initialSubjectCode) {
      setSelectedCode(initialSubjectCode);
    }
  }, [initialSubjectCode]);

  useEffect(() => {
    const existing = evaluations[selectedCode];
    if (existing) {
      setRatings(existing.ratings);
      setComment(existing.comment);
    } else {
      setRatings({ mastery: 5, clarity: 5, engagement: 5, punctuality: 5 });
      setComment('');
    }
  }, [selectedCode, evaluations]);

  const activeSubject =
    ENROLLED_SUBJECTS.find((s) => s.code === selectedCode) ?? ENROLLED_SUBJECTS[0];
  const alreadyEvaluated = Boolean(evaluations[activeSubject.code]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const values = Object.values(ratings);
    if (values.some((v) => v < 1 || v > 5)) {
      onNotify('Please rate all evaluation criteria from 1 to 5.', 'warning');
      return;
    }

    onSubmitEvaluation({
      subjectCode: activeSubject.code,
      faculty: activeSubject.faculty,
      ratings,
      comment: comment.trim(),
      submittedAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    });
  };

  return (
    <BottomSheetModal
      open={open}
      onClose={onClose}
      title="Faculty Performance Evaluation"
      subtitle="1st Semester, AY 2026-2027 · Confidential Student Feedback"
      maxWidthClass="md:max-w-2xl"
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Subject Selector */}
        <div>
          <label
            htmlFor="eval-subject-select"
            className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1.5"
          >
            Select Enrolled Subject & Faculty
          </label>
          <select
            id="eval-subject-select"
            value={selectedCode}
            onChange={(e) => setSelectedCode(e.target.value)}
            className="w-full h-12 px-3.5 rounded-xl bg-[#F4F5F7] dark:bg-[#0E1015] border border-slate-200 dark:border-slate-800 text-sm font-medium text-[#14171F] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#800000] dark:focus:ring-[#D4A017]"
          >
            {ENROLLED_SUBJECTS.map((subj) => {
              const done = Boolean(evaluations[subj.code]);
              return (
                <option key={subj.code} value={subj.code}>
                  {subj.code} — {subj.title} {done ? '✓ Evaluated' : ''}
                </option>
              );
            })}
          </select>
        </div>

        {/* Selected Subject Header */}
        <div className="p-4 rounded-2xl bg-[#F4F5F7] dark:bg-[#0E1015] border border-slate-200/80 dark:border-slate-800 flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-mono font-bold text-[#800000] dark:text-[#F4D06F]">
              {activeSubject.code} · {activeSubject.units.toFixed(1)} Units
            </p>
            <p className="text-sm font-display font-bold text-[#14171F] dark:text-white mt-0.5">
              {activeSubject.faculty}
            </p>
          </div>
          {alreadyEvaluated && (
            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-600/25 text-emerald-700 dark:text-emerald-400 text-[11px] font-bold shrink-0">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Submitted</span>
            </span>
          )}
        </div>

        {/* Rating Criteria */}
        <div className="space-y-3.5">
          {CRITERIA.map((criterion) => {
            const currentScore = ratings[criterion.key];
            return (
              <div
                key={criterion.key}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800"
              >
                <span className="text-xs sm:text-sm font-medium text-[#14171F] dark:text-slate-200">
                  {criterion.label}
                </span>
                <div className="flex items-center gap-1.5" role="group" aria-label={criterion.label}>
                  {[1, 2, 3, 4, 5].map((score) => {
                    const selected = score <= currentScore;
                    return (
                      <button
                        key={score}
                        type="button"
                        onClick={() =>
                          setRatings((prev) => ({
                            ...prev,
                            [criterion.key]: score,
                          }))
                        }
                        className={`min-w-[40px] min-h-[40px] rounded-xl flex items-center justify-center border transition-colors cursor-pointer ${
                          selected
                            ? 'bg-[#800000] border-[#800000] text-[#F4D06F]'
                            : 'bg-white dark:bg-[#0E1015] border-slate-200 dark:border-slate-800 text-slate-400 hover:border-[#800000]/40'
                        }`}
                        aria-label={`Rate ${score} out of 5 for ${criterion.label}`}
                        aria-pressed={currentScore === score}
                      >
                        <Star className={`w-4 h-4 ${selected ? 'fill-current' : ''}`} />
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Optional Feedback */}
        <div>
          <label
            htmlFor="eval-comments"
            className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1.5"
          >
            Constructive Remarks (Optional)
          </label>
          <textarea
            id="eval-comments"
            rows={3}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Share feedback on teaching methods, lab exercises, or consultation support..."
            className="w-full p-3.5 rounded-xl bg-[#F4F5F7] dark:bg-[#0E1015] border border-slate-200 dark:border-slate-800 text-sm text-[#14171F] dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#800000] dark:focus:ring-[#D4A017]"
          />
        </div>

        <div className="flex items-center justify-end gap-3 pt-1">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            Close
          </button>
          <button
            type="submit"
            className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#800000] hover:bg-[#5C0000] text-white text-xs font-semibold transition-colors cursor-pointer"
          >
            {alreadyEvaluated ? 'Update Evaluation' : 'Submit Evaluation'}
          </button>
        </div>
      </form>
    </BottomSheetModal>
  );
};
