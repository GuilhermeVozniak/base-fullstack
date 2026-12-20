import type { App } from "@base-fullstack/shared"
import { treaty } from "@elysiajs/eden"
import { env } from "@/lib/env"

// Only server-side requests can use the Compose service name.
const apiUrl =
  typeof window === "undefined"
    ? (process.env.API_INTERNAL_URL ?? env.NEXT_PUBLIC_API_URL)
    : env.NEXT_PUBLIC_API_URL

export const api = treaty<App>(apiUrl)
