import { afterEach } from "bun:test"
import { GlobalWindow } from "happy-dom"

const window = new GlobalWindow()

for (const key of Object.getOwnPropertyNames(window)) {
  if (!(key in globalThis)) {
    Object.defineProperty(globalThis, key, {
      value: (window as unknown as Record<string, unknown>)[key],
      writable: true,
      configurable: true,
    })
  }
}

Object.defineProperty(globalThis, "document", {
  value: window.document,
  writable: true,
  configurable: true,
})

Object.defineProperty(globalThis, "window", {
  value: window,
  writable: true,
  configurable: true,
})

Object.defineProperty(globalThis, "navigator", {
  value: window.navigator,
  writable: true,
  configurable: true,
})

// Testing Library binds screen to the document at import time.
const { cleanup } = await import("@testing-library/react")
afterEach(cleanup)
