import { Badge } from "@/components/ui/badge"
import { EntityColumn, EntityTable } from "@/components/modules/entity-table"
import { StatusBadge } from "@/components/modules/status-badge"
import {
  complaintStatuses,
  inquiryStatuses,
  orderStatuses,
  purchaseStatuses,
  quoteStatuses,
  shipmentStatuses,
  statusMeta,
} from "@/lib/status"
import type {
  AppData,
  Complaint,
  Customer,
  DocumentRecord,
  Inquiry,
  Order,
  Product,
  PurchaseOrder,
  QuoteHeader,
  Sample,
  Shipment,
  Supplier,
} from "@/types/domain"

export type ModuleKey =
  | "dashboard"
  | "inquiries"
  | "quotes"
  | "orders"
  | "purchases"
  | "shipments"
  | "samples"
  | "complaints"
  | "customers"
  | "suppliers"
  | "products"
  | "documents"

type ModuleViewProps = {
  module: ModuleKey
  data: AppData
}

export function ModuleView({ module, data }: ModuleViewProps) {
  if (module === "inquiries") return <InquiryTable rows={data.inquiries} />
  if (module === "quotes") return <QuoteTable rows={data.quoteHeaders} />
  if (module === "orders") return <OrderTable rows={data.orders} data={data} />
  if (module === "purchases") {
    return <PurchaseTable rows={data.purchaseOrders} data={data} />
  }
  if (module === "shipments") return <ShipmentTable rows={data.shipments} />
  if (module === "samples") return <SampleTable rows={data.samples} data={data} />
  if (module === "complaints") return <ComplaintTable rows={data.complaints} />
  if (module === "customers") return <CustomerTable rows={data.customers} />
  if (module === "suppliers") return <SupplierTable rows={data.suppliers} />
  if (module === "products") return <ProductTable rows={data.products} data={data} />
  return <DocumentTable rows={data.documents} />
}

function InquiryTable({ rows }: { rows: Inquiry[] }) {
  const columns: EntityColumn<Inquiry>[] = [
    { key: "id", label: "詢價編號", render: (item) => item.id },
    { key: "customer", label: "客戶", render: (item) => item.customer },
    { key: "product", label: "產品", render: (item) => item.product },
    {
      key: "status",
      label: "狀態",
      render: (item) => (
        <StatusBadge status={statusMeta(item.status, inquiryStatuses)} />
      ),
    },
    { key: "created", label: "建立日期", render: (item) => fmtDate(item.created_at) },
  ]
  return table("詢價管理", `${rows.length} 筆詢價`, rows, columns, "尚無詢價")
}

function QuoteTable({ rows }: { rows: QuoteHeader[] }) {
  const columns: EntityColumn<QuoteHeader>[] = [
    { key: "id", label: "報價編號", render: (item) => item.id },
    { key: "customer", label: "客戶", render: (item) => item.customer },
    { key: "supplier", label: "供應商", render: (item) => item.supplier || "—" },
    {
      key: "status",
      label: "狀態",
      render: (item) => <StatusBadge status={statusMeta(item.status, quoteStatuses)} />,
    },
    { key: "version", label: "版本", render: (item) => `v${item.version || 1}` },
  ]
  return table("報價管理", `${rows.length} 筆報價單`, rows, columns, "尚無報價")
}

function OrderTable({ rows, data }: { rows: Order[]; data: AppData }) {
  const columns: EntityColumn<Order>[] = [
    { key: "id", label: "訂單編號", render: (item) => item.id },
    {
      key: "customer",
      label: "客戶",
      render: (item) =>
        data.customers.find((customer) => customer.id === item.customer_id)?.company ||
        item.customer ||
        "—",
    },
    {
      key: "status",
      label: "狀態",
      render: (item) => <StatusBadge status={statusMeta(item.status, orderStatuses)} />,
    },
    {
      key: "amount",
      label: "金額",
      align: "right",
      render: (item) => money(item.total_amount, item.currency),
    },
  ]
  return table("訂單管理", `${rows.length} 筆訂單`, rows, columns, "尚無訂單")
}

function PurchaseTable({ rows, data }: { rows: PurchaseOrder[]; data: AppData }) {
  const columns: EntityColumn<PurchaseOrder>[] = [
    { key: "id", label: "採購單號", render: (item) => item.id },
    {
      key: "supplier",
      label: "供應商",
      render: (item) =>
        item.supplier ||
        data.suppliers.find((supplier) => supplier.id === item.supplier_id)?.company ||
        "—",
    },
    {
      key: "status",
      label: "狀態",
      render: (item) => (
        <StatusBadge status={statusMeta(item.status, purchaseStatuses)} />
      ),
    },
    { key: "created", label: "建立日期", render: (item) => fmtDate(item.created_at) },
  ]
  return table("採購單管理", `${rows.length} 筆採購單`, rows, columns, "尚無採購單")
}

