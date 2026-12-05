// Minimal typed Supabase public schema for the Dyasse initial migration.
// Replace with generated Supabase types after creating the live database.
type Table = {
  Row: Record<string, any>
  Insert: Record<string, any>
  Update: Record<string, any>
  Relationships: []
}
export type Database = {
  public: {
    Tables: {
      products: Table
      product_asset_intake: Table
      admin_users: Table
      qa_audits: Table
      newsletter_subscribers: Table
      checkout_clicks: Table
      marketing_funnel_events: Table
      gumroad_sales: Table
      gumroad_transfer_jobs: Table
      paypal_orders: Table
      customer_profiles: Table
      support_conversations: Table
      support_messages: Table
      product_reviews: Table
      customer_favorites: Table
      customer_offer_preferences: Table
      academy_enrollments: Table
      academy_progress: Table
      paypal_cart_orders: Table
      paypal_cart_order_items: Table
    }
    Views: Record<string, never>
    Functions: Record<string, never>
    Enums: Record<string, never>
    CompositeTypes: Record<string, never>
  }
}
