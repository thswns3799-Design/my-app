import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpDown,
  Bell,
  Flame,
  Heart,
  PiggyBank,
  Plus,
  Search,
  User,
  X,
  Zap,
} from 'lucide-react';
import { ProductIllustration } from '../components/CampusArtwork';
import { LIVE_CAMPUS_TICKERS } from '../data/mockData';
import type { ItemCategory, ProductItem } from '../types/market';

interface HomeFeedScreenProps {
  items: ProductItem[];
  wishedIds: string[];
  selectedCategory: ItemCategory;
  onSelectCategory: (cat: ItemCategory) => void;
  onToggleWish: (itemId: string) => void;
  onSelectItem: (item: ProductItem) => void;
  onOpenCreate: () => void;
  onOpenProfile: () => void;
}

const CATEGORIES: { id: ItemCategory; label: string; emoji?: string }[] = [
  { id: '전체', label: '전체' },
  { id: '전공서적', label: '전공서적', emoji: '📚' },
  { id: '실습 기자재/공구', label: '실습 기자재/공구', emoji: '⚙️' },
  { id: '노트북/전자기기', label: '노트북/전자기기', emoji: '💻' },
  { id: '학과 과잠/의류', label: '학과 과잠/의류', emoji: '🧥' },
  { id: '자취/생활용품', label: '자취/생활용품', emoji: '🏠' },
];

type SortMode = 'latest' | 'price-asc' | 'popular';

