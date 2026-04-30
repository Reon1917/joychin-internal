import type { SupabaseClient } from "@supabase/supabase-js"
import type {
  AppData,
  AppUser,
  Complaint,
  Customer,
  DocumentRecord,
  Inquiry,
  Order,
  OrderItem,
  Product,
  PurchaseOrder,
  PurchaseOrderItem,
  QuoteHeader,
  QuoteItem,
  Sample,
  Shipment,
  Supplier,
} from "@/types/domain"

async function selectAll<T>(
  supabase: SupabaseClient,
  table: string,
  orderBy?: string
) {
  let query = supabase.from(table).select("*")
  if (orderBy) query = query.order(orderBy, { ascending: false })
  const { data, error } = await query
  if (error) throw new Error(`${table}: ${error.message}`)
  return (data || []) as T[]
}

export async function loadAppData(supabase: SupabaseClient): Promise<AppData> {
  const [
    inquiries,
    documents,
    suppliers,
    customers,
    quoteHeaders,
    quoteItems,
    products,
    samples,
    orders,
    orderItems,
    purchaseOrders,
    purchaseOrderItems,
    shipments,
    complaints,
  ] = await Promise.all([
    selectAll<Inquiry>(supabase, "inquiries", "created_at"),
    selectAll<DocumentRecord>(supabase, "documents", "created_at"),
    selectAll<Supplier>(supabase, "suppliers", "created_at"),
    selectAll<Customer>(supabase, "customers", "created_at"),
    selectAll<QuoteHeader>(supabase, "quote_headers", "created_at"),
    selectAll<QuoteItem>(supabase, "quote_items"),
    selectAll<Product>(supabase, "products", "created_at"),
    selectAll<Sample>(supabase, "samples", "created_at"),
    selectAll<Order>(supabase, "orders", "created_at"),
    selectAll<OrderItem>(supabase, "order_items"),
    selectAll<PurchaseOrder>(supabase, "purchase_orders", "created_at"),
    selectAll<PurchaseOrderItem>(supabase, "purchase_order_items"),
    selectAll<Shipment>(supabase, "shipments", "created_at"),
    selectAll<Complaint>(supabase, "complaints", "created_at"),
  ])

  return {
    inquiries,
    documents,
    suppliers,
    customers,
    quoteHeaders,
    quoteItems,
    products,
    samples,
    orders,
    orderItems,
    purchaseOrders,
    purchaseOrderItems,
    shipments,
    complaints,
  }
}

export async function loginWithLegacyPassword(
  supabase: SupabaseClient,
  email: string,
  password: string
) {
  const { data, error } = await supabase
    .from("users")
    .select("*")
    .eq("email", email)
    .maybeSingle()

  if (error) throw new Error(error.message)
  if (!data) throw new Error("查無此帳號")

  const user = data as AppUser
  if (user.is_active === false) throw new Error("此帳號已停用")
  if (user.password_hash !== password) throw new Error("密碼錯誤")

  return user
}
