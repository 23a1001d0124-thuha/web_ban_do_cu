export type CategoryType = 'technology' | 'educational' | 'household' | 'transport' | 'other';
export type ConditionType = 'new' | 'like_new' | 'good' | 'used';

export interface AiEvaluation {
  isPriceReasonable: boolean;
  estimatedMarketPrice: number;
  aiComments: string;
  schoolSuitabilityScore: number; // 0 to 100
  tags: string[];
}

export interface Item {
  id: string;
  title: string;
  description: string;
  price: number;
  originalPrice: number;
  category: CategoryType;
  condition: ConditionType;
  image: string;
  creatorId: string;
  creatorName: string;
  creatorAvatar: string;
  isVerifiedCreator: boolean;
  createdAt: string;
  aiEvaluation: AiEvaluation | null;
}

export interface StudentInfo {
  university: string;
  studentId: string;
  verifiedAt: string;
  fullName: string;
}

export interface UserProfile {
  id: string;
  name: string;
  avatar: string;
  email: string;
  role: 'student';
  isVerifiedStudent: boolean;
  studentInfo: StudentInfo | null;
  ratings: number;
  listingsCount: number;
}

export interface Message {
  id: string;
  senderId: string;
  text: string;
  createdAt: string;
  aiGuardAlert: string | null;
}

export interface Chat {
  id: string;
  itemId: string;
  itemTitle: string;
  itemPrice: number;
  itemImage: string;
  buyerId: string;
  buyerName: string;
  sellerId: string;
  sellerName: string;
  messages: Message[];
  createdAt: string;
  lastMessageText: string;
}

export interface WantedItem {
  id: string;
  title: string;
  description: string;
  budgetMin: number;
  budgetMax: number;
  category: CategoryType;
  studentId: string;
  studentName: string;
  isVerifiedStudent: boolean;
  createdAt: string;
}

export interface CoBuyItem {
  id: string;
  title: string;
  description: string;
  price: number;
  originalPrice: number;
  discountPrice: number;
  targetMembers: number;
  currentMembers: number;
  joinedUserIds: string[];
  category: CategoryType;
  creatorName: string;
  creatorAvatar: string;
  image: string;
  createdAt: string;
  status: "active" | "completed";
}

export interface MatchResult {
  id: string;
  buyerName: string;
  buyerAvatar: string;
  buyerId: string;
  sellerName: string;
  sellerAvatar: string;
  sellerId: string;
  wantedItemTitle: string;
  wantedItemDesc: string;
  sellingItemId?: string;
  sellingItemTitle: string;
  sellingItemImage: string;
  sellingItemPrice: number;
  category: CategoryType;
  matchScore: number;
  aiReason: string;
}

