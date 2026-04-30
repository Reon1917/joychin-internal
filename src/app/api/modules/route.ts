import { NextResponse } from "next/server"

const modules = [
  "dashboard",
  "inquiries",
  "quotes",
  "orders",
  "purchases",
  "shipments",
  "samples",
  "complaints",
  "customers",
  "suppliers",
  "products",
  "documents",
  "settings",
]

export function GET() {
  return NextResponse.json({ modules })
}
