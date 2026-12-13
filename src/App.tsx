import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { INITIAL_NOTICES, STUDENT_PROFILE } from './data/pupData';
import {
  DayFilter,
  FacultyEvaluationSubmission,
  PortalNotice,
  TabId,
  ToastItem,
  UserRole,
} from './types/portal';
import { ToastContainer } from './components/ToastContainer';
import { LoginScreen } from './components/LoginScreen';
import { PortalShell } from './components/PortalShell';
import { DashboardScreen } from './components/DashboardScreen';
import { ScheduleScreen } from './components/ScheduleScreen';
import { GradesScreen } from './components/GradesScreen';
import { NoticesScreen } from './components/NoticesScreen';
import { ProfileScreen } from './components/ProfileScreen';
import { DigitalCorSheet } from './components/DigitalCorSheet';
import { FacultyEvaluationSheet } from './components/FacultyEvaluationSheet';
import { TeacherPortal } from './components/TeacherPortal';
import { BottomSheetModal } from './components/BottomSheetModal';

export default function App() {
  const [authenticatedRole, setAuthenticatedRole] = useState<UserRole | null>(null);
  const [signedInIdentifier, setSignedInIdentifier] = useState<string>('');
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [scheduleDay, setScheduleDay] = useState<DayFilter>('All');

  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem('pup_sis_dark_mode') === 'true';
    } catch {
      return false;
    }
  });

  const [gradeAlertsEnabled, setGradeAlertsEnabled] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('pup_sis_grade_alerts');
      return saved === null ? true : saved === 'true';
    } catch {
      return true;
    }
  });

  const [notices, setNotices] = useState<PortalNotice[]>(INITIAL_NOTICES);
  const [activeNotice, setActiveNotice] = useState<PortalNotice | null>(null);

  const [corOpen, setCorOpen] = useState<boolean>(false);
  const [evaluationOpen, setEvaluationOpen] = useState<boolean>(false);
  const [signOutConfirmOpen, setSignOutConfirmOpen] = useState<boolean>(false);
  const [evaluationSubjectCode, setEvaluationSubjectCode] = useState<string>('COMP 006');
  const [evaluations, setEvaluations] = useState<Record<string, FacultyEvaluationSubmission>>(() => {
    try {
      const raw = localStorage.getItem('pup_sis_evaluations');
      return raw ? (JSON.parse(raw) as Record<string, FacultyEvaluationSubmission>) : {};
    } catch {
      return {};
    }
  });

  const [toasts, setToasts] = useState<ToastItem[]>([]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    try {
      localStorage.setItem('pup_sis_dark_mode', String(darkMode));
    } catch {
      // Ignore storage quota errors
    }
  }, [darkMode]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const pushToast = useCallback(
    (message: string, tone: ToastItem['tone'] = 'info') => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-2), { id, message, tone }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((item) => item.id !== id));
      }, 3400);
    },
    []
  );

  const handleToggleDarkMode = useCallback(() => {
    setDarkMode((prev) => {
      const next = !prev;
      pushToast(next ? 'Dark Mode enabled.' : 'Light Mode enabled.', 'info');
      return next;
    });
  }, [pushToast]);

  const handleToggleGradeAlerts = useCallback(() => {
    setGradeAlertsEnabled((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('pup_sis_grade_alerts', String(next));
      } catch {
        // Ignore storage errors
      }
      pushToast(
        next ? 'Grade Release Alerts turned on.' : 'Grade Release Alerts turned off.',
        next ? 'success' : 'info'
      );
      return next;
    });
  }, [pushToast]);

  const handleLoginSuccess = useCallback(
    (role: UserRole, identifier: string) => {
      setAuthenticatedRole(role);
      setSignedInIdentifier(identifier);
      setActiveTab('home');
      if (role === 'student') {
        pushToast(
          `Signed in as ${STUDENT_PROFILE.displayName} (${identifier}).`,
          'success'
        );
      } else {
        pushToast(
          `Signed in to Faculty Portal as Prof. Ernesto G. Odpaga (${identifier}).`,
          'success'
        );
      }
    },
    [pushToast]
  );

  const handleSignOut = useCallback(() => {
    setSignOutConfirmOpen(false);
    setAuthenticatedRole(null);
    setSignedInIdentifier('');
    setActiveTab('home');
    setCorOpen(false);
    setEvaluationOpen(false);
    setActiveNotice(null);
    pushToast('Signed out of PUP SIS Portal.', 'info');
  }, [pushToast]);

  const handleOpenNotice = useCallback((notice: PortalNotice) => {
    setNotices((prev) =>
      prev.map((item) => (item.id === notice.id ? { ...item, unread: false } : item))
    );
    setActiveNotice({ ...notice, unread: false });
  }, []);

  const handleMarkAllNoticesRead = useCallback(() => {
    setNotices((prev) => prev.map((item) => ({ ...item, unread: false })));
    pushToast('All campus notices marked as read.', 'success');
  }, [pushToast]);

  const handleOpenEvaluation = useCallback((subjectCode?: string) => {
    if (subjectCode) {
      setEvaluationSubjectCode(subjectCode);
    }
    setEvaluationOpen(true);
  }, []);

  const handleSubmitEvaluation = useCallback(
    (submission: FacultyEvaluationSubmission) => {
      setEvaluations((prev) => {
        const next = { ...prev, [submission.subjectCode]: submission };
        try {
          localStorage.setItem('pup_sis_evaluations', JSON.stringify(next));
        } catch {
          // Ignore storage errors
        }
        return next;
      });
      pushToast(`Faculty evaluation submitted for ${submission.subjectCode}.`, 'success');
    },
    [pushToast]
  );

  const unreadNoticesCount = useMemo(
    () => notices.filter((n) => n.unread).length,
    [notices]
  );

  return (
    <>
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />

      {authenticatedRole === null ? (
        <LoginScreen
          darkMode={darkMode}
          onToggleDarkMode={handleToggleDarkMode}
          onLoginSuccess={handleLoginSuccess}
          onNotify={pushToast}
        />
      ) : authenticatedRole === 'teacher' ? (
        <TeacherPortal
          facultyIdentifier={signedInIdentifier}
          notices={notices}
          darkMode={darkMode}
          onToggleDarkMode={handleToggleDarkMode}
          onOpenNotice={handleOpenNotice}
          onMarkAllNoticesRead={handleMarkAllNoticesRead}
          onRequestSignOut={() => setSignOutConfirmOpen(true)}
          onNotify={pushToast}
        />
      ) : (
        <PortalShell
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          unreadNoticesCount={unreadNoticesCount}
          darkMode={darkMode}
          onToggleDarkMode={handleToggleDarkMode}
          onRequestSignOut={() => setSignOutConfirmOpen(true)}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            >
              {activeTab === 'home' && (
                <DashboardScreen
                  latestNotice={notices[0]}
                  evaluatedCount={Object.keys(evaluations).length}
                  totalSubjects={8}
                  onNavigateTab={setActiveTab}
                  onOpenNextClassSchedule={() => {
                    setScheduleDay('Sat');
                    setActiveTab('schedule');
                  }}
                  onOpenCor={() => setCorOpen(true)}
                  onOpenEvaluation={() => handleOpenEvaluation()}
                  onOpenNotice={handleOpenNotice}
                />
              )}

              {activeTab === 'schedule' && (
                <ScheduleScreen
                  selectedDay={scheduleDay}
                  onSelectDay={setScheduleDay}
                  onEvaluateSubject={(code) => handleOpenEvaluation(code)}
                />
              )}

              {activeTab === 'grades' && <GradesScreen />}

              {activeTab === 'notices' && (
                <NoticesScreen
                  notices={notices}
                  onOpenNotice={handleOpenNotice}
                  onMarkAllRead={handleMarkAllNoticesRead}
                />
              )}

              {activeTab === 'profile' && (
                <ProfileScreen
                  darkMode={darkMode}
                  onToggleDarkMode={handleToggleDarkMode}
                  gradeAlertsEnabled={gradeAlertsEnabled}
                  onToggleGradeAlerts={handleToggleGradeAlerts}
                  onOpenCor={() => setCorOpen(true)}
                  onOpenEvaluation={() => handleOpenEvaluation()}
                  onRequestSignOut={() => setSignOutConfirmOpen(true)}
                />
              )}
            </motion.div>
          </AnimatePresence>

          {/* Digital COR Sheet */}
          <DigitalCorSheet
            open={corOpen}
            onClose={() => setCorOpen(false)}
            onNotify={pushToast}
          />

          {/* Faculty Evaluation Sheet */}
          <FacultyEvaluationSheet
            open={evaluationOpen}
            initialSubjectCode={evaluationSubjectCode}
            evaluations={evaluations}
            onSubmitEvaluation={handleSubmitEvaluation}
            onClose={() => setEvaluationOpen(false)}
            onNotify={pushToast}
          />
        </PortalShell>
      )}

      {/* Shared Notice Detail Modal */}
      <BottomSheetModal
        open={Boolean(activeNotice)}
        onClose={() => setActiveNotice(null)}
        title={activeNotice?.title ?? ''}
        subtitle={
          activeNotice
            ? `${activeNotice.category} · ${activeNotice.date} · ${activeNotice.reference}`
            : ''
        }
      >
        {activeNotice && (
          <div className="space-y-4">
            <div className="px-3.5 py-2.5 rounded-xl bg-[#F4F5F7] dark:bg-[#0E1015] border border-slate-200/70 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-300">
              Issued by{' '}
              <span className="font-semibold text-[#14171F] dark:text-white">
                {activeNotice.office}
              </span>
            </div>

            <div className="space-y-3 text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
              {activeNotice.body.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setActiveNotice(null)}
                className="min-h-[44px] px-5 py-2 rounded-xl bg-[#800000] hover:bg-[#5C0000] text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                Close Notice
              </button>
            </div>
          </div>
        )}
      </BottomSheetModal>

      {/* Shared Sign Out Confirmation Dialog */}
      <BottomSheetModal
        open={signOutConfirmOpen}
        onClose={() => setSignOutConfirmOpen(false)}
        title="Sign Out of PUP SIS?"
        subtitle="Polytechnic University of the Philippines – Quezon City"
        maxWidthClass="md:max-w-md"
      >
        <div className="space-y-4">
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            You are currently signed in as{' '}
            <span className="font-semibold text-[#14171F] dark:text-white">
              {authenticatedRole === 'teacher'
                ? 'Prof. Ernesto G. Odpaga'
                : STUDENT_PROFILE.displayName}
            </span>{' '}
            (<span className="font-mono">{signedInIdentifier}</span>). Confirming will return you
            to the role selection and sign-in screen.
          </p>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setSignOutConfirmOpen(false)}
              className="min-h-[44px] px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              Stay Signed In
            </button>
            <button
              type="button"
              onClick={handleSignOut}
              className="min-h-[44px] px-5 py-2 rounded-xl bg-rose-700 hover:bg-rose-800 text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              Confirm Sign Out
            </button>
          </div>
        </div>
      </BottomSheetModal>
    </>
  );
}
