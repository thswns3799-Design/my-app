import React from 'react';

interface PhoneFrameProps {
  children: React.ReactNode;
  statusBarTone?: 'light' | 'purple';
}

export const PhoneFrame: React.FC<PhoneFrameProps> = ({
  children,
  statusBarTone = 'light',
}) => {
  const isLight = statusBarTone === 'light';

  return (
    <div className="min-h-screen w-full bg-[#ECEAF5] flex items-center justify-center sm:py-6 sm:px-4">
      {/* Centered 390px Mobile Smartphone Frame */}
      <div
        className="relative w-full max-w-[390px] h-[100dvh] sm:h-[844px] sm:rounded-[44px] bg-[#F8F7FC] sm:border-[8px] sm:border-[#1E1B2E] shadow-[0_24px_64px_-16px_rgba(30,27,46,0.28)] overflow-hidden flex flex-col"
        role="region"
        aria-label="인하공전 마켓 모바일 앱 화면"
      >
        {/* iOS Status Bar + Dynamic Island */}
        <div
          className={`shrink-0 h-[44px] px-6 flex items-center justify-between select-none z-30 ${
            isLight ? 'bg-white text-[#18181B]' : 'bg-[#4A3298] text-white'
          }`}
        >
          <span className="font-num text-[13px] font-bold tracking-tight">9:41</span>

          {/* Dynamic Island */}
          <div className="hidden sm:block w-[96px] h-[24px] rounded-full bg-[#111018] shadow-inner" />

          {/* Signal / Wifi / Battery */}
          <div className="flex items-center gap-1.5">
            <svg width="16" height="11" viewBox="0 0 16 11" fill="currentColor" aria-hidden="true">
              <rect x="0" y="7" width="2.5" height="4" rx="0.8" />
              <rect x="4" y="5" width="2.5" height="6" rx="0.8" />
              <rect x="8" y="2.5" width="2.5" height="8.5" rx="0.8" />
              <rect x="12" y="0" width="2.5" height="11" rx="0.8" />
            </svg>
            <svg width="14" height="11" viewBox="0 0 14 11" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <path d="M1.5 3.5 C 4.5 0.8, 9.5 0.8, 12.5 3.5" strokeLinecap="round" />
              <path d="M3.8 6 C 5.6 4.4, 8.4 4.4, 10.2 6" strokeLinecap="round" />
              <circle cx="7" cy="9" r="1.1" fill="currentColor" stroke="none" />
            </svg>
            <div className="flex items-center">
              <div className="w-[21px] h-[11px] rounded-[3px] border border-current p-[1.5px] flex items-center">
                <div className="w-full h-full rounded-[1px] bg-current" />
              </div>
              <div className="w-[1.5px] h-[4px] bg-current rounded-r-sm ml-[1px]" />
            </div>
          </div>
        </div>

        {/* Main Screen Viewport */}
        <div className="flex-1 min-h-0 flex flex-col relative overflow-hidden">
          {children}
        </div>
      </div>
    </div>
  );
};
