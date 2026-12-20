import { describe, expect, it, mock } from "bun:test"
import { screen } from "@testing-library/react"
import DashboardPage from "@/app/dashboard/page"
import { renderPage } from "@/test/render-page"

const mockSignOut = mock(async () => {})

const mockSession = {
  user: {
    id: "user-123",
    name: "John Doe" as string | null,
    email: "john@example.com",
    createdAt: "2024-01-15T10:30:00Z",
  },
  session: {
    id: "session-123",
    expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
  },
}

const mockUseSession = mock(() => ({
  data: mockSession as typeof mockSession | null,
  isPending: false,
}))

mock.module("@/lib/auth-client", () => ({
  useSession: mockUseSession,
  signOut: mockSignOut,
}))

describe("DashboardPage component", () => {
  it("shows loading state when session is pending", () => {
    mockUseSession.mockReturnValue({
      data: null,
      isPending: true,
    })

    renderPage(<DashboardPage />)

    expect(screen.getByText(/Loading/)).toBeDefined()
  })

  it("renders user information when session is loaded", () => {
    mockUseSession.mockReturnValue({
      data: mockSession,
      isPending: false,
    })

    renderPage(<DashboardPage />)

    expect(screen.getByRole("heading", { name: "Dashboard" })).toBeDefined()
    expect(screen.getByText("Welcome, John Doe")).toBeDefined()
    expect(screen.getByText("john@example.com")).toBeDefined()
  })

  it("displays user email from session", () => {
    mockUseSession.mockReturnValue({
      data: mockSession,
      isPending: false,
    })

    renderPage(<DashboardPage />)

    expect(screen.getByText("john@example.com")).toBeDefined()
  })

  it("displays user name from session", () => {
    mockUseSession.mockReturnValue({
      data: mockSession,
      isPending: false,
    })

    renderPage(<DashboardPage />)

    expect(screen.getByText("John Doe")).toBeDefined()
  })

  it("displays joined date from session", () => {
    mockUseSession.mockReturnValue({
      data: mockSession,
      isPending: false,
    })

    renderPage(<DashboardPage />)

    const joinedDate = new Date(mockSession.user.createdAt).toLocaleDateString()
    expect(screen.getByText(`Member since ${joinedDate}`)).toBeDefined()
  })

  it("renders Your Profile card", () => {
    mockUseSession.mockReturnValue({
      data: mockSession,
      isPending: false,
    })

    renderPage(<DashboardPage />)

    expect(screen.getByText("Your Profile")).toBeDefined()
  })

  it("renders logout button when user is authenticated", () => {
    mockUseSession.mockReturnValue({
      data: mockSession,
      isPending: false,
    })

    renderPage(<DashboardPage />)

    expect(screen.getByRole("button", { name: /^Sign out$/i })).toBeDefined()
  })

  it("shows error state when user data is not available", () => {
    mockUseSession.mockReturnValue({
      data: null,
      isPending: false,
    })

    renderPage(<DashboardPage />)

    expect(screen.getByText(/Something went wrong/)).toBeDefined()
  })

  it("renders header with title", () => {
    mockUseSession.mockReturnValue({
      data: mockSession,
      isPending: false,
    })

    renderPage(<DashboardPage />)

    expect(screen.getByText("Dashboard")).toBeDefined()
  })

  it("displays 'Not provided' when user has no name", () => {
    const sessionWithoutName = {
      ...mockSession,
      user: { ...mockSession.user, name: null },
    }

    mockUseSession.mockReturnValue({
      data: sessionWithoutName,
      isPending: false,
    })

    renderPage(<DashboardPage />)

    expect(screen.getByText("Not provided")).toBeDefined()
  })

  it("renders card in main layout", () => {
    mockUseSession.mockReturnValue({
      data: mockSession,
      isPending: false,
    })

    const { container } = renderPage(<DashboardPage />)

    const card = container.querySelector('[data-slot="card"]')
    expect(card).not.toBeNull()
  })

  it("renders header with border", () => {
    mockUseSession.mockReturnValue({
      data: mockSession,
      isPending: false,
    })

    const { container } = renderPage(<DashboardPage />)

    const header = container.querySelector("header")
    expect(header).toBeDefined()
    expect(header?.className).toContain("border-b")
  })

  it("has full height flex layout", () => {
    mockUseSession.mockReturnValue({
      data: mockSession,
      isPending: false,
    })

    const { container } = renderPage(<DashboardPage />)

    const mainDiv = container.querySelector("div")
    expect(mainDiv?.className).toContain("min-h-screen")
    expect(mainDiv?.className).toContain("flex")
  })
})
