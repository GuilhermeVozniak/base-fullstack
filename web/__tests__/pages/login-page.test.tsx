import { describe, expect, it } from "bun:test"
import { screen } from "@testing-library/react"
import LoginPage from "@/app/login/page"
import { renderPage } from "@/test/render-page"

describe("LoginPage component", () => {
  it("renders login form with email and password fields", () => {
    renderPage(<LoginPage />)

    expect(screen.getByLabelText(/Email/i)).toBeDefined()
    expect(screen.getByLabelText(/Password/i)).toBeDefined()
  })

  it("renders submit button", () => {
    renderPage(<LoginPage />)

    expect(screen.getByRole("button", { name: /^Sign in$/i })).toBeDefined()
  })

  it("renders link to register page", () => {
    renderPage(<LoginPage />)

    const registerLink = screen.getByRole("link", { name: /^Sign up$/i })
    expect(registerLink).toBeDefined()
    expect(registerLink.getAttribute("href")).toBe("/register")
  })

  it("renders title and description", () => {
    renderPage(<LoginPage />)

    expect(screen.getByRole("heading", { name: "Welcome back", level: 1 })).toBeDefined()
    expect(screen.getByText(/Sign in to your account/)).toBeDefined()
  })

  it("shows email input type", () => {
    renderPage(<LoginPage />)

    const emailInput = screen.getByLabelText(/Email/i) as HTMLInputElement
    expect(emailInput.type).toBe("email")
  })

  it("shows password input type", () => {
    renderPage(<LoginPage />)

    const passwordInput = screen.getByLabelText(/Password/i) as HTMLInputElement
    expect(passwordInput.type).toBe("password")
  })

  it("has correct input placeholders", () => {
    renderPage(<LoginPage />)

    expect(screen.getByPlaceholderText("user@example.com")).toBeDefined()
    expect(screen.getByPlaceholderText("••••••••")).toBeDefined()
  })

  it("form renders in a card layout", () => {
    const { container } = renderPage(<LoginPage />)

    const card = container.querySelector('[data-slot="card"]')
    expect(card).not.toBeNull()
  })

  it("button is initially not disabled", () => {
    renderPage(<LoginPage />)

    const button = screen.getByRole("button", { name: /^Sign in$/i }) as HTMLButtonElement
    expect(button.disabled).toBe(false)
  })

  it("renders in a centered layout", () => {
    const { container } = renderPage(<LoginPage />)

    const mainDiv = container.firstChild as HTMLElement
    expect(mainDiv.className).toContain("flex")
    expect(mainDiv.className).toContain("items-center")
    expect(mainDiv.className).toContain("justify-center")
  })

  it("form has correct structure with inputs", () => {
    renderPage(<LoginPage />)

    const form = screen.getByRole("button", { name: /^Sign in$/i }).closest("form")
    expect(form).not.toBeNull()
    expect(form?.querySelector('input[type="email"]')).toBeTruthy()
    expect(form?.querySelector('input[type="password"]')).toBeTruthy()
  })
})
