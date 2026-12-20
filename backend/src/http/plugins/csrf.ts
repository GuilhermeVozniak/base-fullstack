import { Elysia } from "elysia"

export const csrf = (allowedOrigin: string) =>
  new Elysia({ name: "csrf", seed: allowedOrigin }).onBeforeHandle(
    { as: "global" },
    ({ request }) => {
      if (["GET", "HEAD", "OPTIONS"].includes(request.method)) return

      const origin = request.headers.get("origin")
      if (origin && origin !== allowedOrigin) {
        return new Response("CSRF origin mismatch", { status: 403 })
      }
    }
  )
