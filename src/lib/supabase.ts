import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const SUPABASE_URL: string = 'YOUR_SUPABASE_URL';
const SUPABASE_ANON_KEY: string = 'YOUR_SUPABASE_ANON_KEY';

const isConfigured =
  SUPABASE_URL !== 'YOUR_SUPABASE_URL' &&
  SUPABASE_ANON_KEY !== 'YOUR_SUPABASE_ANON_KEY' &&
  /^https?:\/\//i.test(SUPABASE_URL) &&
  SUPABASE_ANON_KEY.trim().length > 10;

export const isSupabaseMockMode = !isConfigured;

let supabaseClient: SupabaseClient | null = null;

if (isConfigured) {
  try {
    supabaseClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
      },
    });
  } catch {
    supabaseClient = null;
  }
}

export const supabase = supabaseClient;

/**
 * 학번 또는 포털 아이디 입력 시 '@itc.ac.kr'을 중복 없이 자동으로 붙입니다.
 */
export function normalizeCampusEmail(input: string): string {
  const trimmed = input.trim().toLowerCase();
  if (!trimmed) return '';
  if (trimmed.endsWith('@itc.ac.kr')) {
    return trimmed;
  }
  const localPart = trimmed.split('@')[0]?.replace(/\s+/g, '') ?? '';
  return localPart ? `${localPart}@itc.ac.kr` : '';
}

function mapSupabaseErrorToKorean(message?: string, status?: number): string {
  const lower = (message ?? '').toLowerCase();
  if (
    status === 429 ||
    lower.includes('rate limit') ||
    lower.includes('too many requests') ||
    lower.includes('over_email_send_rate_limit')
  ) {
    return '인증번호 발송 요청 한도를 초과했습니다. 약 60초 후 다시 시도해 주세요.';
  }
  if (
    lower.includes('failed to fetch') ||
    lower.includes('network') ||
    lower.includes('fetch')
  ) {
    return '네트워크 연결이 불안정합니다. 와이파이 또는 데이터 상태를 확인해 주세요.';
  }
  if (
    lower.includes('invalid') ||
    lower.includes('expired') ||
    lower.includes('token')
  ) {
    return '인증번호가 올바르지 않거나 만료되었습니다. 다시 확인해 주세요.';
  }
  return '인증 처리 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.';
}

export interface AuthActionResult {
  ok: boolean;
  email: string;
  isMock: boolean;
  message: string;
}

export async function requestCampusOtp(rawInput: string): Promise<AuthActionResult> {
  const email = normalizeCampusEmail(rawInput);
  if (!email) {
    return {
      ok: false,
      email: '',
      isMock: isSupabaseMockMode,
      message: '학번 또는 인하공전 웹메일(@itc.ac.kr)을 입력해 주세요.',
    };
  }

  if (!supabase) {
    return {
      ok: true,
      email,
      isMock: true,
      message: `${email}로 6자리 인증번호가 발송되었습니다. (데모 모드: 842019 입력 또는 바로 인증)`,
    };
  }

  try {
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        shouldCreateUser: true,
      },
    });

    if (error) {
      return {
        ok: false,
        email,
        isMock: false,
        message: mapSupabaseErrorToKorean(error.message, error.status),
      };
    }

    return {
      ok: true,
      email,
      isMock: false,
      message: `${email} 수신함으로 6자리 인증번호를 발송했습니다.`,
    };
  } catch (err) {
    const msg = err instanceof Error ? err.message : undefined;
    return {
      ok: false,
      email,
      isMock: false,
      message: mapSupabaseErrorToKorean(msg),
    };
  }
}

export async function verifyCampusOtp(
  rawInput: string,
  token: string,
): Promise<AuthActionResult> {
  const email = normalizeCampusEmail(rawInput);
  const cleanToken = token.replace(/\D/g, '').slice(0, 6);

  if (!email) {
    return {
      ok: false,
      email: '',
      isMock: isSupabaseMockMode,
      message: '학교 웹메일(@itc.ac.kr)을 먼저 입력해 주세요.',
    };
  }

  if (cleanToken.length !== 6) {
    return {
      ok: false,
      email,
      isMock: isSupabaseMockMode,
      message: '6자리 숫자 인증번호를 모두 입력해 주세요.',
    };
  }

  if (!supabase) {
    return {
      ok: true,
      email,
      isMock: true,
      message: '인하공업전문대학 재학생 인증이 완료되었습니다!',
    };
  }

  try {
    const { error } = await supabase.auth.verifyOtp({
      email,
      token: cleanToken,
      type: 'email',
    });

    if (error) {
      return {
        ok: false,
        email,
        isMock: false,
        message: mapSupabaseErrorToKorean(error.message, error.status),
      };
    }

    return {
      ok: true,
      email,
      isMock: false,
      message: '웹메일 재학생 인증이 완료되었습니다!',
    };
  } catch (err) {
    const msg = err instanceof Error ? err.message : undefined;
    return {
      ok: false,
      email,
      isMock: false,
      message: mapSupabaseErrorToKorean(msg),
    };
  }
}
