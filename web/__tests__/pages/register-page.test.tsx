import { describe, expect, it } from "bun:test"
import { screen } from "@testing-library/react"
import RegisterPage from "@/app/register/page"
import { renderPage } from "@/test/render-page"

describe("RegisterPage component", () => {
  it("renders register form with name, email, and password fields", () => {
    renderPage(<RegisterPage />)

    expect(screen.getByLabelText(/Name/i)).toBeDefined()
    expect(screen.getByLabelText(/Email/i)).toBeDefined()
    expect(screen.getByLabelText(/Password/i)).toBeDefined()
  })

  it("renders submit button", () => {
    renderPage(<RegisterPage />)

    expect(screen.getByRole("button", { name: /^Sign up$/i })).toBeDefined()
  })

  it("renders link to login page", () => {
    renderPage(<RegisterPage />)

    const loginLink = screen.getByRole("link", { name: /^Sign in$/i })
    expect(loginLink).toBeDefined()
    expect(loginLink.getAttribute("href")).toBe("/login")
  })

  it("renders title and description", () => {
    renderPage(<RegisterPage />)

    expect(screen.getByRole("heading", { name: "Create an account", level: 1 })).toBeDefined()
    expect(screen.getByText("Get started with base-fullstack")).toBeDefined()
  })

  it("shows correct input types", () => {
    renderPage(<RegisterPage />)

    const nameInput = screen.getByLabelText(/Name/i) as HTMLInputElement
    const emailInput = screen.getByLabelText(/Email/i) as HTMLInputElement
    const passwordInput = screen.getByLabelText(/Password/i) as HTMLInputElement

    expect(nameInput.type).toBe("text")
    expect(emailInput.type).toBe("email")
    expect(passwordInput.type).toBe("password")
  })

  it("has correct input placeholders", () => {
    renderPage(<RegisterPage />)

    expect(screen.getByPlaceholderText("John Doe")).toBeDefined()
    expect(screen.getByPlaceholderText("user@example.com")).toBeDefined()
    expect(screen.getByPlaceholderText("••••••••")).toBeDefined()
  })

  it("form renders in a card layout", () => {
    const { container } = renderPage(<RegisterPage />)

    const card = container.querySelector('[data-slot="card"]')
    expect(card).not.toBeNull()
  })

  it("button is initially not disabled", () => {
    renderPage(<RegisterPage />)

    const button = screen.getByRole("button", { name: /^Sign up$/i }) as HTMLButtonElement
    expect(button.disabled).toBe(false)
  })

  it("renders in a centered layout", () => {
    const { container } = renderPage(<RegisterPage />)

    const mainDiv = container.firstChild as HTMLElement
    expect(mainDiv.className).toContain("flex")
    expect(mainDiv.className).toContain("items-center")
    expect(mainDiv.className).toContain("justify-center")
  })

  it("form contains all three input fields", () => {
    renderPage(<RegisterPage />)

    const form = screen.getByRole("button", { name: /^Sign up$/i }).closest("form")
    expect(form).not.toBeNull()
    expect(form?.querySelector('input[name="name"]')).toBeTruthy()
    expect(form?.querySelector('input[type="email"]')).toBeTruthy()
    expect(form?.querySelector('input[type="password"]')).toBeTruthy()
  })

  it("has 'Already have an account' text with login link", () => {
    renderPage(<RegisterPage />)

    expect(screen.getByText(/Already have an account/i)).toBeDefined()
    expect(screen.getByRole("link", { name: /^Sign in$/i })).toBeDefined()
  })
})
