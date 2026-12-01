export type ScreenId =
  | 'onboarding'
  | 'home'
  | 'categories'
  | 'detail'
  | 'create'
  | 'chat'
  | 'profile';

export type MainTabId = 'home' | 'categories' | 'create' | 'chat' | 'profile';

export type ItemCategory =
  | '전체'
  | '전공서적'
  | '실습 기자재/공구'
  | '노트북/전자기기'
  | '학과 과잠/의류'
  | '자취/생활용품';

export type ItemStatus = '거래가능' | '예약중' | '거래완료';

export type ArtworkVariant =
  | 'statics-book'
  | 'thermo-book'
  | 'drafting-kit'
  | 'aviation-scarf'
  | 'humidifier'
  | 'ipad-air'
  | 'varsity-jacket'
  | 'calculator'
  | 'custom';

export interface SafeZone {
  id: string;
  name: string;
  badge?: string;
  description: string;
  mapX: number;
  mapY: number;
  cctvActive: boolean;
}

export interface SellerInfo {
  name: string;
  department: string;
  studentYear: string;
  avatarBadge: string;
  tradeCount: number;
  responseRate: number;
  responseTime: string;
  mannerScore: number;
  mannerGrade: string;
}

export interface ProductItem {
  id: string;
  title: string;
  category: Exclude<ItemCategory, '전체'>;
  departmentTag: string;
  badgeTone: 'purple' | 'blue' | 'amber' | 'emerald';
  price: number;
  originalPrice?: number;
  location: string;
  safeZoneId: string;
  timeAgo: string;
  views: number;
  wishes: number;
  chats: number;
  conditionLabel: string;
  isHot?: boolean;
  isFreeOrUrgent?: boolean;
  status: ItemStatus;
  description: string;
  freeTimeNote: string;
  viewingPeersCount: number;
  viewingGroupLabel: string;
  seller: SellerInfo;
  artwork: ArtworkVariant;
  customImageUrl?: string;
  isMine?: boolean;
}

export interface ChatMessage {
  id: string;
  sender: 'seller' | 'buyer' | 'system';
  text: string;
  timestamp: string;
  read?: boolean;
}

export interface AppointmentInfo {
  zoneId: string;
  zoneName: string;
  zoneDetail: string;
  dateTimeLabel: string;
  status: 'pending' | 'confirmed';
}

export interface ChatRoom {
  id: string;
  itemId: string;
  itemTitle: string;
  itemPrice: number;
  itemOriginalPrice?: number;
  itemStatus: ItemStatus;
  itemArtwork: ArtworkVariant;
  itemCustomImageUrl?: string;
  partnerName: string;
  partnerBadge: string;
  partnerAvatarLabel: string;
  partnerManner: number;
  partnerResponseRate: number;
  overlapWindow: string;
  recommendedTime: string;
  overlapTimeline: {
    beforeLabel: string;
    freeLabel: string;
    afterLabel: string;
  };
  appointment: AppointmentInfo;
  messages: ChatMessage[];
  unreadCount: number;
}

export interface StudentUser {
  name: string;
  email: string;
  studentId: string;
  department: string;
  yearLabel: string;
  mannerScore: number;
  mannerGrade: string;
  savedMoney: number;
  inhaMoneyBalance: number;
  completedTrades: number;
  preferredZoneId: string;
  freePeriods: {
    day: string;
    slots: string[];
  }[];
}
