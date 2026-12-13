import React, { useMemo, useState } from 'react';
import { CheckCircle2, Download, Loader2, ShieldCheck } from 'lucide-react';
import { ENROLLED_SUBJECTS, STUDENT_PROFILE } from '../data/pupData';
import { BottomSheetModal } from './BottomSheetModal';
import { PupCrest } from './PupCrest';

interface DigitalCorSheetProps {
  open: boolean;
  onClose: () => void;
  onNotify: (message: string, tone?: 'success' | 'info' | 'warning' | 'error') => void;
}

function buildDeterministicQrMatrix(seedText: string, size = 25): boolean[][] {
  const grid: boolean[][] = Array.from({ length: size }, () => Array(size).fill(false));

  const placeFinder = (rowOffset: number, colOffset: number) => {
    for (let r = 0; r < 7; r++) {
      for (let c = 0; c < 7; c++) {
        const isBorder = r === 0 || r === 6 || c === 0 || c === 6;
        const isCenter = r >= 2 && r <= 4 && c >= 2 && c <= 4;
        grid[rowOffset + r][colOffset + c] = isBorder || isCenter;
      }
    }
  };

  placeFinder(0, 0);
  placeFinder(0, size - 7);
  placeFinder(size - 7, 0);

  let hash = 2166136261;
  for (let i = 0; i < seedText.length; i++) {
    hash ^= seedText.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      const inTopLeft = r < 8 && c < 8;
      const inTopRight = r < 8 && c >= size - 8;
      const inBottomLeft = r >= size - 8 && c < 8;
      if (inTopLeft || inTopRight || inBottomLeft) continue;

      if (r === 6 || c === 6) {
        grid[r][c] = (r + c) % 2 === 0;
        continue;
      }

      hash ^= (r * 31 + c * 17) & 0xff;
      hash = Math.imul(hash, 16777619);
      grid[r][c] = (hash >>> 0) % 11 < 5;
    }
  }

  return grid;
}

