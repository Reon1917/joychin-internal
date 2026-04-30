import { AlertCircleIcon, PackageCheckIcon, ShoppingCartIcon, TrendingUpIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { getDashboardMetrics } from "@/lib/dashboard"
import type { AppData } from "@/types/domain"

type DashboardViewProps = {
  data: AppData
}

export function DashboardView({ data }: DashboardViewProps) {
  const metrics = getDashboardMetrics(data)
  const cards = [
    {
      label: "進行中詢價",
      value: metrics.activeInquiries.length,
      icon: TrendingUpIcon,
    },
    {
      label: "進行中報價",
      value: metrics.activeQuotes.length,
      icon: PackageCheckIcon,
    },
    {
      label: "本月訂單",
      value: metrics.monthlyOrders.length,
      icon: ShoppingCartIcon,
    },
    {
      label: "待處理客訴",
      value: metrics.unresolvedComplaints.length,
      icon: AlertCircleIcon,
    },
  ]

  return (
    <div className="flex flex-col gap-4">
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => {
          const Icon = card.icon
          return (
            <Card key={card.label}>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardDescription>{card.label}</CardDescription>
                <Icon data-icon="inline-end" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-semibold">{card.value}</div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>待追蹤</CardTitle>
            <CardDescription>系統掃描出的營運提醒</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            <ReminderLine label="待審批採購單" value={metrics.pendingPurchases.length} />
            <Separator />
            <ReminderLine label="庫存低於安全水位" value={metrics.lowStockProducts.length} />
            <Separator />
            <ReminderLine label="客戶需要回顧" value={metrics.staleCustomers.length} />
          </CardContent>
        </Card>

        <Card className="xl:col-span-2">
          <CardHeader>
            <CardTitle>最近訂單</CardTitle>
            <CardDescription>依建立時間排序</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-2">
            {data.orders.slice(0, 6).map((order) => (
              <div
                key={order.id}
                className="flex items-center justify-between gap-3 rounded-lg border p-3"
              >
                <div className="min-w-0">
                  <div className="truncate text-sm font-medium">{order.id}</div>
                  <div className="truncate text-sm text-muted-foreground">
                    {order.customer || "未命名客戶"}
                  </div>
                </div>
                <Badge variant="outline">{order.status || "未設定"}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function ReminderLine({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-sm text-muted-foreground">{label}</span>
      <Badge variant={value > 0 ? "destructive" : "secondary"}>{value}</Badge>
    </div>
  )
}

