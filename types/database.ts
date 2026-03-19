export type UserRole = 'client' | 'provider' | 'both';
export type KycStatus = 'none' | 'pending' | 'verified' | 'rejected';
export type BookingStatus =
  | 'pending'
  | 'accepted'
  | 'in_progress'
  | 'completed'
  | 'cancelled'
  | 'disputed';
export type TransactionStatus =
  | 'pending'
  | 'held'
  | 'released'
  | 'refunded'
  | 'disputed';
export type DisputeStatus = 'open' | 'under_review' | 'resolved' | 'escalated';
export type PriceType = 'fixed' | 'hourly' | 'quote';
export type MessageType = 'text' | 'image' | 'system';

export interface Profile {
  id: string;
  email: string;
  full_name: string;
  avatar_url: string | null;
  phone: string | null;
  role: UserRole;
  bio: string | null;
  rating_score: number;
  total_reviews: number;
  bayesian_score: number;
  kyc_status: KycStatus;
  latitude: number | null;
  longitude: number | null;
  address: string | null;
  is_available: boolean;
  created_at: string;
  updated_at: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  description: string | null;
  sort_order: number;
}

export interface Service {
  id: string;
  provider_id: string;
  category_id: string;
  title: string;
  description: string;
  price: number;
  price_type: PriceType;
  images: string[];
  is_active: boolean;
  created_at: string;
  provider?: Profile;
  category?: Category;
}

export interface Booking {
  id: string;
  client_id: string;
  provider_id: string;
  service_id: string;
  status: BookingStatus;
  price_agreed: number;
  notes: string | null;
  scheduled_at: string | null;
  started_at: string | null;
  completed_at: string | null;
  created_at: string;
  client?: Profile;
  provider?: Profile;
  service?: Service;
  transaction?: Transaction;
}

export interface Transaction {
  id: string;
  booking_id: string;
  amount: number;
  platform_fee: number;
  provider_payout: number;
  status: TransactionStatus;
  payment_method: string | null;
  payment_reference: string | null;
  created_at: string;
  updated_at: string;
}

export interface Review {
  id: string;
  booking_id: string;
  reviewer_id: string;
  reviewee_id: string;
  rating: number;
  comment: string | null;
  created_at: string;
  reviewer?: Profile;
}

export interface Conversation {
  id: string;
  booking_id: string | null;
  participant_ids: string[];
  last_message: string | null;
  last_message_at: string | null;
  created_at: string;
  other_participant?: Profile;
  unread_count?: number;
}

export interface Message {
  id: string;
  conversation_id: string;
  sender_id: string;
  content: string;
  type: MessageType;
  read_at: string | null;
  created_at: string;
  sender?: Profile;
}

export interface Dispute {
  id: string;
  booking_id: string;
  filed_by: string;
  reason: string;
  description: string;
  evidence_urls: string[];
  status: DisputeStatus;
  resolution: string | null;
  created_at: string;
  resolved_at: string | null;
  booking?: Booking;
}

export interface KycDocument {
  id: string;
  user_id: string;
  document_type: string;
  document_url: string;
  selfie_url: string | null;
  status: KycStatus;
  verified_at: string | null;
  created_at: string;
}
