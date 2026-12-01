import React, { useState } from 'react';
import {
  Award,
  Bell,
  Calendar,
  ChevronRight,
  Heart,
  LogOut,
  MapPin,
  PiggyBank,
  ShieldCheck,
  Sparkles,
  Star,
  Wallet,
} from 'lucide-react';
import { ProductIllustration } from '../components/CampusArtwork';
import { CAMPUS_SAFE_ZONES } from '../data/mockData';
import type { ProductItem, StudentUser } from '../types/market';

interface ProfileScreenProps {
  user: StudentUser;
  items: ProductItem[];
  wishedIds: string[];
  onSelectItem: (item: ProductItem) => void;
  onChargeInhaMoney: (amount: number) => void;
  onChangePreferredZone: (zoneId: string) => void;
  onLogout: () => void;
  onShowToast: (msg: string) => void;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({
  user,
  items,
  wishedIds,
  onSelectItem,
  onChargeInhaMoney,
  onChangePreferredZone,
  onLogout,
  onShowToast,
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'selling' | 'wishes' | 'timetable'>(
    'selling',
  );
  const [showZonePicker, setShowZonePicker] = useState(false);

  const mySellingItems = items.filter((it) => it.isMine);
  const wishedItems = items.filter((it) => wishedIds.includes(it.id));
  const preferredZone =
    CAMPUS_SAFE_ZONES.find((z) => z.id === user.preferredZoneId) ??
    CAMPUS_SAFE_ZONES[0];

  const mannerPct = Math.min(100, Math.round((user.mannerScore / 4.5) * 100));

  return (
    <div className="flex-1 flex flex-col bg-[#F8F7FC] relative min-h-0">
      {/* Header */}
      <header className="shrink-0 bg-white px-4 h-[52px] flex items-center justify-between border-b border-[#F0EEF7] z-20">
        <h1 className="text-[16px] font-bold text-[#18181B]">학생 프로필</h1>
        <button
          type="button"
          onClick={onLogout}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-[#F3F1FA] hover:bg-[#E7E2F7] text-[#4A3298] text-[11.5px] font-bold cursor-pointer"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>로그아웃</span>
        </button>
      </header>

      <div className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-3.5 pb-8">
        {/* Verified Student Identity Card */}
        <section className="bg-white rounded-[20px] p-4 border border-[#ECEAF3] shadow-xs space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="relative w-14 h-14 rounded-full bg-gradient-to-br from-[#4A3298] to-[#7C5CE6] text-white font-extrabold text-[17px] flex items-center justify-center shrink-0 shadow-sm">
                {user.name.slice(0, 2)}
                <span className="absolute -bottom-0.5 -right-0.5 w-5 h-5 rounded-full bg-[#10B981] border-2 border-white flex items-center justify-center">
                  <ShieldCheck className="w-3 h-3 text-white" />
                </span>
              </div>

              <div className="min-w-0">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <h2 className="text-[16.5px] font-extrabold text-[#18181B]">
                    {user.name}
                  </h2>
                  <span className="px-2 py-0.5 rounded-full bg-[#EFEBF9] text-[#4A3298] text-[10.5px] font-bold">
                    {user.department} {user.yearLabel}
                  </span>
                </div>
                <p className="text-[11.5px] text-[#6E6D7A] font-num mt-0.5 truncate">
                  {user.email} · 웹메일 재학생 인증
                </p>
              </div>
            </div>
          </div>

          {/* Manner GPA Gauge */}
          <div className="rounded-[15px] bg-[#FFFBEB] border border-[#FDE68A] p-3.5 space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <Star className="w-4 h-4 fill-[#F59E0B] text-[#F59E0B]" />
                <span className="text-[12.5px] font-extrabold text-[#92400E]">
                  캠퍼스 매너학점 {user.mannerGrade}
                </span>
              </div>
              <span className="text-[14px] font-extrabold text-[#18181B] font-num">
                {user.mannerScore.toFixed(2)}{' '}
                <span className="text-[11px] font-medium text-[#8E8EA0]">/ 4.5</span>
              </span>
            </div>

            <div className="h-2 rounded-full bg-[#FDE68A]/70 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#F59E0B] to-[#D97706]"
                style={{ width: `${mannerPct}%` }}
              />
            </div>

            <div className="flex items-center justify-between text-[10.5px] text-[#92400E] font-medium">
              <span>약속 시간 준수 100%</span>
              <span>교내 안전거래 {user.completedTrades}회 완료</span>
            </div>
          </div>
        </section>

        {/* Savings & InhaMoney Cards */}
        <div className="grid grid-cols-2 gap-2.5">
          <div className="rounded-[18px] p-3.5 bg-gradient-to-br from-[#4A3298] to-[#6B4FD1] text-white shadow-sm space-y-1">
            <div className="flex items-center gap-1 text-[11px] text-[#E9D5FF] font-bold">
              <PiggyBank className="w-3.5 h-3.5 text-[#FBBF24]" />
              <span>이번 학기 절약액</span>
            </div>
            <p className="text-[18px] font-extrabold font-num">
              {user.savedMoney.toLocaleString('ko-KR')}원
            </p>
            <p className="text-[10px] text-white/80">새 책 정가 대비 절감</p>
          </div>

          <div className="rounded-[18px] p-3.5 bg-white border border-[#ECEAF3] shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-1 text-[11px] text-[#6E6D7A] font-bold">
                <Wallet className="w-3.5 h-3.5 text-[#4A3298]" />
                <span>인하머니 잔액</span>
              </div>
              <p className="text-[18px] font-extrabold text-[#18181B] font-num mt-1">
                {user.inhaMoneyBalance.toLocaleString('ko-KR')}원
              </p>
            </div>
            <button
              type="button"
              onClick={() => onChargeInhaMoney(10000)}
              className="mt-1.5 self-start px-2.5 py-1 rounded-full bg-[#EFEBF9] hover:bg-[#E2DCF6] text-[#4A3298] text-[10.5px] font-bold cursor-pointer"
            >
              + 1만원 충전
            </button>
          </div>
        </div>

        {/* Sub-Tabs: Selling / Wishes / Timetable */}
        <section className="bg-white rounded-[20px] p-3.5 border border-[#ECEAF3] space-y-3">
          <div className="grid grid-cols-3 gap-1 p-1 bg-[#F3F1FA] rounded-[12px]">
            {[
              { id: 'selling', label: `내 판매글 (${mySellingItems.length})` },
              { id: 'wishes', label: `찜한 물품 (${wishedItems.length})` },
              { id: 'timetable', label: '공강 시간표' },
            ].map((tab) => {
              const active = activeSubTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() =>
                    setActiveSubTab(tab.id as 'selling' | 'wishes' | 'timetable')
                  }
                  className={`py-2 rounded-[9px] text-[11.5px] font-bold transition-colors cursor-pointer ${
                    active
                      ? 'bg-white text-[#4A3298] shadow-xs'
                      : 'text-[#6E6D7A] hover:text-[#18181B]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {activeSubTab === 'selling' && (
            <div className="space-y-2">
              {mySellingItems.length === 0 ? (
                <div className="py-6 text-center space-y-1">
                  <Sparkles className="w-5 h-5 text-[#4A3298] mx-auto" />
                  <p className="text-[12.5px] font-bold text-[#18181B]">
                    아직 등록한 판매 물품이 없어요
                  </p>
                  <p className="text-[11px] text-[#8E8EA0]">
                    하단 [+] 물품등록 버튼으로 전공책이나 실습도구를 올려보세요!
                  </p>
                </div>
              ) : (
                mySellingItems.map((it) => (
                  <button
                    key={it.id}
                    type="button"
                    onClick={() => onSelectItem(it)}
                    className="w-full p-2.5 rounded-[14px] border border-[#ECEAF3] hover:border-[#4A3298] flex items-center gap-3 text-left cursor-pointer"
                  >
                    <div className="w-12 h-12 rounded-[10px] overflow-hidden bg-[#EFEBF9] shrink-0">
                      <ProductIllustration
                        variant={it.artwork}
                        title={it.title}
                        customImageUrl={it.customImageUrl}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[13px] font-bold text-[#18181B] truncate">
                        {it.title}
                      </p>
                      <p className="text-[12px] font-extrabold text-[#4A3298] font-num mt-0.5">
                        {it.price.toLocaleString('ko-KR')}원
                      </p>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-[#ECFDF5] text-[#059669] text-[10px] font-bold">
                      {it.status}
                    </span>
                  </button>
                ))
              )}
            </div>
          )}

          {activeSubTab === 'wishes' && (
            <div className="space-y-2">
              {wishedItems.length === 0 ? (
                <div className="py-6 text-center space-y-1">
                  <Heart className="w-5 h-5 text-[#DC2626] mx-auto" />
                  <p className="text-[12.5px] font-bold text-[#18181B]">
                    찜한 캠퍼스 상품이 없어요
                  </p>
                  <p className="text-[11px] text-[#8E8EA0]">
                    홈 피드에서 마음에 드는 물품의 하트를 눌러보세요.
                  </p>
                </div>
              ) : (
                wishedItems.map((it) => (
                  <button
                    key={it.id}
                    type="button"
                    onClick={() => onSelectItem(it)}
                    className="w-full p-2.5 rounded-[14px] border border-[#ECEAF3] hover:border-[#4A3298] flex items-center gap-3 text-left cursor-pointer"
                  >
                    <div className="w-12 h-12 rounded-[10px] overflow-hidden bg-[#EFEBF9] shrink-0">
                      <ProductIllustration
                        variant={it.artwork}
                        title={it.title}
                        customImageUrl={it.customImageUrl}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[13px] font-bold text-[#18181B] truncate">
                        {it.title}
                      </p>
                      <p className="text-[11px] text-[#8E8EA0] mt-0.5">
                        {it.location} · {it.seller.name}
                      </p>
                    </div>
                    <span className="text-[13px] font-extrabold text-[#18181B] font-num">
                      {it.price.toLocaleString('ko-KR')}원
                    </span>
                  </button>
                ))
              )}
            </div>
          )}

          {activeSubTab === 'timetable' && (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-[11px] text-[#6E6D7A]">
                <span className="inline-flex items-center gap-1 font-semibold">
                  <Calendar className="w-3.5 h-3.5 text-[#4A3298]" />
                  채팅 시 판매자와 겹치는 공강이 자동 매칭됩니다
                </span>
              </div>
              <div className="grid grid-cols-5 gap-1.5">
                {user.freePeriods.map((fp) => (
                  <div
                    key={fp.day}
                    className="rounded-[12px] bg-[#F8F7FC] border border-[#ECEAF3] p-2 text-center space-y-1.5"
                  >
                    <span className="block text-[11.5px] font-extrabold text-[#4A3298]">
                      {fp.day}
                    </span>
                    {fp.slots.map((slot) => (
                      <span
                        key={slot}
                        className="block px-1 py-1 rounded-md bg-[#EFEBF9] text-[#3B267D] text-[9px] font-bold font-num leading-tight"
                      >
                        {slot}
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* Campus Safety & Preferences Menu */}
        <section className="bg-white rounded-[18px] border border-[#ECEAF3] divide-y divide-[#F0EEF7] overflow-hidden">
          <button
            type="button"
            onClick={() => setShowZonePicker(true)}
            className="w-full px-4 py-3.5 flex items-center justify-between hover:bg-[#FAF9FD] text-left cursor-pointer"
          >
            <div className="flex items-center gap-2.5">
              <MapPin className="w-4.5 h-4.5 text-[#4A3298]" />
              <div>
                <p className="text-[13px] font-bold text-[#18181B]">
                  선호 교내 안심거래 구역
                </p>
                <p className="text-[11px] text-[#8E8EA0]">{preferredZone.name}</p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-[#A1A1B2]" />
          </button>

          <button
            type="button"
            onClick={() => onShowToast('공강 직거래 알림 및 키워드 알림이 활성화되어 있습니다.')}
            className="w-full px-4 py-3.5 flex items-center justify-between hover:bg-[#FAF9FD] text-left cursor-pointer"
          >
            <div className="flex items-center gap-2.5">
              <Bell className="w-4.5 h-4.5 text-[#4A3298]" />
              <div>
                <p className="text-[13px] font-bold text-[#18181B]">
                  전공책 · 키워드 알림 설정
                </p>
                <p className="text-[11px] text-[#8E8EA0]">공업수학, 정역학, 과잠</p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-[#A1A1B2]" />
          </button>

          <button
            type="button"
            onClick={() =>
              onShowToast(`${user.department} (${user.email}) 재학생 인증이 유효합니다.`)
            }
            className="w-full px-4 py-3.5 flex items-center justify-between hover:bg-[#FAF9FD] text-left cursor-pointer"
          >
            <div className="flex items-center gap-2.5">
              <Award className="w-4.5 h-4.5 text-[#4A3298]" />
              <div>
                <p className="text-[13px] font-bold text-[#18181B]">
                  재학생 인증 상태 관리
                </p>
                <p className="text-[11px] text-[#059669] font-semibold">
                  인증 완료 · 2026학년도 2학기
                </p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-[#A1A1B2]" />
          </button>
        </section>
      </div>

      {/* Preferred Safe Zone Picker */}
      {showZonePicker && (
        <div
          className="absolute inset-0 z-40 bg-black/45 backdrop-blur-[1px] flex items-end justify-center"
          onClick={() => setShowZonePicker(false)}
        >
          <div
            className="w-full bg-white rounded-t-[24px] p-5 space-y-3 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-[15px] font-bold text-[#18181B]">
              선호 교내 안심거래 구역 변경
            </h3>
            <div className="space-y-2">
              {CAMPUS_SAFE_ZONES.map((z) => (
                <button
                  key={z.id}
                  type="button"
                  onClick={() => {
                    onChangePreferredZone(z.id);
                    setShowZonePicker(false);
                  }}
                  className={`w-full p-3 rounded-[12px] border text-left cursor-pointer ${
                    user.preferredZoneId === z.id
                      ? 'border-[#4A3298] bg-[#EFEBF9] text-[#4A3298]'
                      : 'border-[#ECEAF3] text-[#3F3D56]'
                  }`}
                >
                  <p className="text-[12.5px] font-bold">{z.name}</p>
                  <p className="text-[10.5px] text-[#8E8EA0] mt-0.5">{z.description}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
