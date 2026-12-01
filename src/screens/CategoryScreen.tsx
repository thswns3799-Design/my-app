import React from 'react';
import { BookOpen, ChevronRight, Cpu, Home, Plane, Shirt, Wrench } from 'lucide-react';
import type { ItemCategory } from '../types/market';

interface CategoryScreenProps {
  onPickCategory: (category: ItemCategory) => void;
}

const CATEGORY_CARDS: {
  id: ItemCategory;
  title: string;
  desc: string;
  count: string;
  icon: React.ReactNode;
  tint: string;
}[] = [
  {
    id: '전공서적',
    title: '전공서적 / 필기노트',
    desc: '정역학·열역학·회로이론·A+ 족보',
    count: '124개',
    icon: <BookOpen className="w-5 h-5 text-[#4A3298]" />,
    tint: 'bg-[#EFEBF9]',
  },
  {
    id: '실습 기자재/공구',
    title: '실습 기자재 / 공구',
    desc: '제도기·공학용 계산기·버니어캘리퍼스',
    count: '58개',
    icon: <Wrench className="w-5 h-5 text-[#2563EB]" />,
    tint: 'bg-[#EFF6FF]',
  },
  {
    id: '노트북/전자기기',
    title: '노트북 / 태블릿 / IT',
    desc: '아이패드·애플펜슬·무선마우스·모니터',
    count: '42개',
    icon: <Cpu className="w-5 h-5 text-[#059669]" />,
    tint: 'bg-[#ECFDF5]',
  },
  {
    id: '학과 과잠/의류',
    title: '학과 과잠 / 실습복',
    desc: '항공운항 어피어런스·기계과 과잠바',
    count: '67개',
    icon: <Shirt className="w-5 h-5 text-[#D97706]" />,
    tint: 'bg-[#FFFBEB]',
  },
  {
    id: '자취/생활용품',
    title: '자취 / 기숙사 생활용품',
    desc: '가습기·스탠드·소형가전·원룸 정리',
    count: '89개',
    icon: <Home className="w-5 h-5 text-[#DC2626]" />,
    tint: 'bg-[#FEF2F2]',
  },
];

const CAMPUS_DEPARTMENTS = [
  { name: '항공기계공학과', building: '7호관 · 4호관', category: '전공서적' as ItemCategory },
  { name: '항공운항과', building: '7호관 실습실', category: '학과 과잠/의류' as ItemCategory },
  { name: '기계정보공학과', building: '4호관 · 종합관', category: '전공서적' as ItemCategory },
  { name: '컴퓨터정보공학과', building: '5호관 · 종합관', category: '노트북/전자기기' as ItemCategory },
  { name: '전기공학과', building: '3호관 · 도서관', category: '실습 기자재/공구' as ItemCategory },
  { name: '인하대 후문 자취촌', building: '문화의거리 · 정문', category: '자취/생활용품' as ItemCategory },
];

export const CategoryScreen: React.FC<CategoryScreenProps> = ({ onPickCategory }) => {
  return (
    <div className="flex-1 flex flex-col bg-[#F8F7FC] min-h-0">
      <header className="shrink-0 bg-white px-4 h-[52px] flex items-center justify-between border-b border-[#F0EEF7]">
        <h1 className="text-[16px] font-bold text-[#18181B]">카테고리 · 학과별 탐색</h1>
        <button
          type="button"
          onClick={() => onPickCategory('전체')}
          className="text-[12px] font-bold text-[#4A3298] cursor-pointer"
        >
          전체보기
        </button>
      </header>

      <div className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-5">
        {/* Item Categories */}
        <section className="space-y-2.5">
          <h2 className="text-[13px] font-bold text-[#6E6D7A]">거래 품목별 모아보기</h2>
          <div className="space-y-2">
            {CATEGORY_CARDS.map((card) => (
              <button
                key={card.id}
                type="button"
                onClick={() => onPickCategory(card.id)}
                className="w-full bg-white rounded-[16px] p-3.5 border border-[#ECEAF3] flex items-center justify-between hover:border-[#C7BFE8] transition-colors text-left cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-11 h-11 rounded-[13px] ${card.tint} flex items-center justify-center shrink-0`}
                  >
                    {card.icon}
                  </div>
                  <div>
                    <p className="text-[13.5px] font-bold text-[#18181B]">{card.title}</p>
                    <p className="text-[11px] text-[#8E8EA0] mt-0.5">{card.desc}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <span className="text-[11px] font-bold text-[#4A3298] font-num">
                    {card.count}
                  </span>
                  <ChevronRight className="w-4 h-4 text-[#A1A1B2]" />
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Campus Departments */}
        <section className="space-y-2.5">
          <div className="flex items-center gap-1.5">
            <Plane className="w-4 h-4 text-[#4A3298]" />
            <h2 className="text-[13px] font-bold text-[#6E6D7A]">인하공전 인기 학과 · 구역</h2>
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            {CAMPUS_DEPARTMENTS.map((dept) => (
              <button
                key={dept.name}
                type="button"
                onClick={() => onPickCategory(dept.category)}
                className="bg-white rounded-[15px] p-3 border border-[#ECEAF3] hover:border-[#4A3298] text-left transition-colors cursor-pointer"
              >
                <p className="text-[13px] font-bold text-[#18181B]">{dept.name}</p>
                <p className="text-[11px] text-[#8E8EA0] mt-1">{dept.building}</p>
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
