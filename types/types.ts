// types/types.ts

export interface User {
  id: number;         // from PostgreSQL auto-increment
  name?: string;      // optional, since you only insert email now
  email: string;
}

export interface AffiliateLink {
  id: number;         // from DB
  original_url: string;
  short_code: string;
  user_id: number;
  clicks: number;
  created_at?: Date;  // timestamp from DB (optional)
}

export interface LoginResponse {
  token: string;
  user: User;
}

export interface QwenResponse {
  message: string;    // AI recommendation HTML text
}
