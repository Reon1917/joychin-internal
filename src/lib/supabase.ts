import { createClient } from "@supabase/supabase-js"

const fallbackUrl = "https://ckgjcwhlusksqbqvvbma.supabase.co"
const fallbackAnonKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNrZ2pjd2hsdXNrc3FicXZ2Ym1hIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY1MDMzNzUsImV4cCI6MjA5MjA3OTM3NX0.GQtWWNP_Gd4Zx6S3nNoukVIY8cUXCiGmIe_G9Lyy7fc"

export const supabaseUrl =
  process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() || fallbackUrl

export const supabaseAnonKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim() || fallbackAnonKey

export function createBrowserSupabase() {
  return createClient(supabaseUrl, supabaseAnonKey)
}
