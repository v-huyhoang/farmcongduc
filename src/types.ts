export type FeedItemType = 'merit' | 'karma' | 'repentance' | 'event';

export interface FeedItem {
  id: string;
  type: FeedItemType;
  author: string;
  avatar?: string;
  actionText: string;
  timestampText: string;
  pointsText: string;
  pointsValue: number; // positive or negative
  quoteText?: string;
  confirmLabel?: string;
  isConfirmed?: boolean;
  isRejected?: boolean;
  likesCount?: number;
  hasLiked?: boolean;
  hasVoted?: boolean;
  imageSrc?: string;
  imageAlt?: string;
  isEvent?: boolean;
  progressText?: string;
  progressPct?: number;
  minutesLeft?: number;
}

export interface LeaderboardEntry {
  rank: number;
  name: string;
  title: string;
  points: number;
  avatar: string;
  avatarAlt: string;
  isKarmaWarning?: boolean;
  quote?: string;
}

export interface ShopItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  imageAlt: string;
  category: 'drink' | 'item' | 'privilege' | 'limited';
  tag?: string;
}

export interface RedemptionRecord {
  id: string;
  itemName: string;
  itemIcon: string;
  dateText: string;
  priceText: string;
  status: 'received' | 'pending';
}
