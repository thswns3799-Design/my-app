import React from 'react';
import { Home, LayoutGrid, Plus, MessageSquare, User } from 'lucide-react';
import type { MainTabId } from '../types/market';

interface BottomNavProps {
  activeTab: MainTabId;
  unreadChatCount: number;
  onSelectTab: (tab: MainTabId) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  unreadChatCount,
  onSelectTab,
}) => {
  return (
    <nav
      className="shrink-0 bg-white border-t border-[#ECEAF3] px-2 pt-1.5 pb-2.5 z-30"
      aria-label="하단 주 메뉴"
    >
      <div className="grid grid-cols-5 items-end">
        {/* 홈 */}
        <button
          type="button"
          onClick={() => onSelectTab('home')}
          className={`flex flex-col items-center justify-center min-h-[44px] gap-1 transition-colors cursor-pointer ${
            activeTab === 'home' ? 'text-[#4A3298]' : 'text-[#8E8EA0] hover:text-[#4A3298]'
          }`}
        >
          <Home className="w-[21px] h-[21px]" strokeWidth={activeTab === 'home' ? 2.4 : 1.9} />
          <span className="text-[11px] font-semibold whitespace-nowrap">홈</span>
        </button>

        {/* 카테고리 */}
        <button
          type="button"
          onClick={() => onSelectTab('categories')}
          className={`flex flex-col items-center justify-center min-h-[44px] gap-1 transition-colors cursor-pointer ${
            activeTab === 'categories'
              ? 'text-[#4A3298]'
              : 'text-[#8E8EA0] hover:text-[#4A3298]'
          }`}
        >
          <LayoutGrid
            className="w-[21px] h-[21px]"
            strokeWidth={activeTab === 'categories' ? 2.4 : 1.9}
          />
          <span className="text-[11px] font-medium whitespace-nowrap">카테고리</span>
        </button>

        {/* + 물품등록 (중앙 강조 버튼) */}
        <button
          type="button"
          onClick={() => onSelectTab('create')}
          className="flex flex-col items-center justify-center -mt-4 gap-1 cursor-pointer group"
        >
          <span className="w-[44px] h-[44px] rounded-[14px] bg-[#4A3298] text-white shadow-[0_6px_16px_rgba(74,50,152,0.38)] flex items-center justify-center group-active:scale-95 transition-transform">
            <Plus className="w-6 h-6" strokeWidth={2.5} />
          </span>
          <span
            className={`text-[11px] font-semibold whitespace-nowrap ${
              activeTab === 'create' ? 'text-[#4A3298]' : 'text-[#6E6D7A]'
            }`}
          >
            물품등록
          </span>
        </button>

        {/* 채팅 */}
        <button
          type="button"
          onClick={() => onSelectTab('chat')}
          className={`relative flex flex-col items-center justify-center min-h-[44px] gap-1 transition-colors cursor-pointer ${
            activeTab === 'chat' ? 'text-[#4A3298]' : 'text-[#8E8EA0] hover:text-[#4A3298]'
          }`}
        >
          <div className="relative">
            <MessageSquare
              className="w-[21px] h-[21px]"
              strokeWidth={activeTab === 'chat' ? 2.4 : 1.9}
            />
            {unreadChatCount > 0 && (
              <span className="absolute -top-1.5 -right-2 min-w-[16px] h-[16px] px-1 rounded-full bg-[#EF4444] text-white text-[9px] font-bold flex items-center justify-center font-num">
                {unreadChatCount}
              </span>
            )}
          </div>
          <span className="text-[11px] font-medium whitespace-nowrap">채팅</span>
        </button>

        {/* 마이 */}
        <button
          type="button"
          onClick={() => onSelectTab('profile')}
          className={`flex flex-col items-center justify-center min-h-[44px] gap-1 transition-colors cursor-pointer ${
            activeTab === 'profile' ? 'text-[#4A3298]' : 'text-[#8E8EA0] hover:text-[#4A3298]'
          }`}
        >
          <User
            className="w-[21px] h-[21px]"
            strokeWidth={activeTab === 'profile' ? 2.4 : 1.9}
          />
          <span className="text-[11px] font-medium whitespace-nowrap">마이</span>
        </button>
      </div>
    </nav>
  );
};
