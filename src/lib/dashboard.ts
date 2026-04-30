import type { AppData, Customer, Product } from "@/types/domain"

function daysSince(date: string | null | undefined) {
  if (!date) return 0
  return Math.floor((Date.now() - new Date(date).getTime()) / 86400000)
}

function isCustomerOverdue(customer: Customer) {
  const days = customer.review_days || 180
  return daysSince(customer.last_reviewed_at || customer.created_at) >= days
}

function isProductLowStock(product: Product) {
  const stock = Number(product.stock_qty || 0)
  const minimum = Number(product.min_stock_qty || 0)
  return minimum > 0 && stock < minimum
}

export function getDashboardMetrics(data: AppData) {
  const activeInquiries = data.inquiries.filter(
    (item) => !["sent_to_quote", "closed"].includes(item.status || "")
  )
  const activeQuotes = data.quoteHeaders.filter((item) =>
    ["draft", "sent"].includes(item.status || "")
  )
  const currentMonth = new Date().toISOString().slice(0, 7)
  const monthlyOrders = data.orders.filter((order) =>
    (order.order_date || order.created_at || "").startsWith(currentMonth)
  )
  const pendingPurchases = data.purchaseOrders.filter(
    (po) => po.status === "pending_approval"
  )
  const lowStockProducts = data.products.filter(isProductLowStock)
  const staleCustomers = data.customers.filter(isCustomerOverdue)
  const unresolvedComplaints = data.complaints.filter(
    (complaint) => complaint.status !== "resolved"
  )

  return {
    activeInquiries,
    activeQuotes,
    monthlyOrders,
    pendingPurchases,
    lowStockProducts,
    staleCustomers,
    unresolvedComplaints,
  }
}

