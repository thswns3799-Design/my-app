import React, { useRef, useState } from 'react';
import {
  Camera,
  Check,
  ChevronLeft,
  Clock,
  Lightbulb,
  MapPin,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { CAMPUS_SAFE_ZONES } from '../data/mockData';
import type {
  ArtworkVariant,
  ItemCategory,
  ProductItem,
  StudentUser,
} from '../types/market';

interface CreateListingScreenProps {
  user: StudentUser;
  onBack: () => void;
  onSubmitItem: (newItem: ProductItem) => void;
  onShowToast: (msg: string) => void;
}

const CATEGORIES: Exclude<ItemCategory, '전체'>[] = [
  '전공서적',
  '실습 기자재/공구',
  '노트북/전자기기',
  '학과 과잠/의류',
  '자취/생활용품',
];

const CONDITION_OPTIONS = [
  '특A급 (필기 없음)',
  'A급 (깔끔한 필기)',
  '사용감 있음',
  '새상품/풀박스',
];

const FREE_SLOT_OPTIONS = [
  '내일 2~3교시 공강 (11:00~13:00)',
  '점심시간 (12:00~13:00)',
  '오후 공강 (14:00~17:00)',
  '수업 직후 시간 협의',
];

const CATEGORY_ARTWORK_MAP: Record<Exclude<ItemCategory, '전체'>, ArtworkVariant> = {
  전공서적: 'statics-book',
  '실습 기자재/공구': 'drafting-kit',
  '노트북/전자기기': 'ipad-air',
  '학과 과잠/의류': 'varsity-jacket',
  '자취/생활용품': 'humidifier',
};

export const CreateListingScreen: React.FC<CreateListingScreenProps> = ({
  user,
  onBack,
  onSubmitItem,
  onShowToast,
}) => {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<Exclude<ItemCategory, '전체'>>('전공서적');
  const [priceText, setPriceText] = useState('');
  const [originalPriceText, setOriginalPriceText] = useState('');
  const [isFreeShare, setIsFreeShare] = useState(false);
  const [condition, setCondition] = useState(CONDITION_OPTIONS[0]);
  const [description, setDescription] = useState('');
  const [selectedZoneId, setSelectedZoneId] = useState(user.preferredZoneId || 'zone-7');
  const [freeTimeNote, setFreeTimeNote] = useState(FREE_SLOT_OPTIONS[0]);
  const [customPhotoUrl, setCustomPhotoUrl] = useState<string | undefined>(undefined);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setCustomPhotoUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setErrorMsg('물품 제목을 입력해 주세요. (예: 공업수학 6판)');
      return;
    }

    const numericPrice = isFreeShare
      ? 0
      : Number(priceText.replace(/[^0-9]/g, '') || '0');
    if (!isFreeShare && numericPrice <= 0) {
      setErrorMsg('판매 가격을 원화(원) 단위로 입력하거나 무료나눔을 선택해 주세요.');
      return;
    }

    const numericOriginal = Number(originalPriceText.replace(/[^0-9]/g, '') || '0');
    const chosenZone =
      CAMPUS_SAFE_ZONES.find((z) => z.id === selectedZoneId) ?? CAMPUS_SAFE_ZONES[0];

    const newItem: ProductItem = {
      id: `item-${Date.now()}`,
      title: title.trim(),
      category,
      departmentTag: user.department,
      badgeTone: 'purple',
      price: numericPrice,
      originalPrice: numericOriginal > numericPrice ? numericOriginal : undefined,
      location: chosenZone.name.split(' ').slice(0, 2).join(' '),
      safeZoneId: chosenZone.id,
      timeAgo: '방금 전',
      views: 1,
      wishes: 0,
      chats: 0,
      conditionLabel: condition.split(' ')[0],
      isFreeOrUrgent: isFreeShare,
      status: '거래가능',
      description:
        description.trim() ||
        `${user.department} 재학생이 직접 올린 깔끔한 물품입니다. 교내 안심존에서 안전하게 직거래해요!`,
      freeTimeNote: `${freeTimeNote} · ${chosenZone.name}에서 직거래 가능합니다.`,
      viewingPeersCount: 2,
      viewingGroupLabel: `${user.department} 학우`,
      seller: {
        name: user.name,
        department: user.department,
        studentYear: user.yearLabel,
        avatarBadge: user.department.slice(0, 2),
        tradeCount: user.completedTrades,
        responseRate: 99,
        responseTime: '보통 5분 내 응답',
        mannerScore: user.mannerScore,
        mannerGrade: `매너학점 ${user.mannerGrade}`,
      },
      artwork: customPhotoUrl ? 'custom' : CATEGORY_ARTWORK_MAP[category],
      customImageUrl: customPhotoUrl,
      isMine: true,
    };

    onSubmitItem(newItem);
  };

  return (
    <div className="flex-1 flex flex-col bg-[#F8F7FC] min-h-0">
      {/* Header */}
      <header className="shrink-0 bg-white px-4 h-[52px] flex items-center justify-between border-b border-[#F0EEF7] z-20">
        <button
          type="button"
          onClick={onBack}
          aria-label="취소하고 돌아가기"
          className="w-9 h-9 rounded-full flex items-center justify-center text-[#18181B] hover:bg-[#F3F1FA] cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <h1 className="text-[15.5px] font-bold text-[#18181B]">내 물품 팔기</h1>

        <button
          type="button"
          onClick={() => onShowToast('작성 중인 내용이 임시저장되었습니다.')}
          className="text-[12px] font-bold text-[#6E6D7A] hover:text-[#4A3298] cursor-pointer"
        >
          임시저장
        </button>
      </header>

      <form
        onSubmit={handleSubmit}
        className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-4 pb-8"
      >
        {/* Photo Upload Row */}
        <section className="bg-white rounded-[18px] p-3.5 border border-[#ECEAF3] space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[12.5px] font-bold text-[#18181B]">
              실물 사진 등록
            </span>
            <span className="text-[11px] font-bold text-[#4A3298] font-num">
              {customPhotoUrl ? '1' : '0'} / 5
            </span>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handlePhotoUpload}
          />

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="w-[74px] h-[74px] rounded-[14px] border-2 border-dashed border-[#D3CDEE] bg-[#FAF9FE] hover:bg-[#F3F1FA] flex flex-col items-center justify-center gap-1 text-[#4A3298] shrink-0 cursor-pointer"
            >
              <Camera className="w-5 h-5" />
              <span className="text-[10.5px] font-bold">사진 추가</span>
            </button>

            {customPhotoUrl ? (
              <div className="relative w-[74px] h-[74px] rounded-[14px] overflow-hidden border border-[#ECEAF3]">
                <img
                  src={customPhotoUrl}
                  alt="업로드된 상품 미리보기"
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setCustomPhotoUrl(undefined)}
                  className="absolute top-1 right-1 px-1.5 py-0.5 rounded bg-black/60 text-white text-[9px] font-bold cursor-pointer"
                >
                  삭제
                </button>
              </div>
            ) : (
              <div className="flex-1 rounded-[12px] bg-[#F5F3FB] px-3 py-2.5 text-[11px] text-[#5B5675] leading-relaxed">
                사진을 올리지 않아도 선택한 카테고리의{' '}
                <strong className="text-[#4A3298]">전공·실습 표준 이미지</strong>가
                자동으로 적용됩니다.
              </div>
            )}
          </div>
        </section>

        {/* Title & Category */}
        <section className="bg-white rounded-[18px] p-4 border border-[#ECEAF3] space-y-3.5">
          <div className="space-y-1.5">
            <label
              htmlFor="listing-title"
              className="text-[12.5px] font-bold text-[#18181B] block"
            >
              글 제목
            </label>
            <input
              id="listing-title"
              type="text"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                setErrorMsg(null);
              }}
              placeholder="예: 공업수학 6판 (솔루션 포함), 항공기계 과잠바"
              className="w-full h-[44px] px-3.5 rounded-[12px] bg-[#F6F5FA] border border-[#E7E4F3] focus:border-[#4A3298] focus:bg-white text-[13px] text-[#18181B] placeholder:text-[#A1A1B2] focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <span className="text-[12.5px] font-bold text-[#18181B] block">
              카테고리
            </span>
            <div className="flex flex-wrap gap-1.5">
              {CATEGORIES.map((cat) => {
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`px-3 py-1.5 rounded-full text-[11.5px] font-bold transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#4A3298] text-white'
                        : 'bg-[#F3F1FA] text-[#52525B] hover:bg-[#E7E2F7]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* KRW Price & Campus Pricing Insight */}
        <section className="bg-white rounded-[18px] p-4 border border-[#ECEAF3] space-y-3">
          <div className="flex items-center justify-between">
            <label
              htmlFor="listing-price"
              className="text-[12.5px] font-bold text-[#18181B]"
            >
              판매 가격 (KRW)
            </label>
            <label className="inline-flex items-center gap-1.5 text-[11.5px] font-bold text-[#4A3298] cursor-pointer">
              <input
                type="checkbox"
                checked={isFreeShare}
                onChange={(e) => {
                  setIsFreeShare(e.target.checked);
                  setErrorMsg(null);
                }}
                className="accent-[#4A3298] w-4 h-4"
              />
              <span>학우 무료나눔</span>
            </label>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="flex items-center h-[44px] px-3 rounded-[12px] bg-[#F6F5FA] border border-[#E7E4F3] focus-within:border-[#4A3298] focus-within:bg-white">
              <span className="text-[13px] font-bold text-[#8E8EA0] mr-1.5">₩</span>
              <input
                id="listing-price"
                type="text"
                inputMode="numeric"
                disabled={isFreeShare}
                value={isFreeShare ? '0' : priceText}
                onChange={(e) => {
                  setPriceText(e.target.value.replace(/[^0-9]/g, ''));
                  setErrorMsg(null);
                }}
                placeholder="판매가 (원)"
                className="w-full bg-transparent text-[13.5px] font-bold font-num text-[#18181B] placeholder:text-[#A1A1B2] focus:outline-none disabled:opacity-50"
              />
            </div>

            <div className="flex items-center h-[44px] px-3 rounded-[12px] bg-[#F6F5FA] border border-[#E7E4F3] focus-within:border-[#4A3298] focus-within:bg-white">
              <input
                type="text"
                inputMode="numeric"
                value={originalPriceText}
                onChange={(e) =>
                  setOriginalPriceText(e.target.value.replace(/[^0-9]/g, ''))
                }
                placeholder="정가 (선택)"
                className="w-full bg-transparent text-[12.5px] font-medium font-num text-[#52525B] placeholder:text-[#A1A1B2] focus:outline-none"
              />
            </div>
          </div>

          <div className="rounded-[12px] bg-[#FFFBEB] border border-[#FDE68A] px-3 py-2 flex items-center gap-2 text-[11px] font-semibold text-[#92400E]">
            <Lightbulb className="w-3.5 h-3.5 text-[#D97706] shrink-0" />
            <span>인하공전 평균 거래가: 정가 대비 40~55% 가격일 때 가장 빠르게 팔려요!</span>
          </div>
        </section>

        {/* Condition & Description */}
        <section className="bg-white rounded-[18px] p-4 border border-[#ECEAF3] space-y-3">
          <div className="space-y-1.5">
            <span className="text-[12.5px] font-bold text-[#18181B] block">
              물품 상태
            </span>
            <div className="grid grid-cols-2 gap-1.5">
              {CONDITION_OPTIONS.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setCondition(opt)}
                  className={`py-2 px-2.5 rounded-[10px] text-[11.5px] font-bold border text-left flex items-center justify-between cursor-pointer ${
                    condition === opt
                      ? 'bg-[#EFEBF9] border-[#4A3298] text-[#4A3298]'
                      : 'bg-white border-[#ECEAF3] text-[#52525B]'
                  }`}
                >
                  <span className="truncate">{opt}</span>
                  {condition === opt && <Check className="w-3.5 h-3.5 shrink-0" />}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="listing-desc"
              className="text-[12.5px] font-bold text-[#18181B] block"
            >
              자세한 설명
            </label>
            <textarea
              id="listing-desc"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="필기 여부, 사용 기간, 직거래 시 전달할 꿀팁 등을 자유롭게 적어주세요."
              className="w-full p-3 rounded-[12px] bg-[#F6F5FA] border border-[#E7E4F3] focus:border-[#4A3298] focus:bg-white text-[12.5px] text-[#18181B] placeholder:text-[#A1A1B2] focus:outline-none resize-none"
            />
          </div>
        </section>

        {/* Campus Safe Zone & Free Time */}
        <section className="bg-white rounded-[18px] p-4 border border-[#ECEAF3] space-y-3">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-[#4A3298]" />
            <span className="text-[12.5px] font-bold text-[#18181B]">
              희망 교내 안심거래 구역
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {CAMPUS_SAFE_ZONES.map((zone) => {
              const active = selectedZoneId === zone.id;
              return (
                <button
                  key={zone.id}
                  type="button"
                  onClick={() => setSelectedZoneId(zone.id)}
                  className={`p-2.5 rounded-[12px] border text-left transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#F5F3FB] border-[#4A3298] text-[#4A3298]'
                      : 'bg-white border-[#ECEAF3] text-[#3F3D56]'
                  }`}
                >
                  <div className="flex items-center gap-1 text-[11.5px] font-bold">
                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{zone.name}</span>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="space-y-1.5 pt-1">
            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#4A3298]" />
              <span className="text-[12.5px] font-bold text-[#18181B]">
                직거래 가능 공강 시간
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {FREE_SLOT_OPTIONS.map((slot) => (
                <button
                  key={slot}
                  type="button"
                  onClick={() => setFreeTimeNote(slot)}
                  className={`px-2.5 py-1.5 rounded-full text-[11px] font-semibold cursor-pointer ${
                    freeTimeNote === slot
                      ? 'bg-[#4A3298] text-white'
                      : 'bg-[#F3F1FA] text-[#52525B]'
                  }`}
                >
                  {slot}
                </button>
              ))}
            </div>
          </div>
        </section>

        {errorMsg && (
          <div className="rounded-[12px] bg-[#FEF2F2] border border-[#FECACA] px-3.5 py-2.5 text-[12px] font-bold text-[#B91C1C]">
            {errorMsg}
          </div>
        )}

        <button
          type="submit"
          className="w-full h-[50px] rounded-[16px] bg-[#4A3298] hover:bg-[#3B267D] active:scale-[0.99] text-white text-[14.5px] font-bold shadow-[0_8px_20px_rgba(74,50,152,0.28)] flex items-center justify-center gap-1.5 transition-all cursor-pointer"
        >
          <Sparkles className="w-4 h-4" />
          <span>등록 완료하고 학우들에게 알리기</span>
        </button>
      </form>
    </div>
  );
};
