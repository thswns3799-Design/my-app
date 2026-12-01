import { useMemo, useState } from 'react';
import { BottomNav } from './components/BottomNav';
import { PhoneFrame } from './components/PhoneFrame';
import {
  CAMPUS_SAFE_ZONES,
  INITIAL_CHAT_ROOMS,
  INITIAL_ITEMS,
  INITIAL_USER,
} from './data/mockData';
import { CategoryScreen } from './screens/CategoryScreen';
import { ChatScreen } from './screens/ChatScreen';
import { CreateListingScreen } from './screens/CreateListingScreen';
import { HomeFeedScreen } from './screens/HomeFeedScreen';
import { ItemDetailScreen } from './screens/ItemDetailScreen';
import { OnboardingScreen } from './screens/OnboardingScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import type {
  ChatRoom,
  ItemCategory,
  MainTabId,
  ProductItem,
  ScreenId,
  StudentUser,
} from './types/market';

export default function App() {
  const [screen, setScreen] = useState<ScreenId>('onboarding');
  const [user, setUser] = useState<StudentUser>(INITIAL_USER);
  const [items, setItems] = useState<ProductItem[]>(INITIAL_ITEMS);
  const [wishedIds, setWishedIds] = useState<string[]>(['item-statics', 'item-scarf']);
  const [selectedCategory, setSelectedCategory] = useState<ItemCategory>('전체');
  const [selectedItemId, setSelectedItemId] = useState<string>(INITIAL_ITEMS[0].id);
  const [chatRooms, setChatRooms] = useState<ChatRoom[]>(INITIAL_CHAT_ROOMS);
  const [activeRoomId, setActiveRoomId] = useState<string>(INITIAL_CHAT_ROOMS[0].id);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2600);
  };

  const handleAuthComplete = (email: string) => {
    const cleanEmail = email || '202312045@itc.ac.kr';
    const localId = cleanEmail.split('@')[0] || '202312045';
    setUser((prev) => ({
      ...prev,
      email: cleanEmail,
      studentId: localId,
    }));
    setScreen('home');
    showToast(`${cleanEmail} 재학생 인증으로 로그인되었습니다.`);
  };

  const handleSkipOnboarding = () => {
    handleAuthComplete('202312045@itc.ac.kr');
  };

  const handleToggleWish = (itemId: string) => {
    setWishedIds((prev) => {
      const exists = prev.includes(itemId);
      if (exists) {
        return prev.filter((id) => id !== itemId);
      }
      showToast('관심 목록에 추가되었습니다.');
      return [...prev, itemId];
    });
  };

  const handleOpenItemDetail = (item: ProductItem) => {
    setSelectedItemId(item.id);
    setScreen('detail');
  };

  const handleSubmitNewItem = (newItem: ProductItem) => {
    setItems((prev) => [newItem, ...prev]);
    setSelectedCategory('전체');
    setScreen('home');
    showToast('인하공전 마켓에 새 물품이 등록되었습니다!');
  };

  const handleReserveTrade = (
    item: ProductItem,
    safeZoneId: string,
    timeNote: string,
  ) => {
    const chosenZone =
      CAMPUS_SAFE_ZONES.find((z) => z.id === safeZoneId) ?? CAMPUS_SAFE_ZONES[0];
    const cleanTime = timeNote.split('(')[0]?.trim() || '내일 수요일 오전 11:30';

    const existing = chatRooms.find((r) => r.itemId === item.id);
    if (existing) {
      setChatRooms((prev) =>
        prev.map((r) =>
          r.id === existing.id
            ? {
                ...r,
                appointment: {
                  zoneId: chosenZone.id,
                  zoneName: chosenZone.name,
                  zoneDetail: `(${chosenZone.description.split('·')[0].trim()})`,
                  dateTimeLabel: cleanTime,
                  status: 'pending',
                },
              }
            : r,
        ),
      );
      setActiveRoomId(existing.id);
      setScreen('chat');
      showToast(`${chosenZone.name} 안심 직거래 예약이 채팅에 연결되었습니다.`);
      return;
    }

    const newRoomId = `chat-${item.id}`;
    const newRoom: ChatRoom = {
      id: newRoomId,
      itemId: item.id,
      itemTitle: item.title,
      itemPrice: item.price,
      itemOriginalPrice: item.originalPrice,
      itemStatus: item.status,
      itemArtwork: item.artwork,
      itemCustomImageUrl: item.customImageUrl,
      partnerName: item.seller.name,
      partnerBadge: `${item.seller.department.replace('공학과', '')} ${item.seller.studentYear}`,
      partnerAvatarLabel: item.seller.avatarBadge,
      partnerManner: item.seller.mannerScore,
      partnerResponseRate: item.seller.responseRate,
      overlapWindow: '내일(수) 11:00 ~ 13:00',
      recommendedTime: '추천 거래 시간: 11:30 (수업 직후)',
      overlapTimeline: {
        beforeLabel: '10:00 2교시',
        freeLabel: '11:00 ~ 13:00 공강',
        afterLabel: '14:00 5교시',
      },
      appointment: {
        zoneId: chosenZone.id,
        zoneName: chosenZone.name,
        zoneDetail: `(${chosenZone.description.split('·')[0].trim()})`,
        dateTimeLabel: cleanTime,
        status: 'pending',
      },
      unreadCount: 0,
      messages: [
        {
          id: `m-${Date.now()}-1`,
          sender: 'seller',
          text: `안녕하세요 학우님! [${item.title}] 문의주셨네요. ${chosenZone.name}에서 직거래 가능합니다 :)`,
          timestamp: '방금',
        },
        {
          id: `m-${Date.now()}-2`,
          sender: 'buyer',
          text: `안녕하세요! ${cleanTime}에 ${chosenZone.name}에서 직거래 예약 요청드려요.`,
          timestamp: '방금',
          read: true,
        },
      ],
    };

    setChatRooms((prev) => [newRoom, ...prev]);
    setActiveRoomId(newRoomId);
    setScreen('chat');
    showToast('공강 안전거래 예약 카드가 생성되었습니다.');
  };

  const handleSendMessage = (roomId: string, text: string) => {
    const now = new Date();
    const hh = now.getHours().toString().padStart(2, '0');
    const mm = now.getMinutes().toString().padStart(2, '0');

    setChatRooms((prev) =>
      prev.map((r) =>
        r.id === roomId
          ? {
              ...r,
              unreadCount: 0,
              messages: [
                ...r.messages,
                {
                  id: `msg-${Date.now()}`,
                  sender: 'buyer',
                  text,
                  timestamp: `${hh}:${mm}`,
                  read: true,
                },
              ],
            }
          : r,
      ),
    );
  };

  const handleAcceptAppointment = (roomId: string) => {
    setChatRooms((prev) =>
      prev.map((r) =>
        r.id === roomId
          ? {
              ...r,
              appointment: {
                ...r.appointment,
                status: 'confirmed',
              },
              messages: [
                ...r.messages,
                {
                  id: `sys-${Date.now()}`,
                  sender: 'system',
                  text: `✓ ${r.appointment.dateTimeLabel} · ${r.appointment.zoneName} 직거래 약속이 확정되었습니다`,
                  timestamp: '방금',
                },
              ],
            }
          : r,
      ),
    );
    showToast('캠퍼스 안심 직거래 약속이 확정되어 시간표에 등록되었습니다!');
  };

  const handleUpdateAppointment = (
    roomId: string,
    zoneId: string,
    dateTimeLabel: string,
  ) => {
    const zone = CAMPUS_SAFE_ZONES.find((z) => z.id === zoneId) ?? CAMPUS_SAFE_ZONES[0];
    setChatRooms((prev) =>
      prev.map((r) =>
        r.id === roomId
          ? {
              ...r,
              appointment: {
                zoneId: zone.id,
                zoneName: zone.name,
                zoneDetail: `(${zone.description.split('·')[0].trim()})`,
                dateTimeLabel,
                status: 'pending',
              },
              messages: [
                ...r.messages,
                {
                  id: `sys-${Date.now()}`,
                  sender: 'system',
                  text: `약속 장소/시간이 [${zone.name} · ${dateTimeLabel}]으로 변경되었습니다`,
                  timestamp: '방금',
                },
              ],
            }
          : r,
      ),
    );
    showToast('직거래 약속 장소와 시간이 변경되었습니다.');
  };

  const handleRemitMoney = (roomId: string, amount: number) => {
    if (user.inhaMoneyBalance < amount) {
      showToast('인하머니 잔액이 부족합니다. 마이페이지에서 충전해 주세요.');
      return;
    }
    setUser((prev) => ({
      ...prev,
      inhaMoneyBalance: prev.inhaMoneyBalance - amount,
    }));
    setChatRooms((prev) =>
      prev.map((r) =>
        r.id === roomId
          ? {
              ...r,
              messages: [
                ...r.messages,
                {
                  id: `sys-${Date.now()}`,
                  sender: 'system',
                  text: `💸 인하머니 ${amount.toLocaleString('ko-KR')}원 안심 에스크로 송금이 완료되었습니다`,
                  timestamp: '방금',
                },
              ],
            }
          : r,
      ),
    );
    showToast(`${amount.toLocaleString('ko-KR')}원 안심 송금이 완료되었습니다.`);
  };

  const handleSelectBottomTab = (tab: MainTabId) => {
    if (tab === 'chat') {
      setChatRooms((prev) => prev.map((r) => ({ ...r, unreadCount: 0 })));
    }
    setScreen(tab);
  };

  const selectedItem =
    items.find((it) => it.id === selectedItemId) ?? items[0];

  const totalUnreadChat = useMemo(
    () => chatRooms.reduce((sum, r) => sum + r.unreadCount, 0),
    [chatRooms],
  );

  const showBottomNav =
    screen === 'home' ||
    screen === 'categories' ||
    screen === 'create' ||
    screen === 'chat' ||
    screen === 'profile';

  const activeBottomTab: MainTabId =
    screen === 'categories' ||
    screen === 'create' ||
    screen === 'chat' ||
    screen === 'profile'
      ? screen
      : 'home';

  return (
    <PhoneFrame statusBarTone="light">
      {screen === 'onboarding' && (
        <OnboardingScreen
          onAuthSuccess={handleAuthComplete}
          onSkip={handleSkipOnboarding}
        />
      )}

      {screen === 'home' && (
        <HomeFeedScreen
          items={items}
          wishedIds={wishedIds}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          onToggleWish={handleToggleWish}
          onSelectItem={handleOpenItemDetail}
          onOpenCreate={() => setScreen('create')}
          onOpenProfile={() => setScreen('profile')}
        />
      )}

      {screen === 'categories' && (
        <CategoryScreen
          onPickCategory={(cat) => {
            setSelectedCategory(cat);
            setScreen('home');
          }}
        />
      )}

      {screen === 'detail' && selectedItem && (
        <ItemDetailScreen
          item={selectedItem}
          isWished={wishedIds.includes(selectedItem.id)}
          onToggleWish={handleToggleWish}
          onBack={() => setScreen('home')}
          onOpenProfile={() => setScreen('profile')}
          onReserveTrade={handleReserveTrade}
          onShowToast={showToast}
        />
      )}

      {screen === 'create' && (
        <CreateListingScreen
          user={user}
          onBack={() => setScreen('home')}
          onSubmitItem={handleSubmitNewItem}
          onShowToast={showToast}
        />
      )}

      {screen === 'chat' && (
        <ChatScreen
          rooms={chatRooms}
          activeRoomId={activeRoomId}
          inhaMoneyBalance={user.inhaMoneyBalance}
          onSelectRoom={setActiveRoomId}
          onSendMessage={handleSendMessage}
          onAcceptAppointment={handleAcceptAppointment}
          onUpdateAppointment={handleUpdateAppointment}
          onRemitMoney={handleRemitMoney}
          onShowToast={showToast}
        />
      )}

      {screen === 'profile' && (
        <ProfileScreen
          user={user}
          items={items}
          wishedIds={wishedIds}
          onSelectItem={handleOpenItemDetail}
          onChargeInhaMoney={(amt) => {
            setUser((prev) => ({
              ...prev,
              inhaMoneyBalance: prev.inhaMoneyBalance + amt,
            }));
            showToast(`인하머니 ${amt.toLocaleString('ko-KR')}원이 충전되었습니다.`);
          }}
          onChangePreferredZone={(zoneId) => {
            setUser((prev) => ({ ...prev, preferredZoneId: zoneId }));
            showToast('선호 교내 안심거래 구역이 변경되었습니다.');
          }}
          onLogout={() => {
            setScreen('onboarding');
            showToast('안전하게 로그아웃되었습니다.');
          }}
          onShowToast={showToast}
        />
      )}

      {showBottomNav && (
        <BottomNav
          activeTab={activeBottomTab}
          unreadChatCount={totalUnreadChat}
          onSelectTab={handleSelectBottomTab}
        />
      )}

      {/* Non-blocking Toast Banner */}
      {toastMessage && (
        <div
          role="status"
          className="pointer-events-none absolute top-14 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-[340px]"
        >
          <div className="rounded-full bg-[#1E1B2E]/92 backdrop-blur-md text-white text-[12px] font-semibold px-4 py-2.5 text-center shadow-lg">
            {toastMessage}
          </div>
        </div>
      )}
    </PhoneFrame>
  );
}
