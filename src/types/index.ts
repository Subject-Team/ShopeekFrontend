export interface User {
  id: string;
  email: string;
  full_name: string;
  phone?: string | null;
  role: string;
  created_at: string;
  subscription_expires_at?: string | null;
  is_subscription_active?: boolean;
  is_infinite_subscription?: boolean;
  remaining_days?: number | null;
  plan_key?: string | null;
  subscription_status?: string;
  email_verified?: boolean;
  phone_verified?: boolean;
  has_password?: boolean;
  is_read_only?: boolean;
  restriction_reasons?: string[];
}

export interface StoredAccount {
  user: User;
  token: string;
  refreshToken?: string | null;
  webSessionId?: string | null;
  lastActiveAt: number;
}

export interface DataImportResult {
  message: string;
  imported_transactions: number;
  imported_customers: number;
  imported_interactions: number;
  business_profile_updated: boolean;
}

export interface AuthTokenResponse {
  access_token: string;
  refresh_token?: string | null;
  token_type: string;
  user: User;
  web_session_id?: string | null;
}

export interface LoginPayload {
  phone: string;
  password: string;
  turnstile_token?: string;
  device_id?: string;
  device_label?: string;
}

export interface OtpSendPayload {
  phone: string;
  turnstile_token?: string;
}

export interface OtpSendResponse {
  sent: boolean;
  message_id?: number | null;
  registered: boolean;
  is_deleted?: boolean;
}

export interface OtpVerifyPayload {
  phone: string;
  code: string;
  turnstile_token?: string;
  device_id?: string;
  device_label?: string;
}

export interface OtpVerifyResponse {
  phone: string;
  verified: boolean;
  message: string;
  registered: boolean;
  is_deleted?: boolean;
  access_token?: string | null;
  refresh_token?: string | null;
  user?: User;
  web_session_id?: string | null;
}

export interface PasswordResetConfirmPayload {
  phone: string;
  code: string;
  new_password: string;
  confirm_new_password: string;
}

export interface PasswordResetConfirmResponse {
  message: string;
  other_sessions_count: number;
}

export interface DeleteAccountResponse {
  message: string;
  deleted_at: string;
  purge_at: string;
}

export interface RegisterWithPhonePayload {
  phone: string;
  code: string;
  full_name: string;
  turnstile_token?: string;
  device_id?: string;
  device_label?: string;
}

export interface KPISummary {
  total_revenue: number;
  revenue_change_percentage: number;
  revenue_change_absolute: number;
  order_count: number;
  order_count_change_percentage: number;
  average_order_value: number;
  aov_change_percentage: number;
  total_customers: number;
  customer_count_change_percentage: number;
  revenue_forecast?: number | null;
  order_count_forecast?: number | null;
  aov_forecast?: number | null;
  customer_count_forecast?: number | null;
}

export interface RevenuePoint {
  date: string;
  revenue: number | null;
  orders: number;
  forecast_revenue?: number | null;
}

export interface TrendMetricPoint {
  date: string;
  revenue: number | null;
  orders: number;
  aov: number;
  unique_customers: number;
  prev_date?: string | null;
  prev_revenue?: number | null;
  prev_orders?: number | null;
  prev_aov?: number | null;
  prev_unique_customers?: number | null;
  forecast_revenue?: number | null;
}

export interface DayOfWeekDistribution {
  day_index: number;
  day_name: string;
  revenue: number;
  orders: number;
  revenue_percentage: number;
}

export interface TopProductBreakdown {
  name: string;
  revenue: number;
  units: number;
  share_percentage: number;
}

export interface CustomerTypeMetrics {
  new_customers_revenue: number;
  new_customers_orders: number;
  returning_customers_revenue: number;
  returning_customers_orders: number;
  new_customers_share: number;
  returning_customers_share: number;
}

export interface AdvancedAnalyticsOverview {
  kpi: KPISummary;
  trend: TrendMetricPoint[];
  day_of_week: DayOfWeekDistribution[];
  top_products: TopProductBreakdown[];
  customer_breakdown: CustomerTypeMetrics;
  smart_insight: string;
}