export const DigitalCorSheet: React.FC<DigitalCorSheetProps> = ({ open, onClose, onNotify }) => {
  const [downloading, setDownloading] = useState<boolean>(false);
  const [downloaded, setDownloaded] = useState<boolean>(false);

  const qrMatrix = useMemo(
    () => buildDeterministicQrMatrix(`${STUDENT_PROFILE.corReference}|${STUDENT_PROFILE.studentNumber}`),
    []
  );

  const handleDownloadCor = () => {
    setDownloading(true);
    window.setTimeout(() => {
      setDownloading(false);
      setDownloaded(true);

      const content = [
        'POLYTECHNIC UNIVERSITY OF THE PHILIPPINES',
        'QUEZON CITY CAMPUS (COMMONWEALTH)',
        'DIGITAL CERTIFICATE OF REGISTRATION (COR)',
        '==================================================',
        `COR Reference : ${STUDENT_PROFILE.corReference}`,
        `Full Name     : ${STUDENT_PROFILE.fullName}`,
        `Student No.   : ${STUDENT_PROFILE.studentNumber}`,
        `Program       : ${STUDENT_PROFILE.program}`,
        `Term          : ${STUDENT_PROFILE.term}`,
        `Enrolled Load : ${STUDENT_PROFILE.enrolledLoad}`,
        `Assessment    : ${STUDENT_PROFILE.assessment}`,
        '==================================================',
        'ENROLLED SUBJECTS:',
        ...ENROLLED_SUBJECTS.map(
          (s) => `- ${s.code} | ${s.title} (${s.units.toFixed(1)} u) | ${s.faculty} | ${s.scheduleSummary}`
        ),
      ].join('\n');

      const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = `PUPQC-COR-${STUDENT_PROFILE.studentNumber}.txt`;
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
      URL.revokeObjectURL(url);

      onNotify(
        `Digital COR downloaded for ${STUDENT_PROFILE.studentNumber} (${STUDENT_PROFILE.corReference}).`,
        'success'
      );
    }, 550);
  };

  return (
    <BottomSheetModal
      open={open}
      onClose={onClose}
      title="Digital Certificate of Registration"
      subtitle={`${STUDENT_PROFILE.corReference} · ${STUDENT_PROFILE.term}`}
      maxWidthClass="md:max-w-2xl"
    >
      <div className="space-y-5">
        {/* Official COR Header + QR Code */}
        <div className="rounded-2xl bg-[#F4F5F7] dark:bg-[#0E1015] border border-slate-200/80 dark:border-slate-800 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2.5">
              <PupCrest className="w-8 h-8 shrink-0" />
              <div>
                <p className="text-xs font-bold text-[#800000] dark:text-[#F4D06F]">
                  Polytechnic University of the Philippines
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {STUDENT_PROFILE.campus}
                </p>
              </div>
            </div>

            <div className="pt-1 space-y-0.5 text-xs">
              <p className="font-display font-bold text-sm text-[#14171F] dark:text-white">
                {STUDENT_PROFILE.fullName}
              </p>
              <p className="font-mono text-slate-600 dark:text-slate-300 tabular-nums">
                {STUDENT_PROFILE.studentNumber} · {STUDENT_PROFILE.program}
              </p>
              <p className="text-emerald-700 dark:text-emerald-400 font-semibold flex items-center gap-1 pt-1">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>{STUDENT_PROFILE.assessment}</span>
              </p>
            </div>
          </div>

          <div className="self-start sm:self-center bg-white p-2.5 rounded-xl border border-slate-200 shrink-0">
            <svg
              viewBox="0 0 25 25"
              className="w-24 h-24 text-[#14171F]"
              role="img"
              aria-label={`Verification QR code for ${STUDENT_PROFILE.corReference}`}
            >
              <rect width="25" height="25" fill="#FFFFFF" />
              {qrMatrix.map((row, r) =>
                row.map((filled, c) =>
                  filled ? (
                    <rect key={`${r}-${c}`} x={c} y={r} width="1" height="1" fill="#14171F" />
                  ) : null
                )
              )}
            </svg>
            <p className="text-[9px] font-mono text-center text-slate-600 mt-1 tabular-nums">
              {STUDENT_PROFILE.corReference}
            </p>
          </div>
        </div>

        {/* Enrolled Load Table */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Enrolled Subjects ({STUDENT_PROFILE.enrolledLoad})
            </h3>
            <span className="text-xs font-mono font-bold text-[#800000] dark:text-[#F4D06F] tabular-nums">
              Total: {STUDENT_PROFILE.creditedUnits} Units
            </span>
          </div>

          <div className="rounded-2xl border border-slate-200/80 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800 overflow-hidden">
            {ENROLLED_SUBJECTS.map((subject) => (
              <div key={subject.code} className="px-4 py-3 flex items-start justify-between gap-3 text-xs">
                <div className="min-w-0">
                  <p className="font-mono font-bold text-[#800000] dark:text-[#F4D06F]">
                    {subject.code}
                  </p>
                  <p className="font-semibold text-[#14171F] dark:text-white truncate">
                    {subject.title}
                  </p>
                  <p className="text-slate-500 dark:text-slate-400 mt-0.5">
                    {subject.scheduleSummary}
                  </p>
                </div>
                <span className="font-mono font-semibold text-slate-700 dark:text-slate-200 tabular-nums shrink-0">
                  {subject.units.toFixed(1)}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Download PDF Action */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
          <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
            {downloaded ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span className="text-emerald-700 dark:text-emerald-400 font-medium">
                  COR file saved to device.
                </span>
              </>
            ) : (
              <span>Validated for {STUDENT_PROFILE.term}</span>
            )}
          </div>

          <button
            type="button"
            onClick={handleDownloadCor}
            disabled={downloading}
            className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#800000] hover:bg-[#5C0000] disabled:opacity-75 text-white text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            {downloading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Generating COR Copy...</span>
              </>
            ) : (
              <>
                <Download className="w-4 h-4" />
                <span>Download PDF / COR Copy</span>
              </>
            )}
          </button>
        </div>
      </div>
    </BottomSheetModal>
  );
};
