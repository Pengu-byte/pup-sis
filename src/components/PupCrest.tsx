import React from 'react';

interface PupCrestProps {
  className?: string;
}

export const PupCrest: React.FC<PupCrestProps> = ({ className = 'w-9 h-9' }) => {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="24" cy="24" r="22" fill="#800000" stroke="#D4A017" strokeWidth="2.5" />
      <circle cx="24" cy="24" r="17.5" stroke="#D4A017" strokeWidth="1" strokeOpacity="0.55" />
      {/* Five-pointed academic star */}
      <path
        d="M24 9.5L26.8 17.5L35.2 17.7L28.5 22.8L30.9 30.8L24 26.1L17.1 30.8L19.5 22.8L12.8 17.7L21.2 17.5L24 9.5Z"
        fill="#D4A017"
      />
      {/* Stylized book / torch base */}
      <path
        d="M14 33.5C17.2 31.8 20.6 31.8 24 33.5C27.4 31.8 30.8 31.8 34 33.5V36.5C30.8 35 27.4 35 24 36.5C20.6 35 17.2 35 14 36.5V33.5Z"
        fill="#FFFFFF"
        fillOpacity="0.95"
      />
    </svg>
  );
};

interface StudentAvatarProps {
  initials: string;
  size?: 'sm' | 'md' | 'lg';
}

export const StudentAvatar: React.FC<StudentAvatarProps> = ({ initials, size = 'md' }) => {
  const sizeClasses = {
    sm: 'w-9 h-9 text-xs',
    md: 'w-12 h-12 text-base',
    lg: 'w-16 h-16 text-xl',
  }[size];

  return (
    <div
      className={`${sizeClasses} relative shrink-0 rounded-2xl bg-gradient-to-br from-[#800000] to-[#5C0000] text-white font-display font-bold flex items-center justify-center ring-2 ring-[#D4A017]/80 shadow-sm select-none`}
      aria-label={`Student avatar ${initials}`}
    >
      <span>{initials}</span>
    </div>
  );
};
