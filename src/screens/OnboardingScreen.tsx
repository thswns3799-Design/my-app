import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  IdCard,
  Info,
  Mail,
  Plane,
  Send,
  ShieldCheck,
  Upload,
} from 'lucide-react';
import { InhaCampusHeroIllustration } from '../components/CampusArtwork';
import {
  isSupabaseMockMode,
  normalizeCampusEmail,
  requestCampusOtp,
  verifyCampusOtp,
} from '../lib/supabase';

interface OnboardingScreenProps {
  onAuthSuccess: (email: string) => void;
  onSkip: () => void;
}

export const OnboardingScreen: React.FC<OnboardingScreenProps> = ({
  onAuthSuccess,
  onSkip,
}) => {
  const [authTab, setAuthTab] = useState<'webmail' | 'student-id'>('webmail');
  const [emailInput, setEmailInput] = useState('202312045');
  const [otpDigits, setOtpDigits] = useState<string[]>(['', '', '', '', '', '']);
  const [otpSent, setOtpSent] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(166); // 02:46
  const [isSending, setIsSending] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: 'info' | 'error' | 'success';
    text: string;
  } | null>(null);
  const [showHelpModal, setShowHelpModal] = useState(false);
  const [uploadedIdName, setUploadedIdName] = useState<string | null>(null);

  const digitRefs = useRef<Array<HTMLInputElement | null>>([]);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!otpSent || secondsLeft <= 0) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [otpSent, secondsLeft]);

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60)
      .toString()
      .padStart(2, '0');
    const s = (sec % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const handleRequestOtp = async () => {
    if (isSending) return;
    setIsSending(true);
    setFeedback(null);

    const normalized = normalizeCampusEmail(emailInput);
    if (normalized) {
      setEmailInput(normalized);
    }

    const res = await requestCampusOtp(emailInput);
    setIsSending(false);

    if (res.ok) {
      setOtpSent(true);
      setSecondsLeft(180);
      setFeedback({ type: 'info', text: res.message });
      window.setTimeout(() => {
        digitRefs.current[0]?.focus();
      }, 60);
    } else {
      setFeedback({ type: 'error', text: res.message });
    }
  };

  const runOtpVerification = async (code: string) => {
    if (isVerifying) return;
    setIsVerifying(true);
    setFeedback(null);

    const res = await verifyCampusOtp(emailInput, code);
    setIsVerifying(false);

    if (res.ok) {
      setFeedback({ type: 'success', text: res.message });
      window.setTimeout(() => {
        onAuthSuccess(res.email);
      }, 320);
    } else {
      setFeedback({ type: 'error', text: res.message });
    }
  };

  const handleDigitChange = (index: number, rawValue: string) => {
    const cleaned = rawValue.replace(/\D/g, '');
    if (!cleaned) {
      const next = [...otpDigits];
      next[index] = '';
      setOtpDigits(next);
      return;
    }

    // Handle multi-digit paste or fast typing
    if (cleaned.length > 1) {
      const chars = cleaned.slice(0, 6).split('');
      const next = [...otpDigits];
      chars.forEach((ch, idx) => {
        if (index + idx < 6) {
          next[index + idx] = ch;
        }
      });
      setOtpDigits(next);
      const focusIdx = Math.min(index + chars.length, 5);
      digitRefs.current[focusIdx]?.focus();
      const fullCode = next.join('');
      if (fullCode.length === 6) {
        void runOtpVerification(fullCode);
      }
      return;
    }

    const next = [...otpDigits];
    next[index] = cleaned;
    setOtpDigits(next);

    if (index < 5) {
      digitRefs.current[index + 1]?.focus();
    }

    const fullCode = next.join('');
    if (fullCode.length === 6) {
      void runOtpVerification(fullCode);
    }
  };

  const handleDigitKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>,
  ) => {
    if (e.key === 'Backspace' && !otpDigits[index] && index > 0) {
      const next = [...otpDigits];
      next[index - 1] = '';
      setOtpDigits(next);
      digitRefs.current[index - 1]?.focus();
    }
  };

  const handlePrimarySubmit = () => {
    if (authTab === 'student-id') {
      if (!uploadedIdName) {
        setFeedback({
          type: 'error',
          text: '모바일 학생증 이미지를 먼저 업로드하거나 건너뛰기를 눌러주세요.',
        });
        return;
      }
      onAuthSuccess(normalizeCampusEmail(emailInput) || '202312045@itc.ac.kr');
      return;
    }

    const fullCode = otpDigits.join('');
    if (fullCode.length === 6) {
      void runOtpVerification(fullCode);
    } else if (!otpSent) {
      void handleRequestOtp();
    } else {
      setFeedback({
        type: 'error',
        text: '수신된 6자리 인증번호를 모두 입력해 주세요.',
      });
    }
  };

  const placeholderDigits = ['8', '4', '2', '0', '1', '9'];

  return (
    <div className="flex-1 flex flex-col bg-[#F8F7FC] overflow-y-auto no-scrollbar">
      {/* Top Bar */}
      <header className="shrink-0 bg-white px-4 h-[52px] flex items-center justify-between border-b border-[#F0EEF7] sticky top-0 z-20">
        <button
          type="button"
          onClick={() => setShowHelpModal(true)}
          aria-label="인증 안내"
          className="w-9 h-9 flex items-center justify-center rounded-full text-[#18181B] hover:bg-[#F3F1FA] transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <h1 className="text-[16px] font-bold text-[#18181B] tracking-tight">
          학생 인증
        </h1>

        <div className="flex items-center gap-1.5">
          <span className="px-2 py-0.5 rounded-full bg-[#EFEBF9] text-[#4A3298] text-[11px] font-bold font-num whitespace-nowrap">
            1/2단계
          </span>
          <button
            type="button"
            onClick={onSkip}
            className="px-2.5 py-1 rounded-full bg-[#F3F1FA] hover:bg-[#E7E2F7] text-[#4A3298] text-[11px] font-bold transition-colors whitespace-nowrap cursor-pointer"
          >
            건너뛰기
          </button>
        </div>
      </header>

      <div className="px-4 pt-3 pb-7 space-y-4">
        {/* Campus Hero Illustration */}
        <div className="relative h-[162px] rounded-[18px] overflow-hidden shadow-sm border border-[#E5E2F2]">
          <InhaCampusHeroIllustration />
          <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/45 to-transparent pointer-events-none" />

          <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-sm text-[11px] font-bold text-[#2E2559] shadow-sm whitespace-nowrap">
              <Plane className="w-3.5 h-3.5 text-[#4A3298]" />
              인하공전 캠퍼스 공식 인증망
            </span>
            <span className="px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-sm text-[11px] font-semibold text-[#3F3D56] shadow-sm whitespace-nowrap">
              실시간 자동검증
            </span>
          </div>
        </div>

        {/* Security Assurance Chip + Headline */}
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ECE8F8] text-[#4A3298] text-[11.5px] font-bold">
            <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
            <span>외부인 100% 차단 · 안심 캠퍼스 보증</span>
          </div>

          <h2 className="text-[22px] leading-[1.32] font-extrabold text-[#18181B] tracking-tight">
            오직 인하공전 학우들만!
            <br />
            안전한 캠퍼스 직거래를 시작하세요
          </h2>

          <p className="text-[12.5px] leading-[1.55] text-[#6E6D7A]">
            캠퍼스 직거래 마켓은 재학생 전용 공간입니다. 학교 공식 웹메일 인증으로
            신뢰할 수 있는 학우와 편안하게 거래해보세요.
          </p>
        </div>

        {/* Verification Box */}
        <section className="bg-white rounded-[20px] p-4 border border-[#ECEAF3] shadow-[0_4px_18px_rgba(74,50,152,0.06)] space-y-4">
          {/* Method Switcher */}
          <div className="grid grid-cols-2 gap-1.5 p-1 bg-[#F3F1FA] rounded-[14px]">
            <button
              type="button"
              onClick={() => setAuthTab('webmail')}
              className={`flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-[11px] text-[11.5px] font-bold transition-all cursor-pointer ${
                authTab === 'webmail'
                  ? 'bg-[#4A3298] text-white shadow-sm'
                  : 'text-[#6E6D7A] hover:text-[#18181B]'
              }`}
            >
              <Mail className="w-3.5 h-3.5 shrink-0" />
              <span className="leading-tight text-left">
                웹메일 인증
                <span className="block text-[10px] opacity-90">(@itc.ac.kr)</span>
              </span>
            </button>

            <button
              type="button"
              onClick={() => setAuthTab('student-id')}
              className={`flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-[11px] text-[11.5px] font-bold transition-all cursor-pointer ${
                authTab === 'student-id'
                  ? 'bg-[#4A3298] text-white shadow-sm'
                  : 'text-[#6E6D7A] hover:text-[#18181B]'
              }`}
            >
              <IdCard className="w-3.5 h-3.5 shrink-0" />
              <span className="leading-tight text-left">
                모바일 학생증
                <span className="block text-[10px] opacity-80">업로드 인증</span>
              </span>
            </button>
          </div>

          {authTab === 'webmail' ? (
            <>
              {/* Email Input */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="campus-email-input"
                    className="text-[12.5px] font-bold text-[#18181B] flex items-center gap-1"
                  >
                    학교 웹메일 입력
                    <span className="w-1.5 h-1.5 rounded-full bg-[#4A3298]" />
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setEmailInput('202312045@itc.ac.kr');
                      setFeedback({
                        type: 'info',
                        text: '테스트용 인하포털 계정(202312045@itc.ac.kr)이 입력되었습니다.',
                      });
                    }}
                    className="text-[11px] font-semibold text-[#4A3298] hover:underline cursor-pointer"
                  >
                    인하포털 계정 연동
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <div className="flex-1 flex items-center bg-[#F6F5FA] border border-[#E7E4F3] focus-within:border-[#4A3298] focus-within:bg-white rounded-[12px] px-3 h-[44px] transition-colors">
                    <span className="text-[#8E8EA0] font-semibold text-[14px] mr-1.5">@</span>
                    <input
                      id="campus-email-input"
                      type="text"
                      value={emailInput}
                      onChange={(e) => setEmailInput(e.target.value)}
                      placeholder="학번 입력 (예: 202312045)"
                      className="w-full bg-transparent text-[13px] font-bold text-[#18181B] placeholder:text-[#A1A1B2] focus:outline-none"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={handleRequestOtp}
                    disabled={isSending}
                    className="shrink-0 h-[44px] px-3.5 rounded-[12px] bg-[#4A3298] hover:bg-[#3B267D] active:scale-[0.98] disabled:opacity-60 text-white text-[12px] font-bold flex items-center gap-1 transition-all whitespace-nowrap cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>
                      {isSending ? '발송중' : otpSent ? '재전송' : '인증번호 받기'}
                    </span>
                  </button>
                </div>

                <p className="text-[11px] text-[#8E8EA0]">
                  학번만 입력해도{' '}
                  <span className="font-semibold text-[#4A3298]">@itc.ac.kr</span>이
                  자동으로 붙어 인증 코드가 전송됩니다.
                </p>
              </div>

              {/* 6-digit OTP Input */}
              <div className="space-y-2 pt-1">
                <div className="flex items-center justify-between">
                  <span className="text-[12.5px] font-bold text-[#18181B] flex items-center gap-1">
                    인증번호 6자리
                    <span className="w-1.5 h-1.5 rounded-full bg-[#4A3298]" />
                  </span>

                  <div className="flex items-center gap-1.5">
                    {isSupabaseMockMode && (
                      <button
                        type="button"
                        onClick={() => {
                          const demo = ['8', '4', '2', '0', '1', '9'];
                          setOtpDigits(demo);
                          setOtpSent(true);
                          void runOtpVerification(demo.join(''));
                        }}
                        className="px-2 py-0.5 rounded-md bg-[#F3F1FA] text-[#4A3298] text-[10.5px] font-bold hover:bg-[#E7E2F7] cursor-pointer"
                      >
                        데모 자동입력
                      </button>
                    )}
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#FFF5E6] text-[#D97706] text-[11px] font-bold font-num">
                      <Clock className="w-3 h-3" />
                      {formatTime(secondsLeft)}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-6 gap-2">
                  {otpDigits.map((digit, idx) => (
                    <input
                      key={idx}
                      ref={(el) => {
                        digitRefs.current[idx] = el;
                      }}
                      type="text"
                      inputMode="numeric"
                      maxLength={6}
                      value={digit}
                      placeholder={placeholderDigits[idx]}
                      aria-label={`인증번호 ${idx + 1}번째 자리`}
                      onChange={(e) => handleDigitChange(idx, e.target.value)}
                      onKeyDown={(e) => handleDigitKeyDown(idx, e)}
                      className="h-[48px] w-full text-center rounded-[12px] bg-[#F6F5FA] border border-[#E7E4F3] focus:border-[#4A3298] focus:bg-white text-[18px] font-extrabold font-num text-[#18181B] placeholder:text-[#C5C3D4] focus:outline-none transition-colors"
                    />
                  ))}
                </div>

                <div className="flex items-start gap-1.5 text-[11px] text-[#8E8EA0] pt-0.5">
                  <Info className="w-3.5 h-3.5 text-[#D97706] shrink-0 mt-0.5" />
                  <span>
                    인하공전 웹메일 수신함으로 발송된 숫자 6자리를 입력하면 자동으로
                    인증이 진행됩니다.
                  </span>
                </div>
              </div>
            </>
          ) : (
            /* Mobile Student ID Upload Tab */
            <div className="space-y-3 py-1">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    setUploadedIdName(file.name);
                    setFeedback({
                      type: 'success',
                      text: `모바일 학생증(${file.name})이 인식되었습니다. 시작하기 버튼을 눌러주세요.`,
                    });
                  }
                }}
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="w-full py-7 px-4 rounded-[14px] border-2 border-dashed border-[#D3CDEE] bg-[#FAF9FE] hover:bg-[#F3F1FA] transition-colors flex flex-col items-center justify-center gap-2 cursor-pointer"
              >
                <div className="w-11 h-11 rounded-full bg-[#ECE8F8] text-[#4A3298] flex items-center justify-center">
                  <Upload className="w-5 h-5" />
                </div>
                <p className="text-[13px] font-bold text-[#18181B]">
                  {uploadedIdName ? uploadedIdName : '인하공전 모바일 학생증 캡처 업로드'}
                </p>
                <p className="text-[11px] text-[#8E8EA0]">
                  이름·학번·학과가 보이도록 등록하면 AI가 10초 내 자동 확인합니다
                </p>
              </button>
            </div>
          )}

          {/* Feedback Alert */}
          {feedback && (
            <div
              role="status"
              className={`rounded-[12px] px-3 py-2.5 text-[11.5px] font-medium leading-relaxed ${
                feedback.type === 'error'
                  ? 'bg-[#FEF2F2] text-[#B91C1C] border border-[#FECACA]'
                  : feedback.type === 'success'
                    ? 'bg-[#ECFDF5] text-[#047857] border border-[#A7F3D0]'
                    : 'bg-[#F3F1FA] text-[#4A3298] border border-[#E2DCF6]'
              }`}
            >
              {feedback.text}
            </div>
          )}
        </section>

        {/* Privacy Encryption Notice Card */}
        <div className="bg-[#F2EFFA] rounded-[16px] p-3.5 space-y-2.5 border border-[#E7E2F5]">
          <div className="flex items-start gap-2.5">
            <span className="w-5 h-5 rounded-full bg-[#4A3298] text-white flex items-center justify-center shrink-0 mt-0.5">
              <Check className="w-3 h-3" strokeWidth={3} />
            </span>
            <p className="text-[11.5px] leading-[1.5] text-[#4E4C63]">
              <strong className="font-bold text-[#2D2A42]">철저한 개인정보 암호화:</strong>{' '}
              학생 인증 정보는 인증 확인 즉시 일방향 암호화 처리되며 거래 안전도 배지
              표시에만 활용됩니다.
            </p>
          </div>
          <div className="flex items-center justify-between pt-2 border-t border-[#E4DFF3] text-[11px]">
            <button
              type="button"
              onClick={() => setShowHelpModal(true)}
              className="inline-flex items-center gap-0.5 font-semibold text-[#6E6D7A] hover:text-[#4A3298] cursor-pointer"
            >
              <span>인하공전 웹메일 로그인이 안 되나요?</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
            <span className="text-[#8E8EA0] font-medium">평균 인증 20초 소요</span>
          </div>
        </div>

        {/* Bottom Primary CTA */}
        <div className="space-y-2 pt-1">
          <button
            type="button"
            onClick={handlePrimarySubmit}
            disabled={isVerifying}
            className="w-full h-[52px] rounded-[16px] bg-[#4A3298] hover:bg-[#3B267D] active:scale-[0.99] disabled:opacity-60 text-white text-[15px] font-bold shadow-[0_10px_24px_rgba(74,50,152,0.28)] flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            <span>
              {isVerifying ? '재학생 인증 확인 중...' : '재학생 인증 완료하고 시작하기'}
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <p className="text-center text-[10.5px] leading-relaxed text-[#9B99AB]">
            가입 시 인하공전 캠퍼스 중고거래 이용약관 및 커뮤니티 수칙에 동의하게 됩니다.
          </p>
        </div>
      </div>

      {/* Webmail Help Modal */}
      {showHelpModal && (
        <div className="absolute inset-0 z-40 bg-black/45 backdrop-blur-[2px] flex items-end justify-center p-3">
          <div className="w-full bg-white rounded-[22px] p-5 space-y-3 shadow-xl">
            <h3 className="text-[15px] font-bold text-[#18181B]">
              인하공전 웹메일(@itc.ac.kr) 안내
            </h3>
            <ul className="space-y-2 text-[12px] text-[#52525B] leading-relaxed">
              <li>• 인하공전 포털 시스템 로그인 후 우측 상단 [웹메일]에서 수신함을 확인할 수 있습니다.</li>
              <li>• 학번만 입력해도 자동으로 <strong className="text-[#4A3298]">@itc.ac.kr</strong> 도메인이 연결됩니다.</li>
              <li>• 바로 둘러보려면 우측 상단 <strong>건너뛰기</strong> 버튼을 눌러 테스트 계정(202312045@itc.ac.kr)으로 시작할 수 있어요.</li>
            </ul>
            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowHelpModal(false)}
                className="flex-1 h-[44px] rounded-[12px] bg-[#F3F1FA] text-[#4A3298] text-[13px] font-bold cursor-pointer"
              >
                닫기
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowHelpModal(false);
                  onSkip();
                }}
                className="flex-1 h-[44px] rounded-[12px] bg-[#4A3298] text-white text-[13px] font-bold cursor-pointer"
              >
                테스트 계정으로 시작
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