export interface Interaction {
  id: string;
  customer_id: string;
  interaction_type: 'NOTE' | 'CALL' | 'EMAIL';
  content: string;
  timestamp: string;
}

export interface Customer {
  id: string;
  user_id: string;
  name: string;
  email?: string;
  phone?: string;
  address?: string;
  total_lifetime_value: number;
  created_at: string;
  interactions_count: number;
  transactions_count: number;
  interactions?: Interaction[];
}

export interface AIAdvisory {
  id: string;
  user_id: string;
  has_recommendation: boolean;
  summary: string;
  recommendation_text: string;
  trigger_type: string;
  generated_at?: string;
}

export interface AdvisoryTriggerResult {
  advisory: { success: boolean; message: string };
  forecast: { success: boolean; count: number };
}

export interface ChatMessage {
  id: string;
  session_id: string;
  sender: 'USER' | 'ASSISTANT';
  message_content: string;
  created_at: string;
}

export interface ChatSessionSummary {
  session_id: string;
  title: string | null;
  message_count: number;
  last_message_at: string;
}

export interface WebSession {
  id: string;
  device_id: string;
  device_label: string;
  user_agent?: string | null;
  ip?: string | null;
  login_at: string;
  last_seen_at: string;
}

export interface TelegramSession {
  id: string;
  telegram_chat_id: string;
  created_at: string;
}

export interface BusinessLinkItem {
  id?: string;
  type: 'website' | 'telegram' | 'instagram' | 'other';
  url: string;
}

export interface BusinessProfile {
  id?: string | null;
  user_id?: string | null;
  category: string | null;
  category_other: string | null;
  monthly_orders: number | null;
  monthly_revenue: number | null;
  business_type: 'goods' | 'services' | null;
  is_b2b: boolean;
  links: BusinessLinkItem[];
  is_completed: boolean;
  created_at?: string | null;
  updated_at?: string | null;
}

export interface BusinessProfileUpdatePayload {
  category: string | null;
  category_other: string | null;
  monthly_orders: number | null;
  monthly_revenue: number | null;
  business_type: 'goods' | 'services' | null;
  is_b2b: boolean;
  links: BusinessLinkItem[];
}

export interface SettingsData {
  profile: User;
  web_sessions: WebSession[];
  telegram_sessions: TelegramSession[];
  business_profile?: BusinessProfile | null;
}

export interface SetPasswordPayload {
  new_password: string;
  confirm_new_password: string;
}

export interface ChangePasswordPayload {
  current_password: string;
  new_password: string;
  confirm_new_password: string;
}

export interface ChangePasswordResponse {
  message: string;
  access_token?: string | null;
  refresh_token?: string | null;
}

export interface UserProfileUpdatePayload {
  full_name?: string;
  email?: string;
  phone?: string;
  phone_code?: string;
}

export interface PhoneOtpSendPayload {
  phone: string;
}

export interface PhoneOtpSendResponse {
  sent: boolean;
  message: string;
}

export interface PhoneOtpVerifyPayload {
  phone: string;
  code: string;
}

export interface SalesSuggestions {
  products: { last: string | null; top3: string[]; names: string[] };
  customers: {
    last: string | null;
    top3: string[];
    items: { id: string; name: string; email?: string | null }[]
  };
}

export interface CreateInvoicePayload {
  product_name: string;
  customer_name: string;
  customer_email?: string;
  total_amount: number; // thousand-toman; server multiplies by 1000
  transaction_date?: string; // 'today' | 'yesterday' | yyyy-mm-dd
}

export interface InvoiceResult {
  transaction_reference: string;
  product_name: string;
  customer_name: string;
  customer_email?: string | null;
  total_amount: number;
  transaction_date: string;
}

// --- Invoice listing (dashboard invoices tab + customer modal tab) ---

export interface InvoiceListItem {
  id: string;
  transaction_reference: string;
  product_name?: string | null;
  customer_id?: string | null;
  customer_name?: string | null;
  total_amount: number;
  currency: string;
  transaction_date?: string | null;
  created_at?: string | null;
}

export interface InvoicesResponse {
  items: InvoiceListItem[];
  total: number;
  limit: number;
  offset: number;
}

