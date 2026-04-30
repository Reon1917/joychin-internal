"use client"

import { useCallback, useEffect, useMemo, useState } from "react"
import {
  AlertCircleIcon,
  BellIcon,
  BookOpenIcon,
  BoxesIcon,
  Building2Icon,
  ClipboardListIcon,
  FileTextIcon,
  HomeIcon,
  LogOutIcon,
  PackageIcon,
  RefreshCwIcon,
  ShipIcon,
  ShoppingCartIcon,
  UsersIcon,
} from "lucide-react"
import { toast } from "sonner"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { DashboardView } from "@/components/modules/dashboard-view"
import { ModuleKey, ModuleView } from "@/components/modules/module-view"
import { LoginCard } from "@/components/app/login-card"
import { canManage, sanitizeUserSession, SESSION_USER_KEY, userRoleLabel } from "@/lib/auth"
import { loadAppData, loginWithLegacyPassword } from "@/lib/data"
import { getDashboardMetrics } from "@/lib/dashboard"
import { createBrowserSupabase } from "@/lib/supabase"
import type { AppData, AppUser } from "@/types/domain"

const emptyData: AppData = {
  inquiries: [],
  documents: [],
  suppliers: [],
  customers: [],
  quoteHeaders: [],
  quoteItems: [],
  products: [],
  samples: [],
  orders: [],
  orderItems: [],
  purchaseOrders: [],
  purchaseOrderItems: [],
  shipments: [],
  complaints: [],
}

const navGroups: Array<{
  label: string
  items: Array<{
    key: ModuleKey
    label: string
    icon: typeof HomeIcon
    managerOnly?: boolean
  }>
}> = [
  {
    label: "業務",
    items: [
      { key: "dashboard", label: "儀表板", icon: HomeIcon },
      { key: "inquiries", label: "詢價管理", icon: ClipboardListIcon },
      { key: "quotes", label: "報價管理", icon: FileTextIcon },
      { key: "orders", label: "訂單管理", icon: PackageIcon },
      { key: "purchases", label: "採購單管理", icon: ShoppingCartIcon, managerOnly: true },
      { key: "shipments", label: "船運管理", icon: ShipIcon },
      { key: "samples", label: "樣品管理", icon: BoxesIcon },
      { key: "complaints", label: "客訴管理", icon: AlertCircleIcon },
    ],
  },
  {
    label: "通訊錄",
    items: [
      { key: "customers", label: "客戶管理", icon: UsersIcon },
      { key: "suppliers", label: "供應商管理", icon: Building2Icon },
    ],
  },
  {
    label: "產品",
    items: [
      { key: "products", label: "產品目錄", icon: PackageIcon },
      { key: "documents", label: "技術文件庫", icon: BookOpenIcon },
    ],
  },
]

