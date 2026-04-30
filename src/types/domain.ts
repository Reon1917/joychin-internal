export type UserRole = "admin" | "manager" | "user" | "assistant"

export type AppUser = {
  id: number
  email: string
  name: string | null
  role: UserRole | string | null
  is_active: boolean | null
  password_hash?: string | null
  created_at?: string | null
}

export type Customer = {
  id: number
  name: string
  company: string
  email?: string | null
  phone?: string | null
  country?: string | null
  industry?: string | null
  notes?: string | null
  review_days?: number | null
  last_reviewed_at?: string | null
  created_at?: string | null
}

export type Supplier = {
  id: number
  name: string
  company?: string | null
  email?: string | null
  phone?: string | null
  country?: string | null
  line_id?: string | null
  whatsapp?: string | null
  specialty?: string | null
  role?: string | null
  salutation?: string | null
  line_group_id?: string | null
  created_at?: string | null
}

export type Inquiry = {
  id: string
  customer: string
  product: string
  spec?: string | null
  supplier?: string | null
  supplier_deadline?: string | null
  status?: string | null
  can_make?: string | null
  lead_time?: string | null
  moq?: string | null
  supplier_price?: string | null
  margin?: string | null
  remarks?: string | null
  from_product_id?: number | null
  created_at?: string | null
  updated_at?: string | null
}

export type Product = {
  id: number
  product_code?: string | null
  product_name: string
  supplier_id?: number | null
  unit?: string | null
  cost_price?: number | null
  currency?: string | null
  review_days?: number | null
  last_reviewed_at?: string | null
  notes?: string | null
  stock_qty?: number | null
  min_stock_qty?: number | null
  meters_per_roll?: number | null
  width_m?: number | null
  pricing_unit?: string | null
  is_active?: boolean | null
  created_at?: string | null
  updated_at?: string | null
}

export type QuoteHeader = {
  id: string
  inquiry_id?: string | null
  customer: string
  supplier?: string | null
  version?: number | null
  status?: string | null
  source?: string | null
  notes?: string | null
  created_at?: string | null
}

export type QuoteItem = {
  id: number
  header_id?: string | null
  quote_id?: string | null
  product: string
  spec?: string | null
  product_id?: number | null
  supplier_id?: number | null
  cost_price?: number | null
  cost_currency?: string | null
  customs_fee_pct?: number | null
  apply_customs?: boolean | null
  margin_pct?: number | null
  final_price?: number | null
  quoted_price?: number | null
  width_m?: number | null
  pricing_unit?: string | null
  moq?: string | null
  lead_time?: string | null
}

export type Order = {
  id: string
  customer?: string | null
  customer_id?: number | null
  supplier_id?: number | null
  quote_header_id?: string | null
  order_date?: string | null
  expected_delivery?: string | null
  actual_delivery?: string | null
  transport_method?: string | null
  tracking_no?: string | null
  currency?: string | null
  notes?: string | null
  status?: string | null
  total_amount?: number | null
  source?: string | null
  approval_status?: string | null
  created_at?: string | null
  updated_at?: string | null
}

export type OrderItem = {
  id: number
  order_id?: string | null
  product_id?: number | null
  product_name?: string | null
  spec?: string | null
  qty?: number | null
  unit?: string | null
  unit_price?: number | null
  amount?: number | null
  currency?: string | null
  width_m?: number | null
  pricing_unit?: string | null
}

export type PurchaseOrder = {
  id: string
  source?: string | null
  supplier_id?: number | null
  supplier?: string | null
  accounting_no?: string | null
  expected_delivery?: string | null
  currency?: string | null
  notes?: string | null
  status?: string | null
  approved_by?: string | null
  approved_at?: string | null
  created_at?: string | null
}

export type PurchaseOrderItem = {
  id: number
  po_id?: string | null
  purchase_order_id?: string | null
  product_id?: number | null
  product_name: string
  spec?: string | null
  qty?: number | null
  unit?: string | null
  unit_price?: number | null
  currency?: string | null
  ref_order_id?: string | null
  received_qty?: number | null
  rolls_qty?: number | null
  width_m?: number | null
  pricing_unit?: string | null
}

export type Sample = {
  id: number
  product_name: string
  spec?: string | null
  supplier_id?: number | null
  from_inquiry_id?: string | null
  from_product_id?: number | null
  stock_qty?: number | null
  unit?: string | null
  notes?: string | null
  created_at?: string | null
}

export type Shipment = {
  id: number
  shipment_no?: string | null
  mode?: string | null
  status?: string | null
  etd?: string | null
  eta?: string | null
  tracking_no?: string | null
  notes?: string | null
  created_at?: string | null
  updated_at?: string | null
}

export type Complaint = {
  id: number
  complaint_no: string
  source?: string | null
  status?: string | null
  customer_id?: number | null
  supplier_id?: number | null
  related_shipment_id?: number | null
  related_purchase_order_id?: string | null
  product_name?: string | null
  defect_qty?: number | null
  unit?: string | null
  defect_description?: string | null
  credit_note_no?: string | null
  resolution?: string | null
  notes?: string | null
  created_at?: string | null
}

export type DocumentRecord = {
  id: number
  product: string
  doc_type: string
  file_url?: string | null
  file_size?: string | null
  tags?: string[] | null
  created_at?: string | null
}

export type AppData = {
  inquiries: Inquiry[]
  documents: DocumentRecord[]
  suppliers: Supplier[]
  customers: Customer[]
  quoteHeaders: QuoteHeader[]
  quoteItems: QuoteItem[]
  products: Product[]
  samples: Sample[]
  orders: Order[]
  orderItems: OrderItem[]
  purchaseOrders: PurchaseOrder[]
  purchaseOrderItems: PurchaseOrderItem[]
  shipments: Shipment[]
  complaints: Complaint[]
}

