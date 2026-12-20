import { describe, expect, it } from "bun:test"
import { treaty } from "@elysiajs/eden"
import { Elysia } from "elysia"
import { csrf } from "@/http/plugins/csrf"

const createTestApp = () =>
  new Elysia()
    .use(csrf("http://localhost:3000"))
    .get("/test", () => ({ message: "ok" }))
    .post("/test", () => ({ message: "created" }))
    .put("/test", () => ({ message: "updated" }))
    .delete("/test", () => ({ message: "deleted" }))
    .patch("/test", () => ({ message: "patched" }))
    .head("/test", () => ({}))
    .options("/test", () => ({}))

describe("csrf plugin", () => {
  it("allows GET requests regardless of origin", async () => {
    const app = createTestApp()
    const api = treaty(app, {
      headers: {
        origin: "https://malicious.com",
      },
    })

    const { status } = await api.test.get()

    expect(status).toBe(200)
  })

  it("allows HEAD requests regardless of origin", async () => {
    const app = createTestApp()
    const api = treaty(app, {
      headers: {
        origin: "https://malicious.com",
      },
    })

    const { status } = await api.test.head()

    expect(status).toBe(200)
  })

  it("allows OPTIONS requests regardless of origin", async () => {
    const app = createTestApp()
    const api = treaty(app, {
      headers: {
        origin: "https://malicious.com",
      },
    })

    const { status } = await api.test.options()

    expect(status).toBe(200)
  })

  it("allows POST requests with matching origin", async () => {
    const app = createTestApp()
    const api = treaty(app, {
      headers: {
        origin: "http://localhost:3000",
      },
    })

    const { status } = await api.test.post()

    expect(status).toBe(200)
  })

  it("blocks POST requests with mismatched origin", async () => {
    const app = createTestApp()
    const api = treaty(app, {
      headers: {
        origin: "https://malicious.com",
      },
    })

    const { status } = await api.test.post()

    expect(status).toBe(403)
  })

  it("blocks PUT requests with mismatched origin", async () => {
    const app = createTestApp()
    const api = treaty(app, {
      headers: {
        origin: "https://evil.com",
      },
    })

    const { status } = await api.test.put()

    expect(status).toBe(403)
  })

  it("blocks PATCH requests with mismatched origin", async () => {
    const app = createTestApp()
    const api = treaty(app, {
      headers: {
        origin: "https://attacker.com",
      },
    })

    const { status } = await api.test.patch()

    expect(status).toBe(403)
  })

  it("blocks DELETE requests with mismatched origin", async () => {
    const app = createTestApp()
    const api = treaty(app, {
      headers: {
        origin: "https://bad.com",
      },
    })

    const { status } = await api.test.delete()

    expect(status).toBe(403)
  })

  it("uses the configured origin for mounted routes", async () => {
    const routes = new Elysia().post("/test", () => "ok")
    const api = treaty(new Elysia().use(csrf("https://app.example.com")).use(routes))
    const allowed = await api.test.post(undefined, {
      headers: { origin: "https://app.example.com" },
    })
    const rejected = await api.test.post(undefined, {
      headers: { origin: "http://localhost:3000" },
    })

    expect(allowed.status).toBe(200)
    expect(rejected.status).toBe(403)
  })

  it("allows POST requests without origin header", async () => {
    const app = createTestApp()
    const api = treaty(app)

    const { status } = await api.test.post()

    expect(status).toBe(200)
  })

  it("returns 403 response when CSRF check fails", async () => {
    const app = createTestApp()
    const api = treaty(app, {
      headers: {
        origin: "https://malicious.com",
      },
    })

    const { status, error } = await api.test.post()

    expect(status).toBe(403)
    expect(error?.value).toBe("CSRF origin mismatch")
  })
})
