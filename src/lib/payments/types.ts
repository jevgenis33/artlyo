export type SellerType = "private" | "business";

export type OrderStatus =
  | "pending"
  | "expired"
  | "paid"
  | "shipped"
  | "releasing"
  | "completed"
  | "refunding"
  | "refunded";

export type OrderIssue = "problem" | "withdrawal" | "dispute" | "payout_failed";

export interface ShippingAddress {
  name?: string;
  line1?: string | null;
  line2?: string | null;
  city?: string | null;
  state?: string | null;
  postal_code?: string | null;
  country?: string | null;
}

/** Amounts are in cents. */
export interface OrderRow {
  id: string;
  number: number;
  token: string;
  livemode: boolean;
  locale: string;
  status: OrderStatus;
  artwork_id: string | null;
  artwork_title: string;
  artist_id: string | null;
  artist_name: string;
  seller_type: SellerType;
  seller_details: string;
  stripe_account_id: string;
  item_amount: number;
  shipping_amount: number;
  commission_amount: number;
  artist_amount: number;
  total_amount: number;
  stripe_session_id: string | null;
  payment_intent_id: string | null;
  charge_id: string | null;
  transfer_id: string | null;
  attempts: number;
  buyer_name: string;
  buyer_email: string;
  buyer_phone: string;
  shipping_address: ShippingAddress | null;
  carrier: string;
  tracking: string;
  issue: OrderIssue | null;
  issue_message: string;
  issue_at: string | null;
  created_at: string;
  expires_at: string;
  paid_at: string | null;
  shipped_at: string | null;
  delivered_at: string | null;
  release_at: string | null;
  completed_at: string | null;
  refunded_at: string | null;
}

export interface SellerAccountRow {
  artist_id: string;
  livemode: boolean;
  stripe_account_id: string;
  ready: boolean;
  locale: string;
}
