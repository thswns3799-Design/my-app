import React, { useEffect, useRef, useState } from 'react';
import {
  Calendar,
  Check,
  ChevronLeft,
  MapPin,
  MoreVertical,
  Phone,
  Plus,
  Send,
  ShieldAlert,
  Smile,
  Star,
  Zap,
} from 'lucide-react';
import { ProductIllustration } from '../components/CampusArtwork';
import { CAMPUS_SAFE_ZONES } from '../data/mockData';
import type { ChatRoom } from '../types/market';

interface ChatScreenProps {
  rooms: ChatRoom[];
  activeRoomId: string;
  inhaMoneyBalance: number;
  onSelectRoom: (roomId: string) => void;
  onSendMessage: (roomId: string, text: string) => void;
  onAcceptAppointment: (roomId: string) => void;
  onUpdateAppointment: (
    roomId: string,
    zoneId: string,
    dateTimeLabel: string,
  ) => void;
  onRemitMoney: (roomId: string, amount: number) => void;
  onShowToast: (msg: string) => void;
}

const QUICK_REPLIES = [
  '지금 7호관 도착했어요 👋',
  '5분 정도 늦을 것 같아요 🏃',
  '인하머니 송금할게요 💸',
  '수업 끝나고 바로 갈게요',
];

export const ChatScreen: React.FC<ChatScreenProps> = ({
  rooms,
  activeRoomId,
  inhaMoneyBalance,
  onSelectRoom,
  onSendMessage,
  onAcceptAppointment,
  onUpdateAppointment,
  onRemitMoney,
  onShowToast,
}) => {
  const [viewMode, setViewMode] = useState<'room' | 'list'>('room');
  const [draft, setDraft] = useState('');
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [showRemitModal, setShowRemitModal] = useState(false);

  const activeRoom = rooms.find((r) => r.id === activeRoomId) ?? rooms[0];

  const [editZoneId, setEditZoneId] = useState(activeRoom?.appointment.zoneId ?? 'zone-7');
  const [editTimeLabel, setEditTimeLabel] = useState(
    activeRoom?.appointment.dateTimeLabel ?? '내일 수요일 오전 11:30',
  );

  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (activeRoom) {
      setEditZoneId(activeRoom.appointment.zoneId);
      setEditTimeLabel(activeRoom.appointment.dateTimeLabel);
    }
  }, [activeRoom?.id]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeRoom?.messages.length, viewMode]);

  if (!activeRoom) {
    return (
      <div className="flex-1 flex items-center justify-center p-6 text-center text-[#8E8EA0]">
        진행 중인 캠퍼스 채팅이 없습니다.
      </div>
    );
  }

  const handleSend = (textToSend?: string) => {
    const content = (textToSend ?? draft).trim();
    if (!content) return;
    onSendMessage(activeRoom.id, content);
    if (!textToSend) setDraft('');
  };

  if (viewMode === 'list') {
    return (
      <div className="flex-1 flex flex-col bg-[#F8F7FC] min-h-0">
        <header className="shrink-0 bg-white px-4 h-[52px] flex items-center justify-between border-b border-[#F0EEF7]">
          <h1 className="text-[16px] font-bold text-[#18181B]">캠퍼스 1:1 채팅</h1>
          <span className="text-[11.5px] font-bold text-[#4A3298] font-num">
            {rooms.length}개의 대화
          </span>
        </header>

        <div className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-2.5">
          {rooms.map((room) => {
            const lastMsg = room.messages[room.messages.length - 1];
            return (
              <button
                key={room.id}
                type="button"
                onClick={() => {
                  onSelectRoom(room.id);
                  setViewMode('room');
                }}
                className="w-full bg-white rounded-[18px] p-3.5 border border-[#ECEAF3] hover:border-[#4A3298] flex items-center gap-3 text-left transition-colors cursor-pointer"
              >
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] text-white font-bold text-[13px] flex items-center justify-center shrink-0">
                  {room.partnerAvatarLabel}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <span className="text-[14px] font-bold text-[#18181B] truncate">
                        {room.partnerName}
                      </span>
                      <span className="px-1.5 py-0.5 rounded-full bg-[#EFEBF9] text-[#4A3298] text-[10px] font-bold whitespace-nowrap">
                        {room.partnerBadge}
                      </span>
                    </div>
                    <span className="text-[10.5px] text-[#8E8EA0] shrink-0 font-num">
                      {lastMsg?.timestamp}
                    </span>
                  </div>
                  <p className="text-[12px] text-[#52525B] truncate mt-1">
                    {lastMsg?.text}
                  </p>
                  <p className="text-[10.5px] font-semibold text-[#4A3298] mt-1 truncate">
                    {room.itemTitle} · {room.itemPrice.toLocaleString('ko-KR')}원
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-[#F5F6FA] relative min-h-0">
      {/* Top Partner Header */}
      <header className="shrink-0 bg-white px-3 py-2 flex items-center justify-between border-b border-[#ECEAF3] z-20">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={() => setViewMode('list')}
            aria-label="채팅 목록 보기"
            className="w-8 h-8 rounded-full flex items-center justify-center text-[#18181B] hover:bg-[#F3F1FA] shrink-0 cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="relative w-9 h-9 rounded-full bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] text-white flex items-center justify-center shrink-0">
            <Send className="w-4 h-4 -rotate-12" />
            <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-[#10B981] border-2 border-white" />
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="text-[13.5px] font-extrabold text-[#18181B] truncate">
                {activeRoom.partnerName}
              </span>
              <span className="px-1.5 py-0.5 rounded-md bg-[#EFEBF9] text-[#4A3298] text-[9.5px] font-bold whitespace-nowrap">
                {activeRoom.partnerBadge}
              </span>
            </div>
            <p className="text-[10.5px] text-[#6E6D7A] font-num flex items-center gap-1">
              <Star className="w-3 h-3 fill-[#F59E0B] text-[#F59E0B]" />
              <span className="font-bold text-[#D97706]">
                {activeRoom.partnerManner.toFixed(1)}
              </span>
              <span>· 응답률 {activeRoom.partnerResponseRate}%</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() =>
              onShowToast('안심번호(0507-XXXX-XXXX)로 학우와 연결을 준비합니다.')
            }
            className="px-2 py-1 rounded-full text-[#059669] hover:bg-[#ECFDF5] text-[11px] font-bold flex items-center gap-1 cursor-pointer"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>안심통화</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('list')}
            aria-label="대화 목록"
            className="w-7 h-7 rounded-full flex items-center justify-center text-[#6E6D7A] hover:bg-[#F3F1FA] cursor-pointer"
          >
            <MoreVertical className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Pinned Product Strip */}
      <div className="shrink-0 bg-white px-3.5 py-2.5 border-b border-[#ECEAF3] flex items-center justify-between gap-2 z-10">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-11 h-11 rounded-[10px] overflow-hidden bg-[#EFEBF9] border border-[#E5E2F2] shrink-0">
            <ProductIllustration
              variant={activeRoom.itemArtwork}
              title={activeRoom.itemTitle}
              customImageUrl={activeRoom.itemCustomImageUrl}
            />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="px-1.5 py-0.5 rounded bg-[#FEF3C7] text-[#B45309] text-[9.5px] font-bold shrink-0">
                거래중
              </span>
              <span className="text-[12.5px] font-bold text-[#18181B] truncate">
                {activeRoom.itemTitle}
              </span>
            </div>
            <div className="flex items-center gap-1.5 mt-0.5 font-num">
              <span className="text-[13.5px] font-extrabold text-[#18181B]">
                {activeRoom.itemPrice.toLocaleString('ko-KR')}원
              </span>
              {activeRoom.itemOriginalPrice && (
                <span className="text-[11px] text-[#A1A1B2] line-through">
                  {activeRoom.itemOriginalPrice.toLocaleString('ko-KR')}원
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setShowScheduleModal(true)}
            className="px-2.5 py-1.5 rounded-[10px] bg-[#F3F4F6] hover:bg-[#E5E7EB] text-[#374151] text-[11px] font-bold whitespace-nowrap cursor-pointer"
          >
            약속변경
          </button>
          <button
            type="button"
            onClick={() => setShowRemitModal(true)}
            className="px-2.5 py-1.5 rounded-[10px] bg-[#FF6B4A] hover:bg-[#F25634] text-white text-[11px] font-bold whitespace-nowrap shadow-xs cursor-pointer"
          >
            송금하기
          </button>
        </div>
      </div>

      {/* Scrollable Chat Body */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-3.5 py-3 space-y-3">
        {/* Campus Safe Zone Alert */}
        <div className="rounded-[16px] bg-[#ECFDF5] border border-[#A7F3D0] p-3 flex items-start gap-2.5">
          <div className="w-7 h-7 rounded-full bg-[#059669] text-white flex items-center justify-center shrink-0 mt-0.5">
            <ShieldAlert className="w-3.5 h-3.5" />
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-[11.5px] font-extrabold text-[#065F46]">
                인하공전 캠퍼스 안심거래 권장구역
              </span>
              <span className="px-1.5 py-0.5 rounded bg-[#D1FAE5] text-[#047857] text-[9.5px] font-bold">
                CCTV 상시녹화
              </span>
            </div>
            <p className="text-[11px] leading-relaxed text-[#047857]">
              안전한 직거래를 위해 <strong>7호관 1층 로비 안심부스</strong> 또는{' '}
              <strong>종합관 스마트 라운지</strong>를 이용해 주세요.
            </p>
          </div>
        </div>

        {/* Timetable Overlap Card */}
        <div className="bg-white rounded-[18px] p-3.5 border border-[#E5E2F5] shadow-xs space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-[#4A3298]" />
              <span className="text-[12.5px] font-extrabold text-[#18181B]">
                판매자와 겹치는 공강 발견!
              </span>
            </div>
            <span className="px-2 py-0.5 rounded-full bg-[#EFEBF9] text-[#4A3298] text-[10px] font-bold whitespace-nowrap">
              2시간 일치
            </span>
          </div>

          <div className="rounded-[12px] bg-[#F8F7FC] p-2.5 space-y-2 border border-[#F0EEF7]">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <span className="text-[12px] font-extrabold text-[#18181B] font-num">
                {activeRoom.overlapWindow}
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#FFFBEB] border border-[#FDE68A] text-[#B45309] text-[10px] font-bold">
                <Zap className="w-3 h-3 fill-current" />
                {activeRoom.recommendedTime}
              </span>
            </div>

            {/* Progress timeline bar */}
            <div className="h-2 rounded-full bg-[#E2E0EC] overflow-hidden flex">
              <div className="w-[28%] bg-transparent" />
              <div className="w-[46%] rounded-full bg-gradient-to-r from-[#4F46E5] to-[#7C3AED]" />
            </div>

            <div className="flex items-center justify-between text-[10px] font-num">
              <span className="text-[#8E8EA0]">{activeRoom.overlapTimeline.beforeLabel}</span>
              <span className="font-bold text-[#4A3298]">
                {activeRoom.overlapTimeline.freeLabel}
              </span>
              <span className="text-[#8E8EA0]">{activeRoom.overlapTimeline.afterLabel}</span>
            </div>
          </div>
        </div>

        {/* Date Divider */}
        <div className="flex justify-center">
          <span className="px-3 py-1 rounded-full bg-[#E5E7EB]/80 text-[#52525B] text-[10.5px] font-semibold">
            2025년 3월 26일 수요일
          </span>
        </div>

        {/* Messages + Appointment Card */}
        <div className="space-y-3">
          {activeRoom.messages.slice(0, 4).map((msg) => (
            <MessageBubble
              key={msg.id}
              msg={msg}
              partnerName={activeRoom.partnerName}
              avatarLabel={activeRoom.partnerAvatarLabel}
            />
          ))}

          {/* Interactive Campus Direct Trade Appointment Card */}
          <div className="bg-white rounded-[18px] p-3.5 border border-[#DDD6FE] shadow-[0_6px_18px_rgba(79,70,229,0.1)] space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#DC2626]" />
                <span className="text-[13px] font-extrabold text-[#18181B]">
                  인하공전 캠퍼스 안심 직거래 약속
                </span>
              </div>
              <span
                className={`px-2 py-0.5 rounded-md text-[10px] font-bold whitespace-nowrap ${
                  activeRoom.appointment.status === 'confirmed'
                    ? 'bg-[#ECFDF5] text-[#059669]'
                    : 'bg-[#FFFBEB] text-[#B45309] border border-[#FDE68A]'
                }`}
              >
                {activeRoom.appointment.status === 'confirmed' ? '약속 확정됨' : '확정 대기'}
              </span>
            </div>

            <div className="rounded-[12px] bg-[#F8F7FC] p-3 space-y-1.5 text-[11.5px]">
              <div className="flex items-start gap-3">
                <span className="w-8 text-[#8E8EA0] shrink-0">장소</span>
                <span className="text-[#18181B] leading-snug">
                  <strong className="font-bold">{activeRoom.appointment.zoneName}</strong>{' '}
                  <span className="text-[#6E6D7A]">{activeRoom.appointment.zoneDetail}</span>
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-8 text-[#8E8EA0] shrink-0">일시</span>
                <span className="font-bold text-[#4F46E5]">
                  {activeRoom.appointment.dateTimeLabel}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-8 text-[#8E8EA0] shrink-0">항목</span>
                <span className="text-[#18181B] font-medium font-num">
                  {activeRoom.itemTitle.split('(')[0].trim()} ·{' '}
                  <strong>{activeRoom.itemPrice.toLocaleString('ko-KR')}원</strong>
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setShowScheduleModal(true)}
                className="h-[38px] rounded-[11px] border border-[#E2E0EC] bg-white hover:bg-[#F8F7FC] text-[#3F3D56] text-[12px] font-bold cursor-pointer"
              >
                시간/장소 조율
              </button>
              <button
                type="button"
                onClick={() => onAcceptAppointment(activeRoom.id)}
                disabled={activeRoom.appointment.status === 'confirmed'}
                className={`h-[38px] rounded-[11px] text-[12px] font-bold flex items-center justify-center gap-1 transition-all cursor-pointer ${
                  activeRoom.appointment.status === 'confirmed'
                    ? 'bg-[#10B981] text-white cursor-default'
                    : 'bg-[#4F46E5] hover:bg-[#4338CA] text-white shadow-xs'
                }`}
              >
                <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                <span>
                  {activeRoom.appointment.status === 'confirmed'
                    ? '약속 확정 완료'
                    : '약속 수락하기'}
                </span>
              </button>
            </div>
          </div>

          {activeRoom.messages.slice(4).map((msg) => (
            <MessageBubble
              key={msg.id}
              msg={msg}
              partnerName={activeRoom.partnerName}
              avatarLabel={activeRoom.partnerAvatarLabel}
            />
          ))}

          <div ref={bottomRef} />
        </div>
      </div>

      {/* Bottom Quick-Reply Chips + Composer */}
      <div className="shrink-0 bg-white border-t border-[#ECEAF3] px-3 pt-2 pb-2.5 space-y-2 z-20">
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {QUICK_REPLIES.map((reply) => (
            <button
              key={reply}
              type="button"
              onClick={() => {
                if (reply.includes('송금')) {
                  setShowRemitModal(true);
                } else {
                  handleSend(reply);
                }
              }}
              className="shrink-0 px-3 py-1.5 rounded-full bg-[#F3F4F6] hover:bg-[#EFEBF9] hover:text-[#4A3298] text-[#3F3D56] text-[11px] font-semibold whitespace-nowrap transition-colors cursor-pointer"
            >
              {reply}
            </button>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex items-center gap-2"
        >
          <button
            type="button"
            onClick={() => setShowScheduleModal(true)}
            aria-label="약속 카드 보내기"
            className="w-9 h-9 rounded-full bg-[#F3F4F6] hover:bg-[#EFEBF9] text-[#52525B] flex items-center justify-center shrink-0 cursor-pointer"
          >
            <Plus className="w-5 h-5" />
          </button>

          <div className="flex-1 flex items-center bg-[#F3F4F6] rounded-full px-3.5 h-[40px]">
            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="메시지를 입력하세요..."
              className="w-full bg-transparent text-[13px] text-[#18181B] placeholder:text-[#9CA3AF] focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setDraft((prev) => `${prev} 😊`)}
              aria-label="이모지 추가"
              className="text-[#6B7280] hover:text-[#4A3298] ml-1.5 cursor-pointer"
            >
              <Smile className="w-5 h-5" />
            </button>
          </div>

          <button
            type="submit"
            aria-label="메시지 전송"
            className="w-9 h-9 rounded-full bg-[#4F46E5] hover:bg-[#4338CA] active:scale-95 text-white flex items-center justify-center shrink-0 shadow-xs transition-transform cursor-pointer"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>

      {/* Reschedule Modal */}
      {showScheduleModal && (
        <div
          className="absolute inset-0 z-40 bg-black/45 backdrop-blur-[1px] flex items-end justify-center"
          onClick={() => setShowScheduleModal(false)}
        >
          <div
            className="w-full bg-white rounded-t-[24px] p-5 space-y-3.5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-[15px] font-bold text-[#18181B]">
              직거래 안심존 및 시간 변경
            </h3>
            <div className="space-y-2">
              <p className="text-[11.5px] font-bold text-[#6E6D7A]">교내 안심존 선택</p>
              <div className="grid grid-cols-2 gap-1.5">
                {CAMPUS_SAFE_ZONES.map((z) => (
                  <button
                    key={z.id}
                    type="button"
                    onClick={() => setEditZoneId(z.id)}
                    className={`p-2 rounded-[10px] border text-[11px] font-bold text-left cursor-pointer ${
                      editZoneId === z.id
                        ? 'border-[#4A3298] bg-[#EFEBF9] text-[#4A3298]'
                        : 'border-[#ECEAF3] text-[#3F3D56]'
                    }`}
                  >
                    {z.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <p className="text-[11.5px] font-bold text-[#6E6D7A]">거래 희망 일시</p>
              <div className="flex flex-wrap gap-1.5">
                {[
                  '내일 수요일 오전 11:30',
                  '오늘 오후 16:00 (수업 직후)',
                  '목요일 오후 14:15',
                ].map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setEditTimeLabel(t)}
                    className={`px-2.5 py-1.5 rounded-full text-[11px] font-bold cursor-pointer ${
                      editTimeLabel === t
                        ? 'bg-[#4A3298] text-white'
                        : 'bg-[#F3F1FA] text-[#52525B]'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex gap-2 pt-1">
              <button
                type="button"
                onClick={() => setShowScheduleModal(false)}
                className="flex-1 h-[42px] rounded-[12px] bg-[#F3F4F6] text-[#374151] text-[13px] font-bold cursor-pointer"
              >
                취소
              </button>
              <button
                type="button"
                onClick={() => {
                  onUpdateAppointment(activeRoom.id, editZoneId, editTimeLabel);
                  setShowScheduleModal(false);
                }}
                className="flex-1 h-[42px] rounded-[12px] bg-[#4A3298] text-white text-[13px] font-bold cursor-pointer"
              >
                약속 변경 저장
              </button>
            </div>
          </div>
        </div>
      )}

      {/* InhaMoney Safe Remittance Modal */}
      {showRemitModal && (
        <div
          className="absolute inset-0 z-40 bg-black/45 backdrop-blur-[1px] flex items-end justify-center"
          onClick={() => setShowRemitModal(false)}
        >
          <div
            className="w-full bg-white rounded-t-[24px] p-5 space-y-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <h3 className="text-[15px] font-bold text-[#18181B]">
                인하머니 안심 에스크로 송금
              </h3>
              <p className="text-[11.5px] text-[#6E6D7A] mt-1">
                현장에서 물품을 직접 확인하고 [구매 확정]을 누르면 판매자에게 정산됩니다.
              </p>
            </div>

            <div className="rounded-[14px] bg-[#F8F7FC] p-3.5 border border-[#ECEAF3] space-y-1.5 text-[12.5px]">
              <div className="flex justify-between">
                <span className="text-[#6E6D7A]">받는 학우</span>
                <span className="font-bold text-[#18181B]">{activeRoom.partnerName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#6E6D7A]">송금 금액</span>
                <span className="font-extrabold text-[#4A3298] font-num">
                  {activeRoom.itemPrice.toLocaleString('ko-KR')}원
                </span>
              </div>
              <div className="flex justify-between pt-1.5 border-t border-[#ECEAF3]">
                <span className="text-[#6E6D7A]">내 인하머니 잔액</span>
                <span className="font-bold text-[#18181B] font-num">
                  {inhaMoneyBalance.toLocaleString('ko-KR')}원
                </span>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setShowRemitModal(false)}
                className="flex-1 h-[44px] rounded-[12px] bg-[#F3F4F6] text-[#374151] text-[13px] font-bold cursor-pointer"
              >
                취소
              </button>
              <button
                type="button"
                onClick={() => {
                  onRemitMoney(activeRoom.id, activeRoom.itemPrice);
                  setShowRemitModal(false);
                }}
                className="flex-1 h-[44px] rounded-[12px] bg-[#FF6B4A] hover:bg-[#F25634] text-white text-[13px] font-bold cursor-pointer"
              >
                안심 송금하기
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

interface MessageBubbleProps {
  msg: ChatRoom['messages'][number];
  partnerName: string;
  avatarLabel: string;
}

const MessageBubble: React.FC<MessageBubbleProps> = ({
  msg,
  partnerName,
  avatarLabel,
}) => {
  if (msg.sender === 'system') {
    return (
      <div className="flex justify-center">
        <span className="px-3 py-1 rounded-full bg-[#EFEBF9] text-[#4A3298] text-[11px] font-bold">
          {msg.text}
        </span>
      </div>
    );
  }

  if (msg.sender === 'buyer') {
    return (
      <div className="flex items-end justify-end gap-1.5">
        <div className="text-right text-[9.5px] text-[#8E8EA0] font-num leading-tight pb-0.5">
          {msg.read && <span className="block font-bold text-[#4F46E5]">읽음</span>}
          <span>{msg.timestamp}</span>
        </div>
        <div className="max-w-[74%] rounded-[16px] rounded-br-[4px] bg-[#4F46E5] text-white px-3.5 py-2.5 text-[12.5px] leading-[1.5] shadow-xs">
          {msg.text}
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-end gap-2">
      <div className="w-7 h-7 rounded-full bg-[#4F46E5] text-white text-[10px] font-bold flex items-center justify-center shrink-0 mb-0.5">
        {avatarLabel}
      </div>
      <div className="max-w-[72%] space-y-1">
        <span className="block text-[10px] font-semibold text-[#6E6D7A] ml-0.5">
          {partnerName}
        </span>
        <div className="rounded-[16px] rounded-bl-[4px] bg-white border border-[#ECEAF3] text-[#18181B] px-3.5 py-2.5 text-[12.5px] leading-[1.5] shadow-xs">
          {msg.text}
        </div>
      </div>
      <span className="text-[9.5px] text-[#8E8EA0] font-num pb-0.5">
        {msg.timestamp}
      </span>
    </div>
  );
};