function ShipmentTable({ rows }: { rows: Shipment[] }) {
  const columns: EntityColumn<Shipment>[] = [
    { key: "id", label: "船運批次", render: (item) => item.shipment_no || `#${item.id}` },
    { key: "mode", label: "方式", render: (item) => item.mode || "—" },
    {
      key: "status",
      label: "狀態",
      render: (item) => (
        <StatusBadge status={statusMeta(item.status, shipmentStatuses)} />
      ),
    },
    { key: "eta", label: "ETA", render: (item) => fmtDate(item.eta) },
  ]
  return table("船運管理", `${rows.length} 筆船運批次`, rows, columns, "尚無船運")
}

function SampleTable({ rows, data }: { rows: Sample[]; data: AppData }) {
  const columns: EntityColumn<Sample>[] = [
    { key: "product", label: "樣品", render: (item) => item.product_name },
    {
      key: "supplier",
      label: "供應商",
      render: (item) =>
        data.suppliers.find((supplier) => supplier.id === item.supplier_id)?.company ||
        "—",
    },
    {
      key: "stock",
      label: "庫存",
      align: "right",
      render: (item) => `${item.stock_qty || 0} ${item.unit || ""}`,
    },
  ]
  return table("樣品管理", `${rows.length} 筆樣品`, rows, columns, "尚無樣品")
}

function ComplaintTable({ rows }: { rows: Complaint[] }) {
  const columns: EntityColumn<Complaint>[] = [
    { key: "no", label: "客訴編號", render: (item) => item.complaint_no },
    { key: "product", label: "問題產品", render: (item) => item.product_name || "—" },
    {
      key: "status",
      label: "狀態",
      render: (item) => (
        <StatusBadge status={statusMeta(item.status, complaintStatuses)} />
      ),
    },
    { key: "created", label: "建立日期", render: (item) => fmtDate(item.created_at) },
  ]
  return table("客訴管理", `${rows.length} 筆客訴`, rows, columns, "尚無客訴")
}

function CustomerTable({ rows }: { rows: Customer[] }) {
  const columns: EntityColumn<Customer>[] = [
    { key: "company", label: "公司", render: (item) => item.company },
    { key: "name", label: "聯絡人", render: (item) => item.name },
    { key: "email", label: "Email", render: (item) => item.email || "—" },
    { key: "country", label: "國家", render: (item) => item.country || "—" },
  ]
  return table("客戶管理", `${rows.length} 位聯絡人`, rows, columns, "尚無客戶")
}

function SupplierTable({ rows }: { rows: Supplier[] }) {
  const columns: EntityColumn<Supplier>[] = [
    { key: "company", label: "公司", render: (item) => item.company || "—" },
    { key: "name", label: "聯絡人", render: (item) => item.name },
    { key: "email", label: "Email", render: (item) => item.email || "—" },
    {
      key: "line",
      label: "LINE",
      render: (item) => item.line_group_id || item.line_id || "—",
    },
  ]
  return table("供應商管理", `${rows.length} 位聯絡人`, rows, columns, "尚無供應商")
}

function ProductTable({ rows, data }: { rows: Product[]; data: AppData }) {
  const columns: EntityColumn<Product>[] = [
    { key: "code", label: "產品代碼", render: (item) => item.product_code || "—" },
    { key: "name", label: "產品", render: (item) => item.product_name },
    {
      key: "supplier",
      label: "供應商",
      render: (item) =>
        data.suppliers.find((supplier) => supplier.id === item.supplier_id)?.company ||
        "—",
    },
    {
      key: "stock",
      label: "庫存",
      align: "right",
      render: (item) => (
        <Badge variant={Number(item.stock_qty || 0) < Number(item.min_stock_qty || 0) ? "destructive" : "secondary"}>
          {item.stock_qty || 0} {item.unit || ""}
        </Badge>
      ),
    },
  ]
  return table("產品目錄", `${rows.length} 項產品`, rows, columns, "尚無產品")
}

function DocumentTable({ rows }: { rows: DocumentRecord[] }) {
  const columns: EntityColumn<DocumentRecord>[] = [
    { key: "product", label: "產品", render: (item) => item.product },
    { key: "type", label: "文件類型", render: (item) => item.doc_type },
    { key: "size", label: "檔案大小", render: (item) => item.file_size || "—" },
    {
      key: "url",
      label: "連結",
      render: (item) =>
        item.file_url ? (
          <a className="underline underline-offset-4" href={item.file_url}>
            開啟
          </a>
        ) : (
          "—"
        ),
    },
  ]
  return table("技術文件庫", `${rows.length} 份文件`, rows, columns, "尚無文件")
}

function table<T>(
  title: string,
  description: string,
  rows: T[],
  columns: EntityColumn<T>[],
  emptyTitle: string
) {
  return (
    <EntityTable
      title={title}
      description={description}
      rows={rows}
      columns={columns}
      emptyTitle={emptyTitle}
      emptyDescription="目前沒有符合條件的資料"
    />
  )
}

function fmtDate(value: string | null | undefined) {
  return value ? value.slice(0, 10) : "—"
}

function money(value: number | null | undefined, currency: string | null | undefined) {
  if (!value) return "—"
  return `${Number(value).toLocaleString()} ${currency || ""}`
}

