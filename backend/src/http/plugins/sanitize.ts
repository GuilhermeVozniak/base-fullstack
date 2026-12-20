import { Elysia } from "elysia"

function stripHtml(value: unknown): unknown {
  if (typeof value === "string") {
    return value.replace(/<[^>]*>/g, "").replace(/[<>]/g, "")
  }
  if (Array.isArray(value)) {
    return value.map(stripHtml)
  }
  if (
    value &&
    typeof value === "object" &&
    (Object.getPrototypeOf(value) === Object.prototype || Object.getPrototypeOf(value) === null)
  ) {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, stripHtml(v)]))
  }
  return value
}

// Transform parsed fields before the route validates the resulting values.
export const sanitize = new Elysia({ name: "sanitize" }).onTransform(
  { as: "global" },
  (context) => {
    if (context.body && typeof context.body === "object") {
      context.body = stripHtml(context.body)
    }
  }
)
