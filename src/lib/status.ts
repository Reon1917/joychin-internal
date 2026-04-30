export type StatusMeta = {
  id: string
  label: string
  tone: "default" | "secondary" | "destructive" | "outline"
}

export const inquiryStatuses: StatusMeta[] = [
  { id: "pending", label: "待詢供應商", tone: "secondary" },
  { id: "asked", label: "已發詢價", tone: "outline" },
  { id: "received", label: "供應商已回", tone: "outline" },
  { id: "sent_to_quote", label: "已送報價", tone: "default" },
  { id: "closed", label: "已結案", tone: "secondary" },
]

export const quoteStatuses: StatusMeta[] = [
  { id: "draft", label: "草稿", tone: "secondary" },
  { id: "sent", label: "已送客戶", tone: "outline" },
  { id: "accepted", label: "客戶接受", tone: "default" },
  { id: "rejected", label: "客戶拒絕", tone: "destructive" },
]

export const orderStatuses: StatusMeta[] = [
  { id: "confirmed", label: "已確認", tone: "outline" },
  { id: "in_production", label: "生產中", tone: "secondary" },
  { id: "shipped", label: "已出貨", tone: "outline" },
  { id: "delivered", label: "已到貨", tone: "default" },
  { id: "completed", label: "已完成", tone: "default" },
  { id: "cancelled", label: "已取消", tone: "secondary" },
]

export const purchaseStatuses: StatusMeta[] = [
  { id: "draft", label: "草稿", tone: "secondary" },
  { id: "pending_approval", label: "待審批", tone: "outline" },
  { id: "approved", label: "已審批", tone: "outline" },
  { id: "sent", label: "已發給供應商", tone: "default" },
  { id: "in_production", label: "生產中", tone: "secondary" },
  { id: "shipped", label: "已出貨", tone: "outline" },
  { id: "received", label: "已到貨", tone: "default" },
  { id: "completed", label: "已完成", tone: "secondary" },
  { id: "rejected", label: "已拒絕", tone: "destructive" },
  { id: "cancelled", label: "已取消", tone: "secondary" },
]

export const shipmentStatuses: StatusMeta[] = [
  { id: "planned", label: "已規劃", tone: "secondary" },
  { id: "booked", label: "已訂艙", tone: "outline" },
  { id: "in_transit", label: "運送中", tone: "outline" },
  { id: "customs_clearance", label: "報關中", tone: "default" },
  { id: "completed", label: "已完成", tone: "default" },
  { id: "cancelled", label: "已取消", tone: "secondary" },
]

export const complaintStatuses: StatusMeta[] = [
  { id: "open", label: "處理中", tone: "destructive" },
  { id: "pending_credit", label: "等待折讓單", tone: "secondary" },
  { id: "resolved", label: "已結案", tone: "default" },
]

export function statusMeta(status: string | null | undefined, list: StatusMeta[]) {
  return list.find((item) => item.id === status) || {
    id: status || "unknown",
    label: status || "未設定",
    tone: "secondary" as const,
  }
}