export function AppShell() {
  const supabase = useMemo(() => createBrowserSupabase(), [])
  const [user, setUser] = useState<AppUser | null>(() => {
    if (typeof window === "undefined") return null
    const saved = window.sessionStorage.getItem(SESSION_USER_KEY)
    return saved ? (JSON.parse(saved) as AppUser) : null
  })
  const [loginError, setLoginError] = useState<string | null>(null)
  const [isLoggingIn, setIsLoggingIn] = useState(false)
  const [activeModule, setActiveModule] = useState<ModuleKey>("dashboard")
  const [data, setData] = useState<AppData>(emptyData)
  const [isLoading, setIsLoading] = useState(false)

  const refresh = useCallback(async () => {
    setIsLoading(true)
    try {
      const nextData = await loadAppData(supabase)
      setData(nextData)
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "資料載入失敗")
    } finally {
      setIsLoading(false)
    }
  }, [supabase])

  useEffect(() => {
    if (!user) return
    queueMicrotask(() => void refresh())
  }, [refresh, user])

  async function handleLogin(email: string, password: string) {
    setIsLoggingIn(true)
    setLoginError(null)
    try {
      const loggedInUser = await loginWithLegacyPassword(supabase, email, password)
      const safeUser = sanitizeUserSession(loggedInUser)
      window.sessionStorage.setItem(SESSION_USER_KEY, JSON.stringify(safeUser))
      setUser(safeUser)
      toast.success("登入成功")
    } catch (error) {
      setLoginError(error instanceof Error ? error.message : "登入失敗")
    } finally {
      setIsLoggingIn(false)
    }
  }

  function logout() {
    window.sessionStorage.removeItem(SESSION_USER_KEY)
    setUser(null)
    setData(emptyData)
  }

  if (!user) {
    return (
      <LoginCard
        error={loginError}
        isLoading={isLoggingIn}
        onLogin={handleLogin}
      />
    )
  }

  const moduleLabel =
    navGroups.flatMap((group) => group.items).find((item) => item.key === activeModule)
      ?.label || "儀表板"
  const metrics = getDashboardMetrics(data)
  const alertCount =
    metrics.pendingPurchases.length +
    metrics.lowStockProducts.length +
    metrics.staleCustomers.length +
    metrics.unresolvedComplaints.length

  return (
    <SidebarProvider>
      <Sidebar collapsible="icon">
        <SidebarHeader>
          <div className="flex items-center gap-3 px-2 py-2">
            <Avatar>
              <AvatarFallback>JC</AvatarFallback>
            </Avatar>
            <div className="min-w-0 group-data-[collapsible=icon]:hidden">
              <div className="truncate text-sm font-semibold">JOY CHIN PSA</div>
              <div className="truncate text-xs text-muted-foreground">
                離型紙業務系統
              </div>
            </div>
          </div>
        </SidebarHeader>
        <SidebarContent>
          {navGroups.map((group) => (
            <SidebarGroup key={group.label}>
              <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {group.items
                    .filter((item) => !item.managerOnly || canManage(user))
                    .map((item) => {
                      const Icon = item.icon
                      return (
                        <SidebarMenuItem key={item.key}>
                          <SidebarMenuButton
                            isActive={activeModule === item.key}
                            tooltip={item.label}
                            onClick={() => setActiveModule(item.key)}
                          >
                            <Icon />
                            <span>{item.label}</span>
                          </SidebarMenuButton>
                        </SidebarMenuItem>
                      )
                    })}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          ))}
        </SidebarContent>
        <SidebarFooter>
          <div className="flex items-center gap-2 px-2 py-2 group-data-[collapsible=icon]:justify-center">
            <Avatar>
              <AvatarFallback>{user.name?.slice(0, 2) || "U"}</AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1 group-data-[collapsible=icon]:hidden">
              <div className="truncate text-sm font-medium">{user.name || user.email}</div>
              <div className="truncate text-xs text-muted-foreground">
                {userRoleLabel(user.role)}
              </div>
            </div>
          </div>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-14 shrink-0 items-center justify-between gap-3 border-b px-4">
          <div className="flex items-center gap-3">
            <SidebarTrigger />
            <div>
              <h1 className="text-base font-semibold">{moduleLabel}</h1>
              <p className="text-xs text-muted-foreground">Beta v0.5.0 migration</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant={alertCount > 0 ? "destructive" : "secondary"}>
              <BellIcon data-icon="inline-start" />
              {alertCount}
            </Badge>
            <Button variant="outline" size="sm" onClick={refresh} disabled={isLoading}>
              <RefreshCwIcon data-icon="inline-start" />
              重新整理
            </Button>
            <Button variant="ghost" size="icon-sm" onClick={logout}>
              <LogOutIcon />
              <span className="sr-only">登出</span>
            </Button>
          </div>
        </header>
        <main className="min-h-0 flex-1 overflow-auto p-4">
          {isLoading && data.inquiries.length === 0 ? (
            <LoadingState />
          ) : activeModule === "dashboard" ? (
            <DashboardView data={data} />
          ) : (
            <ModuleView module={activeModule} data={data} />
          )}
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}

function LoadingState() {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {Array.from({ length: 8 }).map((_, index) => (
        <Skeleton key={index} className="h-32" />
      ))}
    </div>
  )
}