export const HomeFeedScreen: React.FC<HomeFeedScreenProps> = ({
  items,
  wishedIds,
  selectedCategory,
  onSelectCategory,
  onToggleWish,
  onSelectItem,
  onOpenCreate,
  onOpenProfile,
}) => {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [sortMode, setSortMode] = useState<SortMode>('latest');
  const [tickerIdx, setTickerIdx] = useState(0);
  const [showNotiSheet, setShowNotiSheet] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => {
      setTickerIdx((prev) => (prev + 1) % LIVE_CAMPUS_TICKERS.length);
    }, 4200);
    return () => window.clearInterval(id);
  }, []);

  const cycleSortMode = () => {
    setSortMode((prev) =>
      prev === 'latest' ? 'price-asc' : prev === 'price-asc' ? 'popular' : 'latest',
    );
  };

  const sortLabel =
    sortMode === 'latest'
      ? '최신 등록순'
      : sortMode === 'price-asc'
        ? '낮은 가격순'
        : '인기 많은순';

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = items.filter((item) => {
      if (selectedCategory !== '전체' && item.category !== selectedCategory) {
        return false;
      }
      if (onlyAvailable && item.status !== '거래가능') {
        return false;
      }
      if (q) {
        const hay =
          `${item.title} ${item.departmentTag} ${item.location} ${item.category}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortMode === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortMode === 'popular') {
      return [...list].sort((a, b) => b.wishes + b.chats - (a.wishes + a.chats));
    }
    return list;
  }, [items, selectedCategory, onlyAvailable, searchQuery, sortMode]);

  const badgeToneClass = (tone: ProductItem['badgeTone']) => {
    switch (tone) {
      case 'amber':
        return 'bg-[#F59E0B] text-white';
      case 'blue':
        return 'bg-[#E0E7FF] text-[#3730A3]';
      case 'emerald':
        return 'bg-[#D1FAE5] text-[#065F46]';
      default:
        return 'bg-[#EDE9FE] text-[#4A3298]';
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-[#F8F7FC] relative min-h-0">
      {/* Top App Bar */}
      <header className="shrink-0 bg-white px-4 py-2.5 flex items-center justify-between border-b border-[#F0EEF7] z-20">
        <div className="flex items-center gap-2.5">
          <div className="px-2.5 py-1 rounded-[10px] bg-[#ECE8F8] text-[#4A3298] leading-[1.15] text-[10.5px] font-extrabold text-center">
            인하공전
            <br />
            마켓
          </div>
          <span className="font-display text-[17px] font-bold text-[#18181B]">
            Home
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSearchOpen((prev) => !prev)}
            aria-label="상품 검색"
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#3F3D56] hover:bg-[#F3F1FA] transition-colors cursor-pointer"
          >
            {searchOpen ? <X className="w-5 h-5" /> : <Search className="w-5 h-5" />}
          </button>

          <button
            type="button"
            onClick={() => setShowNotiSheet(true)}
            aria-label="캠퍼스 거래 알림"
            className="relative w-9 h-9 rounded-full flex items-center justify-center text-[#3F3D56] hover:bg-[#F3F1FA] transition-colors cursor-pointer"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#EF4444]" />
          </button>

          <button
            type="button"
            onClick={onOpenProfile}
            aria-label="내 학생 프로필"
            className="w-9 h-9 rounded-full bg-[#4A3298] text-white flex items-center justify-center shadow-sm hover:bg-[#3B267D] transition-colors cursor-pointer"
          >
            <User className="w-4.5 h-4.5" />
          </button>
        </div>
      </header>

      {/* Expandable Search Input */}
      {searchOpen && (
        <div className="shrink-0 bg-white px-4 pb-3 border-b border-[#ECEAF3]">
          <div className="flex items-center gap-2 bg-[#F4F2FA] rounded-[12px] px-3 h-[40px] border border-[#E5E1F5]">
            <Search className="w-4 h-4 text-[#8E8EA0] shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="전공책, 학과명, 7호관 등 검색..."
              autoFocus
              className="w-full bg-transparent text-[13px] text-[#18181B] placeholder:text-[#9A98AC] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="text-[11px] font-bold text-[#4A3298] cursor-pointer"
              >
                지우기
              </button>
            )}
          </div>
        </div>
      )}

      {/* Scrollable Feed */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pt-3 pb-24 space-y-3.5">
        {/* Campus Direct Trade Report Banner */}
        <div className="relative rounded-[20px] p-4 bg-gradient-to-br from-[#3C2B73] via-[#4A368C] to-[#7456B8] text-white shadow-[0_10px_24px_rgba(74,50,152,0.22)] flex items-center justify-between gap-3 overflow-hidden">
          <div className="space-y-1.5 z-10">
            <div className="inline-flex items-center gap-1.5 text-[11.5px] font-bold text-[#E9D5FF]">
              <PiggyBank className="w-3.5 h-3.5 text-[#FBBF24]" />
              <span>캠퍼스 직거래 리포트</span>
            </div>
            <p className="text-[15.5px] leading-[1.38] font-bold tracking-tight">
              이번 주 인하공전 학우들이
              <br />
              아낀 전공서적비{' '}
              <span className="text-[#FDE68A] underline decoration-[#FBBF24] decoration-2 underline-offset-4 font-num">
                4,820만 원
              </span>{' '}
              돌파!
            </p>
          </div>

          <div className="relative shrink-0 w-[62px] h-[62px] rounded-[16px] bg-white/12 backdrop-blur-sm border border-white/15 flex items-center justify-center">
            <div className="w-10 h-10 rounded-[11px] bg-[#A78B2E] flex items-center justify-center shadow-inner">
              <span className="w-6 h-6 rounded-full border-2 border-[#3C2B73] text-[#3C2B73] font-extrabold text-[13px] flex items-center justify-center font-num">
                ₩
              </span>
            </div>
            <span className="absolute -top-1.5 -right-1.5 px-1.5 py-0.5 rounded-full bg-[#DC2626] text-white text-[9px] font-extrabold tracking-wide shadow">
              UP
            </span>
          </div>
        </div>

        {/* Live Ticker */}
        <div className="bg-[#F0EEF8] rounded-[13px] px-3 py-2.5 flex items-center gap-2 border border-[#E5E0F5]">
          <span className="w-5 h-5 rounded-full bg-[#E4DDF8] text-[#4A3298] flex items-center justify-center shrink-0">
            <Zap className="w-3 h-3 fill-current" />
          </span>
          <span className="w-2 h-2 rounded-full bg-[#DC2626] shrink-0" />
          <p className="text-[11.5px] text-[#3B3850] font-medium truncate">
            {LIVE_CAMPUS_TICKERS[tickerIdx]}
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className={`shrink-0 px-3.5 py-2 rounded-full text-[12px] font-bold transition-all whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-[#4A3298] text-white shadow-sm'
                    : 'bg-white text-[#3F3D56] border border-[#ECEAF3] hover:border-[#C7BFE8]'
                }`}
              >
                {cat.label}
                {cat.emoji ? ` ${cat.emoji}` : ''}
              </button>
            );
          })}
        </div>

        {/* Sort & Available Toggle */}
        <div className="flex items-center justify-between text-[12.5px]">
          <button
            type="button"
            onClick={cycleSortMode}
            className="inline-flex items-center gap-1 font-bold text-[#18181B] hover:text-[#4A3298] cursor-pointer"
          >
            <span>{sortLabel}</span>
            <ArrowUpDown className="w-3.5 h-3.5 text-[#6E6D7A]" />
          </button>

          <label className="inline-flex items-center gap-1.5 text-[#52525B] font-medium cursor-pointer select-none">
            <input
              type="checkbox"
              checked={onlyAvailable}
              onChange={(e) => setOnlyAvailable(e.target.checked)}
              className="w-4 h-4 rounded border-[#C5C3D4] accent-[#4A3298] cursor-pointer"
            />
            <span>거래가능만 보기</span>
          </label>
        </div>

        {/* 2-Column Product Grid */}
        {filteredItems.length === 0 ? (
          <div className="bg-white rounded-[18px] p-8 text-center border border-[#ECEAF3] space-y-2">
            <p className="text-[14px] font-bold text-[#18181B]">
              조건에 맞는 캠퍼스 물품이 없어요
            </p>
            <p className="text-[12px] text-[#8E8EA0]">
              다른 카테고리를 선택하거나 직접 물품을 등록해 보세요.
            </p>
            <button
              type="button"
              onClick={() => {
                onSelectCategory('전체');
                setSearchQuery('');
                setOnlyAvailable(false);
              }}
              className="mt-2 px-4 py-2 rounded-full bg-[#F3F1FA] text-[#4A3298] text-[12px] font-bold cursor-pointer"
            >
              전체 물품 보기
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {filteredItems.map((item) => {
              const isWished = wishedIds.includes(item.id);
              const displayWishes = item.wishes + (isWished ? 1 : 0);

              return (
                <article
                  key={item.id}
                  onClick={() => onSelectItem(item)}
                  className="bg-white rounded-[18px] overflow-hidden border border-[#ECEAF3] shadow-[0_3px_12px_rgba(24,24,27,0.04)] hover:shadow-[0_6px_18px_rgba(74,50,152,0.1)] transition-shadow cursor-pointer flex flex-col"
                >
                  {/* Thumbnail */}
                  <div className="relative h-[130px] bg-[#EFEBF9] overflow-hidden">
                    <ProductIllustration
                      variant={item.artwork}
                      title={item.title}
                      customImageUrl={item.customImageUrl}
                    />

                    {/* Heart Button */}
                    <button
                      type="button"
                      aria-label={`${item.title} 찜하기`}
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleWish(item.id);
                      }}
                      className="absolute top-2 right-2 w-8 h-8 rounded-full bg-black/38 backdrop-blur-xs text-white flex items-center justify-center hover:bg-black/55 active:scale-90 transition-all cursor-pointer"
                    >
                      <Heart
                        className={`w-4 h-4 ${
                          isWished ? 'fill-[#EF4444] text-[#EF4444]' : 'text-white'
                        }`}
                      />
                    </button>

                    {/* Department/Category Tag */}
                    <span
                      className={`absolute bottom-2 left-2 px-2 py-0.5 rounded-full text-[10px] font-bold shadow-xs max-w-[130px] truncate ${badgeToneClass(
                        item.badgeTone,
                      )}`}
                    >
                      {item.departmentTag}
                    </span>

                    {item.status !== '거래가능' && (
                      <div className="absolute inset-0 bg-black/45 flex items-center justify-center">
                        <span className="px-2.5 py-1 rounded-full bg-white text-[#18181B] text-[11px] font-extrabold">
                          {item.status}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Card Body */}
                  <div className="p-2.5 flex-1 flex flex-col justify-between gap-1.5">
                    <div>
                      <h3 className="text-[13px] font-bold text-[#18181B] truncate">
                        {item.title}
                      </h3>
                      <p className="text-[10.5px] text-[#8E8EA0] mt-0.5 truncate">
                        {item.location} · {item.timeAgo}
                      </p>
                    </div>

                    <div className="pt-0.5">
                      <p className="text-[15px] font-extrabold text-[#18181B] font-num">
                        {item.price.toLocaleString('ko-KR')}
                        <span className="text-[12.5px] font-bold ml-0.5">원</span>
                      </p>

                      <div className="flex items-center justify-between mt-1.5 text-[10.5px]">
                        {item.isFreeOrUrgent ? (
                          <span className="inline-flex items-center gap-0.5 font-bold text-[#D97706]">
                            <Zap className="w-3 h-3 fill-current" />
                            나눔/급처
                          </span>
                        ) : item.isHot ? (
                          <span className="inline-flex items-center gap-0.5 font-bold text-[#DC2626] font-num">
                            <Flame className="w-3 h-3 fill-current" />
                            찜 {displayWishes} · 채팅 {item.chats}
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-0.5 font-medium text-[#8E8EA0] font-num">
                            ♡ 찜 {displayWishes} · 채팅 {item.chats}
                          </span>
                        )}

                        <span className="text-[#6E6D7A] font-medium truncate max-w-[62px]">
                          {item.conditionLabel}
                        </span>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Floating "+ 글쓰기" Pill Button */}
      <button
        type="button"
        onClick={onOpenCreate}
        className="absolute bottom-4 right-4 z-20 h-[42px] px-4 rounded-full bg-[#B91C1C] hover:bg-[#991B1B] active:scale-95 text-white text-[13px] font-bold shadow-[0_8px_20px_rgba(185,28,28,0.38)] flex items-center gap-1.5 transition-all cursor-pointer"
      >
        <Plus className="w-4 h-4" strokeWidth={2.8} />
        <span>글쓰기</span>
      </button>

      {/* Notifications Sheet */}
      {showNotiSheet && (
        <div
          className="absolute inset-0 z-40 bg-black/40 backdrop-blur-[1px] flex items-end justify-center"
          onClick={() => setShowNotiSheet(false)}
        >
          <div
            className="w-full bg-white rounded-t-[24px] p-5 space-y-3 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-[15px] font-bold text-[#18181B]">
                캠퍼스 실시간 알림
              </h3>
              <button
                type="button"
                onClick={() => setShowNotiSheet(false)}
                className="text-[12px] font-bold text-[#4A3298] cursor-pointer"
              >
                닫기
              </button>
            </div>
            <div className="space-y-2 text-[12.5px]">
              <div className="p-3 rounded-[14px] bg-[#F5F3FB] border border-[#E7E2F5]">
                <p className="font-bold text-[#18181B]">
                  인하비행기님이 직거래 약속을 기다리고 있어요
                </p>
                <p className="text-[11px] text-[#6E6D7A] mt-0.5">
                  정역학 9판 · 내일 수요일 11:30 7호관 1층 로비
                </p>
              </div>
              <div className="p-3 rounded-[14px] bg-[#ECFDF5] border border-[#D1FAE5]">
                <p className="font-bold text-[#065F46]">
                  항공기계공학과 전공서적 가격 하락 알림
                </p>
                <p className="text-[11px] text-[#047857] mt-0.5">
                  관심 등록한 2학기 열역학 최신판이 특A급으로 올라왔어요.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
