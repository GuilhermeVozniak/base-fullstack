import { describe, expect, it, spyOn } from "bun:test"
import { treaty } from "@elysiajs/eden"
import { Elysia, t } from "elysia"
import { errorHandler } from "@/http/plugins/error-handler"
import { log } from "@/http/plugins/logger"
import { requestId } from "@/http/plugins/request-id"

const createTestApp = () =>
  new Elysia()
    .use(requestId)
    .use(errorHandler)
    .get("/success", () => ({ message: "ok" }))
    .get("/throw-error", () => {
      throw new Error("Test error")
    })
    .post("/validation-error", ({ body }) => body, {
      body: t.Object({ name: t.String() }),
    })
    .get("/not-found-route", () => {
      return { message: "found" }
    })

describe("error-handler plugin", () => {
  it("returns 200 for successful requests", async () => {
    const app = createTestApp()
    const api = treaty(app)

    const { status, data } = await api.success.get()

    expect(status).toBe(200)
    expect(data).toEqual({ message: "ok" })
  })

  it("catches thrown errors and returns 500", async () => {
    const app = createTestApp()
    const api = treaty(app)

    const { status } = await api["throw-error"].get()

    expect(status).toBe(500)
  })

  it("handles validation errors", async () => {
    const app = createTestApp()
    const warn = spyOn(log, "warn").mockImplementation(() => {})
    try {
      const response = await app.handle(
        new Request("http://localhost/validation-error", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ name: 123 }),
        })
      )
      expect(response.status).toBe(422)
      expect(warn).toHaveBeenCalledWith(
        expect.objectContaining({ code: "VALIDATION", path: "/validation-error" }),
        "Validation error"
      )
    } finally {
      warn.mockRestore()
    }
  })

  it("maps NOT_FOUND errors to 404", async () => {
    const app = createTestApp()

    const response = await app.handle(new Request("http://localhost/nonexistent"))

    expect(response.status).toBe(404)
  })

  it("includes requestId in error context when header is present", async () => {
    const app = createTestApp()
    const api = treaty(app, {
      headers: {
        "x-request-id": "test-request-123",
      },
    })

    const logError = spyOn(log, "error").mockImplementation(() => {})
    try {
      const { status } = await api["throw-error"].get()
      expect(status).toBe(500)
      expect(logError).toHaveBeenCalledWith(
        expect.objectContaining({ requestId: "test-request-123" }),
        "Unhandled error"
      )
    } finally {
      logError.mockRestore()
    }
  })
})
