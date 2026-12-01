import React, { useState } from 'react';
import {
  Building2,
  Calendar,
  ChevronLeft,
  Clock,
  Crosshair,
  Flame,
  Heart,
  MapPin,
  Rocket,
  Share2,
  Shield,
  ShieldCheck,
  Star,
  User,
  Users,
  Video,
} from 'lucide-react';
import { InhaCampusMapSvg, ProductIllustration } from '../components/CampusArtwork';
import { CAMPUS_SAFE_ZONES } from '../data/mockData';
import type { ProductItem } from '../types/market';

interface ItemDetailScreenProps {
  item: ProductItem;
  isWished: boolean;
  onToggleWish: (itemId: string) => void;
  onBack: () => void;
  onOpenProfile: () => void;
  onReserveTrade: (item: ProductItem, safeZoneId: string, timeNote: string) => void;
  onShowToast: (msg: string) => void;
}

export const ItemDetailScreen: React.FC<ItemDetailScreenProps> = ({
  item,
  isWished,
  onToggleWish,
  onBack,
  onOpenProfile,
  onReserveTrade,
  onShowToast,
}) => {
  const [selectedZoneId, setSelectedZoneId] = useState<string>(item.safeZoneId || 'zone-7');
  const [photoIndex, setPhotoIndex] = useState(1);
  const [selectedTimeNote, setSelectedTimeNote] = useState('내일 수요일 11:00 ~ 13:00 (2시간 겹침)');
  const [showTimeSheet, setShowTimeSheet] = useState(false);

  const discountPct =
    item.originalPrice && item.originalPrice > item.price
      ? Math.round(((item.originalPrice - item.price) / item.originalPrice) * 100)
      : null;

  const displayWishes = item.wishes + (isWished ? 1 : 0);

  const zoneIcon = (zoneId: string, active: boolean) => {
    const colorClass = active ? 'text-white' : 'text-[#6E6D7A]';
    switch (zoneId) {
      case 'zone-7':
        return <MapPin className={`w-4 h-4 ${colorClass}`} />;
      case 'zone-research':
        return <Building2 className={`w-4 h-4 ${colorClass}`} />;
      case 'zone-student':
        return <Users className={`w-4 h-4 ${colorClass}`} />;
      default:
        return <Shield className={`w-4 h-4 ${colorClass}`} />;
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-[#F8F7FC] relative min-h-0">
      {/* Top Bar */}
      <header className="shrink-0 bg-white px-4 h-[52px] flex items-center justify-between border-b border-[#F0EEF7] z-20">
        <button
          type="button"
          onClick={onBack}
          aria-label="뒤로 가기"
          className="w-9 h-9 rounded-full flex items-center justify-center text-[#18181B] hover:bg-[#F3F1FA] cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <h1 className="text-[15px] font-bold text-[#18181B]">상품 상세</h1>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => onShowToast('인하공전 마켓 상품 링크가 복사되었습니다.')}
            aria-label="상품 공유하기"
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#3F3D56] hover:bg-[#F3F1FA] cursor-pointer"
          >
            <Share2 className="w-4.5 h-4.5" />
          </button>
          <button
            type="button"
            onClick={onOpenProfile}
            aria-label="내 프로필"
            className="w-8 h-8 rounded-full bg-[#4A3298] text-white flex items-center justify-center cursor-pointer"
          >
            <User className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 space-y-3">
        {/* Product Image Carousel */}
        <div
          onClick={() => setPhotoIndex((prev) => (prev % 4) + 1)}
          className="relative h-[238px] bg-[#E8E2F4] overflow-hidden cursor-pointer select-none"
        >
          <ProductIllustration
            variant={item.artwork}
            title={item.title}
            customImageUrl={item.customImageUrl}
          />

          {/* Status Pill */}
          <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/62 backdrop-blur-xs text-white text-[11px] font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FACC15]" />
            {item.status}
          </span>

          {/* Top-right Heart */}
          <button
            type="button"
            aria-label="관심 상품 찜하기"
            onClick={(e) => {
              e.stopPropagation();
              onToggleWish(item.id);
            }}
            className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/95 shadow-md flex items-center justify-center hover:scale-105 active:scale-95 transition-transform cursor-pointer"
          >
            <Heart
              className={`w-4.5 h-4.5 ${
                isWished ? 'fill-[#DC2626] text-[#DC2626]' : 'text-[#DC2626]'
              }`}
            />
          </button>

          {/* Image Counter */}
          <span className="absolute bottom-3 right-3 px-2.5 py-0.5 rounded-full bg-black/58 text-white text-[11px] font-bold font-num">
            {photoIndex} / 4
          </span>
        </div>

        <div className="px-4 space-y-3">
          {/* Seller Trust Card */}
          <section className="bg-white rounded-[18px] p-3.5 border border-[#ECEAF3] shadow-xs flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="relative w-11 h-11 rounded-full bg-gradient-to-br from-[#4A3298] to-[#7C5CE6] text-white font-bold text-[12px] flex items-center justify-center shrink-0">
                {item.seller.avatarBadge}
                <span className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#4A3298] border-2 border-white flex items-center justify-center">
                  <ShieldCheck className="w-2.5 h-2.5 text-white" />
                </span>
              </div>

              <div className="min-w-0">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="text-[14px] font-extrabold text-[#18181B]">
                    {item.seller.name}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-[#EFEBF9] text-[#4A3298] text-[10px] font-bold whitespace-nowrap">
                    {item.seller.department} {item.seller.studentYear} 인증
                  </span>
                </div>
                <p className="text-[10.5px] text-[#8E8EA0] mt-1 truncate">
                  거래 {item.seller.tradeCount}회 · 응답률 {item.seller.responseRate}% ·{' '}
                  {item.seller.responseTime}
                </p>
              </div>
            </div>

            <div className="shrink-0 bg-[#FFF8E6] border border-[#FDE68A] rounded-[12px] px-2.5 py-1.5 text-center">
              <div className="flex items-center justify-center gap-0.5 text-[#18181B] font-extrabold text-[12.5px] font-num">
                <Star className="w-3.5 h-3.5 fill-[#F59E0B] text-[#F59E0B]" />
                <span>{item.seller.mannerScore.toFixed(1)}</span>
                <span className="text-[10px] font-medium text-[#8E8EA0]">/4.5</span>
              </div>
              <p className="text-[9.5px] font-bold text-[#B45309] mt-0.5 whitespace-nowrap">
                {item.seller.mannerGrade}
              </p>
            </div>
          </section>

          {/* Price, Title & Behavioral Scarcity Card */}
          <section className="bg-white rounded-[18px] p-4 border border-[#ECEAF3] shadow-xs space-y-3">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[22px] font-extrabold text-[#18181B] font-num tracking-tight">
                {item.price.toLocaleString('ko-KR')}원
              </span>
              {item.originalPrice && (
                <span className="text-[12.5px] text-[#9A98AC] line-through font-num">
                  정가 {item.originalPrice.toLocaleString('ko-KR')}원
                </span>
              )}
              {discountPct && (
                <span className="px-2 py-0.5 rounded-md bg-[#FEE2E2] text-[#DC2626] text-[11px] font-extrabold font-num">
                  {discountPct}% 할인
                </span>
              )}
            </div>

            <div>
              <h2 className="text-[16px] font-bold text-[#18181B] leading-snug">
                {item.title}
              </h2>
              <p className="text-[11px] text-[#8E8EA0] mt-1 font-num">
                {item.category} · {item.timeAgo} 등록 · 조회 {item.views} · 찜{' '}
                {displayWishes}
              </p>
            </div>

            {/* Behavioral Psychology Social Proof Banner */}
            <div className="rounded-[12px] bg-[#FDF6E7] border border-[#F8E7B9] px-3 py-2.5 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[#FDE68A] text-[#B45309] flex items-center justify-center shrink-0">
                <Flame className="w-3.5 h-3.5 fill-current" />
              </span>
              <p className="text-[12px] font-bold text-[#92400E] leading-snug">
                현재 {item.viewingGroupLabel} {item.viewingPeersCount}명이 이 상품을 함께
                보고 있어요!
              </p>
            </div>

            {/* Description */}
            <div className="rounded-[14px] bg-[#FAF9FD] border border-[#F0EEF7] p-3.5 space-y-2.5">
              <p className="text-[12.5px] leading-[1.6] text-[#3F3D56] whitespace-pre-line">
                {item.description}
              </p>
              <div className="pt-2 border-t border-[#ECEAF3] flex items-start gap-1.5 text-[11.5px] font-semibold text-[#4A3298]">
                <Clock className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                <span>{item.freeTimeNote}</span>
              </div>
            </div>
          </section>

          {/* Campus Safe Zone Selector */}
          <section className="bg-white rounded-[18px] p-4 border border-[#ECEAF3] shadow-xs space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-start gap-2">
                <div className="w-7 h-7 rounded-[9px] bg-[#EFEBF9] text-[#4A3298] flex items-center justify-center shrink-0 mt-0.5">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-[14px] font-extrabold text-[#18181B]">
                    인하공전 캠퍼스 안심 거래존 선택
                  </h3>
                  <p className="text-[10.5px] text-[#8E8EA0] mt-0.5">
                    약속 노쇼 시 예치금 보증 및 CCTV 상시 녹화 구역
                  </p>
                </div>
              </div>
              <span className="shrink-0 px-2 py-0.5 rounded-full bg-[#EFEBF9] text-[#4A3298] text-[10.5px] font-bold whitespace-nowrap">
                실시간 4개소
              </span>
            </div>

            {/* Interactive Map */}
            <div className="relative h-[155px] rounded-[14px] overflow-hidden border border-[#E2E8F0]">
              <InhaCampusMapSvg
                zones={CAMPUS_SAFE_ZONES}
                selectedZoneId={selectedZoneId}
                onSelectZone={setSelectedZoneId}
              />

              <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/95 text-[#4A3298] text-[10.5px] font-bold shadow-xs">
                <Video className="w-3 h-3" />
                CCTV 안심 관제중
              </span>
              <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/95 text-[#3F3D56] text-[10.5px] font-bold shadow-xs">
                <Crosshair className="w-3 h-3 text-[#2563EB]" />
                내 위치: 4호관
              </span>

              <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-[#18181B]/80 text-white text-[10.5px] font-semibold whitespace-nowrap">
                원하는 안심존 핀을 아래 목록에서 탭하세요
              </div>
            </div>

            {/* Zone Radio Options */}
            <div className="space-y-2">
              {CAMPUS_SAFE_ZONES.map((zone) => {
                const isSelected = selectedZoneId === zone.id;
                return (
                  <button
                    key={zone.id}
                    type="button"
                    onClick={() => setSelectedZoneId(zone.id)}
                    className={`w-full p-3 rounded-[14px] border text-left flex items-center justify-between gap-2.5 transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#F8F6FE] border-[#4A3298] shadow-[0_2px_10px_rgba(74,50,152,0.08)]'
                        : 'bg-white border-[#ECEAF3] hover:border-[#D3CDEE]'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div
                        className={`w-9 h-9 rounded-[11px] flex items-center justify-center shrink-0 ${
                          isSelected ? 'bg-[#4A3298]' : 'bg-[#F3F1FA]'
                        }`}
                      >
                        {zoneIcon(zone.id, isSelected)}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="text-[12.5px] font-bold text-[#18181B]">
                            {zone.name}
                          </span>
                          {isSelected ? (
                            <span className="px-1.5 py-0.5 rounded bg-[#4A3298] text-white text-[9.5px] font-bold">
                              선택됨
                            </span>
                          ) : (
                            zone.badge &&
                            zone.badge !== '선택됨' && (
                              <span className="px-1.5 py-0.5 rounded bg-[#F1F5F9] text-[#52525B] text-[9.5px] font-semibold">
                                {zone.badge}
                              </span>
                            )
                          )}
                        </div>
                        <p className="text-[10.5px] text-[#8E8EA0] mt-0.5 truncate">
                          {zone.description}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                        isSelected
                          ? 'border-[#4A3298] bg-[#4A3298] text-white'
                          : 'border-[#CBD5E1] bg-white'
                      }`}
                    >
                      {isSelected && <span className="w-2 h-2 rounded-full bg-white" />}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="rounded-[12px] bg-[#FAF9FD] border border-[#F0EEF7] p-2.5 flex items-start gap-2 text-[10.5px] text-[#6E6D7A] leading-relaxed">
              <Shield className="w-3.5 h-3.5 text-[#4A3298] shrink-0 mt-0.5" />
              <span>
                교내 통합보안센터 CCTV 24시간 집중 녹화 구역입니다. 거래 당사자 확인 후
                안심 직거래 버튼을 눌러 확정하세요.
              </span>
            </div>
          </section>

          {/* Common Free Period Card */}
          <section className="bg-white rounded-[16px] p-3.5 border border-[#ECEAF3] flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-[11px] bg-[#EFEBF9] text-[#4A3298] flex items-center justify-center shrink-0">
                <Calendar className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="text-[12.5px] font-bold text-[#18181B]">
                  판매자와 공통 공강 시간대
                </p>
                <p className="text-[11px] text-[#6E6D7A] truncate mt-0.5">
                  {selectedTimeNote}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setShowTimeSheet(true)}
              className="shrink-0 px-3 py-1.5 rounded-[10px] bg-[#EFEBF9] hover:bg-[#E2DCF6] text-[#4A3298] text-[11.5px] font-bold whitespace-nowrap cursor-pointer"
            >
              시간 조율
            </button>
          </section>
        </div>
      </div>

      {/* Sticky Bottom Reservation Bar */}
      <div className="shrink-0 bg-white border-t border-[#ECEAF3] px-4 py-2.5 flex items-center justify-between gap-3 z-20">
        <button
          type="button"
          onClick={() => onToggleWish(item.id)}
          className="flex flex-col items-center justify-center min-w-[40px] cursor-pointer"
        >
          <Heart
            className={`w-5 h-5 ${
              isWished ? 'fill-[#DC2626] text-[#DC2626]' : 'text-[#DC2626]'
            }`}
          />
          <span className="text-[10.5px] font-bold text-[#52525B] font-num mt-0.5">
            {displayWishes}
          </span>
        </button>

        <div className="border-l border-[#ECEAF3] pl-3 shrink-0">
          <p className="text-[10px] text-[#8E8EA0] font-medium">거래 확정가</p>
          <p className="text-[16px] font-extrabold text-[#18181B] font-num leading-tight">
            {item.price.toLocaleString('ko-KR')}원
          </p>
        </div>

        <button
          type="button"
          onClick={() => onReserveTrade(item, selectedZoneId, selectedTimeNote)}
          className="flex-1 h-[46px] rounded-[14px] bg-[#4A3298] hover:bg-[#3B267D] active:scale-[0.98] text-white text-[13.5px] font-bold shadow-[0_6px_18px_rgba(74,50,152,0.3)] flex items-center justify-center gap-1.5 transition-all whitespace-nowrap cursor-pointer"
        >
          <Rocket className="w-4 h-4" />
          <span>공강 안전거래 예약하기</span>
        </button>
      </div>

      {/* Time Slot Selection Modal */}
      {showTimeSheet && (
        <div
          className="absolute inset-0 z-40 bg-black/45 backdrop-blur-[1px] flex items-end justify-center"
          onClick={() => setShowTimeSheet(false)}
        >
          <div
            className="w-full bg-white rounded-t-[24px] p-5 space-y-3 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-[15px] font-bold text-[#18181B]">
              공강 직거래 희망 시간 선택
            </h3>
            <div className="space-y-2">
              {[
                '내일 수요일 11:00 ~ 13:00 (2시간 겹침)',
                '오늘 오후 15:30 (수업 직후)',
                '목요일 오전 10:30 ~ 11:30 (1시간 겹침)',
              ].map((slot) => (
                <button
                  key={slot}
                  type="button"
                  onClick={() => {
                    setSelectedTimeNote(slot);
                    setShowTimeSheet(false);
                  }}
                  className={`w-full p-3 rounded-[12px] border text-left text-[12.5px] font-semibold cursor-pointer ${
                    selectedTimeNote === slot
                      ? 'border-[#4A3298] bg-[#F5F3FB] text-[#4A3298]'
                      : 'border-[#ECEAF3] text-[#3F3D56]'
                  }`}
                >
                  {slot}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