export interface FetchInvoicesParams {
  limit?: number;
  offset?: number;
  customerId?: string;
  search?: string;
  startDate?: string; // 'YYYY-MM-DD' inclusive, empty = unbounded
  endDate?: string; // 'YYYY-MM-DD' inclusive, empty = unbounded
}

// --- Billing overview (Plan & Payment page) ---

export interface BillingPlan {
  key: string | null;
  name_fa: string | null;
  status: string;
  is_exempt: boolean;
  remaining_days: number | null;
  next_payment_due: string | null;
  current_period_started_at: string | null;
}

export interface BillingWallet {
  monthly_balance: number;
  purchased_balance: number;
  pending_session_charge: number;
  pending_account_charge: number;
}

export interface BillingUsage {
  feature_key: string;
  used: number;
  limit: number | null;
  remaining?: number | null;
  payg_cost?: number | null;
}

export interface CreditAlertPrefs {
  suppressed_sites: string[];
}

export interface CreditAlertPrefsUpdatePayload {
  suppressed_sites: string[];
}

export interface BillingCreditTransaction {
  amount: number;
  source: string;
  feature_key: string | null;
  ref: string | null;
  created_at: string;
}

export interface BillingStats {
  total_granted: number;
  total_spent: number;
  spend_by_feature: Record<string, number>;
}

export interface BillingOverview {
  plan: BillingPlan;
  wallet: BillingWallet | null;
  usage: BillingUsage[];
  ledger: BillingCreditTransaction[];
  stats: BillingStats;
}

// --- Admin per-user billing panel ---

export interface AdminPayment {
  id: number;
  user_id: string;
  plan_key: string;
  duration_months: number;
  amount_toman: number;
  recorded_by: string;
  note: string | null;
  created_at: string;
}

export interface AdminUserBilling {
  billing: BillingOverview;
  payments: AdminPayment[];
}

export interface AdminPaymentPayload {
  plan_key: string;
  duration_months: number;
  amount_toman: number;
  note?: string | null;
}

export interface AdminCreditsGrantPayload {
  amount: number;
  note?: string | null;
}

export interface AdminWalletAdjustPayload {
  monthly_balance: number;
  purchased_balance: number;
}

export interface AdminCreditsGrantResult {
  amount: number;
  monthly_balance: number;
  purchased_balance: number;
}

export interface AdminWalletAdjustResult {
  monthly_balance: number;
  purchased_balance: number;
}

export interface AdminPlanItem {
  key: string;
  name_fa: string;
  is_active: boolean;
}

// --- Public plans comparison page ---

export interface PublicPlanPrice {
  duration_months: number;
  price_toman: number;
}

export interface PublicPlanFeature {
  feature_key: string;
  enabled: boolean;
  limit_value: number | null;
  payg_cost: number | null;
}

export interface PublicPlan {
  key: string;
  name_fa: string;
  sort_order: number;
  monthly_credit_grant: number;
  prices: PublicPlanPrice[];
  features: PublicPlanFeature[];
}

export interface PublicPlansConfig {
  free_pro_mode: boolean;
  free_pro_months: number;
  free_pro_label_fa: string;
}

// --- Smart scheduling preferences (settings) ---

export interface SchedulePrefs {
  predefined_slots: string[];
  can_customize: boolean;
  max_slots: number | null;
  slots: string[] | null;
}

export interface SchedulePrefsUpdatePayload {
  slots?: string[] | null;
}

// --- User Feedback ---

export type FeedbackType = 'bug_report' | 'feature_request' | 'improvement';
export type FeedbackStatus = 'pending' | 'reviewed' | 'rewarded' | 'closed';

export interface CreateFeedbackPayload {
  type: FeedbackType;
  title: string;
  description: string;
  page_url?: string;
  screenshot_data?: string;
}

export interface UserFeedback {
  id: string;
  user_id?: string | null;
  type: FeedbackType;
  title: string;
  description: string;
  page_url?: string | null;
  screenshot_data?: string | null;
  status: FeedbackStatus;
  reward_amount: number;
  admin_notes?: string | null;
  created_at: string;
  updated_at: string;
}

export * from './campaign';

