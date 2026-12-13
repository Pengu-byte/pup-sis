import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  BookOpenCheck,
  ChevronRight,
  Eye,
  EyeOff,
  GraduationCap,
  KeyRound,
  Loader2,
  Moon,
  ShieldCheck,
  Sun,
} from 'lucide-react';
import { STUDENT_PROFILE } from '../data/pupData';
import { UserRole } from '../types/portal';
import { PupCrest } from './PupCrest';
import { BottomSheetModal } from './BottomSheetModal';

interface LoginScreenProps {
  darkMode: boolean;
  onToggleDarkMode: () => void;
  onLoginSuccess: (role: UserRole, identifier: string) => void;
  onNotify: (message: string, tone?: 'success' | 'info' | 'warning' | 'error') => void;
}

const TEACHER_DEMO_ID = 'FAC-QC-2021-014';
const TEACHER_DEMO_EMAIL = 'egodpaga@pup.edu.ph';

export const LoginScreen: React.FC<LoginScreenProps> = ({
  darkMode,
  onToggleDarkMode,
  onLoginSuccess,
  onNotify,
}) => {
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);

  // Student credentials
  const [studentNumber, setStudentNumber] = useState<string>(STUDENT_PROFILE.studentNumber);
  const [birthDate, setBirthDate] = useState<string>(STUDENT_PROFILE.birthDateISO);

  // Teacher credentials
  const [facultyId, setFacultyId] = useState<string>(TEACHER_DEMO_ID);
  const [facultyEmail, setFacultyEmail] = useState<string>(TEACHER_DEMO_EMAIL);

  const [password, setPassword] = useState<string>('pupqc-sis-2026');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errors, setErrors] = useState<{
    primaryId?: string;
    secondaryField?: string;
    password?: string;
  }>({});

  const [forgotOpen, setForgotOpen] = useState<boolean>(false);
  const [recoveryInput, setRecoveryInput] = useState<string>(STUDENT_PROFILE.studentNumber);
  const [recoveryError, setRecoveryError] = useState<string>('');
  const [campusImgFailed, setCampusImgFailed] = useState<boolean>(false);

  const handleSelectRole = (role: UserRole) => {
    setSelectedRole(role);
    setErrors({});
    setShowPassword(false);
    setPassword('pupqc-sis-2026');
    if (role === 'student') {
      setStudentNumber(STUDENT_PROFILE.studentNumber);
      setBirthDate(STUDENT_PROFILE.birthDateISO);
      setRecoveryInput(STUDENT_PROFILE.studentNumber);
    } else {
      setFacultyId(TEACHER_DEMO_ID);
      setFacultyEmail(TEACHER_DEMO_EMAIL);
      setRecoveryInput(TEACHER_DEMO_ID);
    }
  };

  const handleClearFields = () => {
    if (selectedRole === 'student') {
      setStudentNumber('');
      setBirthDate('');
    } else {
      setFacultyId('');
      setFacultyEmail('');
    }
    setPassword('');
    setErrors({});
  };

  const handleFillDemo = () => {
    if (selectedRole === 'student') {
      setStudentNumber(STUDENT_PROFILE.studentNumber);
      setBirthDate(STUDENT_PROFILE.birthDateISO);
      setPassword('pupqc-sis-2026');
      onNotify('Sample PUPQC student credentials filled.', 'info');
    } else {
      setFacultyId(TEACHER_DEMO_ID);
      setFacultyEmail(TEACHER_DEMO_EMAIL);
      setPassword('pupqc-sis-2026');
      onNotify('Sample PUPQC faculty credentials filled.', 'info');
    }
    setErrors({});
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRole) return;

    const nextErrors: typeof errors = {};
    if (selectedRole === 'student') {
      if (!studentNumber.trim()) nextErrors.primaryId = 'Student Number is required.';
      if (!birthDate.trim()) nextErrors.secondaryField = 'Birth Date is required.';
    } else {
      if (!facultyId.trim()) nextErrors.primaryId = 'Faculty ID is required.';
      if (!facultyEmail.trim()) nextErrors.secondaryField = 'PUP Webmail is required.';
    }
    if (!password.trim()) {
      nextErrors.password = 'Password is required.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      onNotify('Please complete all required sign-in fields.', 'error');
      return;
    }

    setErrors({});
    setIsLoading(true);
    const identifier =
      selectedRole === 'student' ? studentNumber.trim() : facultyId.trim();

    window.setTimeout(() => {
      setIsLoading(false);
      onLoginSuccess(selectedRole, identifier);
    }, 650);
  };

  const handleRecoverySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!recoveryInput.trim()) {
      setRecoveryError(
        selectedRole === 'teacher'
          ? 'Please enter your Faculty ID or PUP Webmail.'
          : 'Please enter your Student Number or PUP Webmail.'
      );
      return;
    }
    setRecoveryError('');
    setForgotOpen(false);
    onNotify(
      `Password reset instructions sent for ${recoveryInput.trim()}. Check your PUP Webmail.`,
      'success'
    );
  };

  return (
    <div className="min-h-screen bg-[#F4F5F7] dark:bg-[#0E1015] text-[#14171F] dark:text-[#F4F5F7] flex flex-col lg:grid lg:grid-cols-12">
      {/* Top / Left Campus Showcase */}
      <div className="relative lg:col-span-6 xl:col-span-7 bg-[#5C0000] text-white overflow-hidden flex flex-col justify-between min-h-[210px] lg:min-h-screen">
        {!campusImgFailed ? (
          <img
            src={STUDENT_PROFILE.campusBannerUrl}
            alt="Polytechnic University of the Philippines Quezon City Campus"
            referrerPolicy="no-referrer"
            onError={() => setCampusImgFailed(true)}
            className="absolute inset-0 w-full h-full object-cover opacity-55"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-[#800000] via-[#5C0000] to-[#2B0000]" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#360000]/95 via-[#5C0000]/65 to-[#5C0000]/45" />

        <div className="relative z-10 flex items-center justify-between p-5 sm:p-8">
          <div className="flex items-center gap-3">
            <PupCrest className="w-10 h-10 shrink-0" />
            <div>
              <p className="text-xs font-medium text-[#F4D06F] tracking-wide">
                Polytechnic University of the Philippines
              </p>
              <p className="text-sm font-display font-bold tracking-tight text-white">
                Quezon City Campus · Commonwealth
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onToggleDarkMode}
            className="lg:hidden min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl bg-white/15 hover:bg-white/25 text-white backdrop-blur-sm transition-colors cursor-pointer"
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
        </div>

        <div className="relative z-10 p-5 sm:p-8 lg:p-12 max-w-xl">
          <p className="text-xs font-medium text-[#F4D06F] mb-2">
            Student Information System · 1st Semester, AY 2026-2027
          </p>
          <h1
            className="text-2xl sm:text-3xl lg:text-4xl font-display font-extrabold tracking-tight text-white leading-tight"
            style={{ textWrap: 'balance' }}
          >
            PUP SIS Portal
          </h1>
          <p className="hidden sm:block text-sm sm:text-base text-white/85 mt-3 leading-relaxed">
            Unified academic portal for Polytechnic University of the Philippines – Quezon City
            students and teaching faculty.
          </p>
        </div>
      </div>

      {/* Right / Bottom Auth Container */}
      <div className="lg:col-span-6 xl:col-span-5 flex flex-col justify-center px-5 py-7 sm:px-10 lg:px-12 relative">
        <div className="hidden lg:flex justify-end mb-6">
          <button
            type="button"
            onClick={onToggleDarkMode}
            className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#171A22] text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2 transition-colors cursor-pointer"
          >
            {darkMode ? <Sun className="w-4 h-4 text-[#D4A017]" /> : <Moon className="w-4 h-4 text-[#800000]" />}
            <span>{darkMode ? 'Light Mode' : 'Dark Mode'}</span>
          </button>
        </div>

        <div className="w-full max-w-md mx-auto bg-white dark:bg-[#161922] rounded-3xl border border-slate-200/80 dark:border-slate-800 p-6 sm:p-8 shadow-sm overflow-hidden">
          <AnimatePresence mode="wait">
            {selectedRole === null ? (
              /* Step 1: Role Selection Gate */
              <motion.div
                key="role-selection"
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-5"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold text-[#800000] dark:text-[#F4D06F]">
                      Step 1 of 2 · Portal Access
                    </p>
                    <h2 className="text-xl font-display font-bold text-[#14171F] dark:text-white tracking-tight mt-0.5">
                      Are you a Student or a Teacher?
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                      Choose your role first to open the appropriate PUPQC sign-in form.
                    </p>
                  </div>
                  <ShieldCheck className="w-6 h-6 text-[#800000] dark:text-[#D4A017] shrink-0" />
                </div>

                <div className="space-y-3" role="group" aria-label="Select portal role">
                  <button
                    type="button"
                    onClick={() => handleSelectRole('student')}
                    className="w-full min-h-[88px] text-left p-4 rounded-2xl bg-[#F4F5F7] dark:bg-[#0E1015] border border-slate-200 dark:border-slate-800 hover:border-[#800000] dark:hover:border-[#D4A017] hover:bg-[#800000]/[0.03] dark:hover:bg-[#D4A017]/[0.05] flex items-center justify-between gap-4 transition-all active:scale-[0.99] cursor-pointer group"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="w-12 h-12 rounded-2xl bg-[#800000] text-white flex items-center justify-center shrink-0 shadow-sm">
                        <GraduationCap className="w-6 h-6" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-base font-display font-bold text-[#14171F] dark:text-white">
                          Student
                        </p>
                        <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5 leading-snug">
                          Schedules, grades, Digital COR &amp; faculty evaluation
                        </p>
                      </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-slate-400 group-hover:text-[#800000] dark:group-hover:text-[#F4D06F] shrink-0 transition-colors" />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleSelectRole('teacher')}
                    className="w-full min-h-[88px] text-left p-4 rounded-2xl bg-[#F4F5F7] dark:bg-[#0E1015] border border-slate-200 dark:border-slate-800 hover:border-[#800000] dark:hover:border-[#D4A017] hover:bg-[#800000]/[0.03] dark:hover:bg-[#D4A017]/[0.05] flex items-center justify-between gap-4 transition-all active:scale-[0.99] cursor-pointer group"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="w-12 h-12 rounded-2xl bg-[#D4A017]/20 text-[#800000] dark:text-[#F4D06F] border border-[#D4A017]/40 flex items-center justify-center shrink-0">
                        <BookOpenCheck className="w-6 h-6" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-base font-display font-bold text-[#14171F] dark:text-white">
                          Teacher
                        </p>
                        <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5 leading-snug">
                          Assigned classes, course schedules &amp; grade encoding
                        </p>
                      </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-slate-400 group-hover:text-[#800000] dark:group-hover:text-[#F4D06F] shrink-0 transition-colors" />
                  </button>
                </div>
              </motion.div>
            ) : (
              /* Step 2: Role-Specific Sign In Form */
              <motion.div
                key={`login-${selectedRole}`}
                initial={{ opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 14 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-slate-100 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedRole(null);
                      setErrors({});
                    }}
                    className="min-h-[44px] -ml-2 px-2.5 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-[#800000] dark:hover:text-[#F4D06F] hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Change role</span>
                  </button>

                  <span className="px-2.5 py-1 rounded-md bg-[#800000]/10 dark:bg-[#D4A017]/15 text-[#800000] dark:text-[#F4D06F] text-[11px] font-bold tracking-wide">
                    {selectedRole === 'student' ? 'STUDENT PORTAL' : 'TEACHER PORTAL'}
                  </span>
                </div>

                <div className="flex items-start justify-between gap-4 mb-5">
                  <div>
                    <h2 className="text-xl font-display font-bold text-[#14171F] dark:text-white tracking-tight">
                      {selectedRole === 'student' ? 'Student Sign In' : 'Teacher Sign In'}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                      {selectedRole === 'student'
                        ? 'Sign in with your PUPQC Student Number and Birth Date.'
                        : 'Sign in with your PUPQC Faculty ID and PUP Webmail.'}
                    </p>
                  </div>
                  {selectedRole === 'student' ? (
                    <GraduationCap className="w-6 h-6 text-[#800000] dark:text-[#D4A017] shrink-0" />
                  ) : (
                    <BookOpenCheck className="w-6 h-6 text-[#800000] dark:text-[#D4A017] shrink-0" />
                  )}
                </div>

                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  {selectedRole === 'student' ? (
                    <>
                      <div>
                        <label
                          htmlFor="studentNumber"
                          className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                        >
                          Student Number
                        </label>
                        <input
                          id="studentNumber"
                          type="text"
                          value={studentNumber}
                          onChange={(e) => {
                            setStudentNumber(e.target.value);
                            if (errors.primaryId)
                              setErrors((prev) => ({ ...prev, primaryId: undefined }));
                          }}
                          placeholder="e.g. 2025-00418-CM-0"
                          className={`w-full h-12 px-4 rounded-xl bg-[#F4F5F7] dark:bg-[#0E1015] border text-sm font-mono text-[#14171F] dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#800000] dark:focus:ring-[#D4A017] transition-all ${
                            errors.primaryId
                              ? 'border-rose-500 dark:border-rose-500'
                              : 'border-slate-200 dark:border-slate-800'
                          }`}
                        />
                        {errors.primaryId && (
                          <p className="text-xs text-rose-600 dark:text-rose-400 mt-1.5 font-medium">
                            {errors.primaryId}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="birthDate"
                          className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                        >
                          Birth Date
                        </label>
                        <input
                          id="birthDate"
                          type="date"
                          value={birthDate}
                          onChange={(e) => {
                            setBirthDate(e.target.value);
                            if (errors.secondaryField)
                              setErrors((prev) => ({ ...prev, secondaryField: undefined }));
                          }}
                          className={`w-full h-12 px-4 rounded-xl bg-[#F4F5F7] dark:bg-[#0E1015] border text-sm text-[#14171F] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#800000] dark:focus:ring-[#D4A017] transition-all ${
                            errors.secondaryField
                              ? 'border-rose-500 dark:border-rose-500'
                              : 'border-slate-200 dark:border-slate-800'
                          }`}
                        />
                        {errors.secondaryField && (
                          <p className="text-xs text-rose-600 dark:text-rose-400 mt-1.5 font-medium">
                            {errors.secondaryField}
                          </p>
                        )}
                      </div>
                    </>
                  ) : (
                    <>
                      <div>
                        <label
                          htmlFor="facultyId"
                          className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                        >
                          Faculty ID / Employee Number
                        </label>
                        <input
                          id="facultyId"
                          type="text"
                          value={facultyId}
                          onChange={(e) => {
                            setFacultyId(e.target.value);
                            if (errors.primaryId)
                              setErrors((prev) => ({ ...prev, primaryId: undefined }));
                          }}
                          placeholder="e.g. FAC-QC-2021-014"
                          className={`w-full h-12 px-4 rounded-xl bg-[#F4F5F7] dark:bg-[#0E1015] border text-sm font-mono text-[#14171F] dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#800000] dark:focus:ring-[#D4A017] transition-all ${
                            errors.primaryId
                              ? 'border-rose-500 dark:border-rose-500'
                              : 'border-slate-200 dark:border-slate-800'
                          }`}
                        />
                        {errors.primaryId && (
                          <p className="text-xs text-rose-600 dark:text-rose-400 mt-1.5 font-medium">
                            {errors.primaryId}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="facultyEmail"
                          className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                        >
                          PUP Faculty Webmail
                        </label>
                        <input
                          id="facultyEmail"
                          type="email"
                          value={facultyEmail}
                          onChange={(e) => {
                            setFacultyEmail(e.target.value);
                            if (errors.secondaryField)
                              setErrors((prev) => ({ ...prev, secondaryField: undefined }));
                          }}
                          placeholder="e.g. faculty@pup.edu.ph"
                          className={`w-full h-12 px-4 rounded-xl bg-[#F4F5F7] dark:bg-[#0E1015] border text-sm text-[#14171F] dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#800000] dark:focus:ring-[#D4A017] transition-all ${
                            errors.secondaryField
                              ? 'border-rose-500 dark:border-rose-500'
                              : 'border-slate-200 dark:border-slate-800'
                          }`}
                        />
                        {errors.secondaryField && (
                          <p className="text-xs text-rose-600 dark:text-rose-400 mt-1.5 font-medium">
                            {errors.secondaryField}
                          </p>
                        )}
                      </div>
                    </>
                  )}

                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label
                        htmlFor="password"
                        className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                      >
                        Password
                      </label>
                      <button
                        type="button"
                        onClick={() => setForgotOpen(true)}
                        className="text-xs font-semibold text-[#800000] dark:text-[#D4A017] hover:underline cursor-pointer py-1"
                      >
                        Forgot Password?
                      </button>
                    </div>
                    <div className="relative">
                      <input
                        id="password"
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => {
                          setPassword(e.target.value);
                          if (errors.password)
                            setErrors((prev) => ({ ...prev, password: undefined }));
                        }}
                        placeholder="Enter your SIS password"
                        className={`w-full h-12 pl-4 pr-12 rounded-xl bg-[#F4F5F7] dark:bg-[#0E1015] border text-sm text-[#14171F] dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#800000] dark:focus:ring-[#D4A017] transition-all ${
                          errors.password
                            ? 'border-rose-500 dark:border-rose-500'
                            : 'border-slate-200 dark:border-slate-800'
                        }`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        className="absolute right-1 top-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] flex items-center justify-center text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white cursor-pointer"
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                    {errors.password && (
                      <p className="text-xs text-rose-600 dark:text-rose-400 mt-1.5 font-medium">
                        {errors.password}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full h-12 mt-2 rounded-xl bg-[#800000] hover:bg-[#5C0000] disabled:opacity-75 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-md shadow-[#800000]/20 active:scale-[0.99] transition-all cursor-pointer"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Verifying SIS Credentials...</span>
                      </>
                    ) : (
                      <span>
                        {selectedRole === 'student'
                          ? 'Sign In as Student'
                          : 'Sign In as Teacher'}
                      </span>
                    )}
                  </button>
                </form>

                <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2 text-xs">
                  <button
                    type="button"
                    onClick={handleFillDemo}
                    className="text-slate-600 dark:text-slate-300 hover:text-[#800000] dark:hover:text-[#D4A017] font-medium cursor-pointer py-1.5"
                  >
                    Use Demo Credentials
                  </button>
                  <button
                    type="button"
                    onClick={handleClearFields}
                    className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 font-medium cursor-pointer py-1.5"
                  >
                    Clear Fields
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <p className="text-center text-xs text-slate-500 dark:text-slate-400 mt-6">
          Polytechnic University of the Philippines · Quezon City Campus
        </p>
      </div>

      {/* Forgot Password Dialog */}
      <BottomSheetModal
        open={forgotOpen}
        onClose={() => {
          setForgotOpen(false);
          setRecoveryError('');
        }}
        title="Reset SIS Password"
        subtitle="PUP Quezon City Student Information System"
        maxWidthClass="md:max-w-md"
      >
        <form onSubmit={handleRecoverySubmit} className="space-y-4">
          <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#F4F5F7] dark:bg-[#0E1015] border border-slate-200/70 dark:border-slate-800">
            <KeyRound className="w-5 h-5 text-[#800000] dark:text-[#D4A017] shrink-0 mt-0.5" />
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              Enter your {selectedRole === 'teacher' ? 'Faculty ID' : 'Student Number'} or official
              PUP Webmail address. A verification link will be dispatched to recover your SIS
              access.
            </p>
          </div>

          <div>
            <label
              htmlFor="recoveryInput"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
            >
              {selectedRole === 'teacher'
                ? 'Faculty ID or PUP Webmail'
                : 'Student Number or PUP Webmail'}
            </label>
            <input
              id="recoveryInput"
              type="text"
              value={recoveryInput}
              onChange={(e) => {
                setRecoveryInput(e.target.value);
                if (recoveryError) setRecoveryError('');
              }}
              placeholder={
                selectedRole === 'teacher' ? TEACHER_DEMO_ID : STUDENT_PROFILE.studentNumber
              }
              className="w-full h-12 px-4 rounded-xl bg-[#F4F5F7] dark:bg-[#0E1015] border border-slate-200 dark:border-slate-800 text-sm font-mono text-[#14171F] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#800000] dark:focus:ring-[#D4A017]"
            />
            {recoveryError && (
              <p className="text-xs text-rose-600 dark:text-rose-400 mt-1.5 font-medium">
                {recoveryError}
              </p>
            )}
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setForgotOpen(false)}
              className="min-h-[44px] px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="min-h-[44px] px-5 py-2 rounded-xl bg-[#800000] hover:bg-[#5C0000] text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              Send Reset Link
            </button>
          </div>
        </form>
      </BottomSheetModal>
    </div>
  );
};
