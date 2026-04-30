import { Badge } from "@/components/ui/badge"
import type { StatusMeta } from "@/lib/status"

type StatusBadgeProps = {
  status: StatusMeta
}

export function StatusBadge({ status }: StatusBadgeProps) {
  return <Badge variant={status.tone}>{status.label}</Badge>
}

