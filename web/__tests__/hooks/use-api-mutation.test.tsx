import { beforeEach, describe, expect, it, mock } from "bun:test"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { act, renderHook, waitFor } from "@testing-library/react"
import type { ReactNode } from "react"
import { useApiMutation } from "@/lib/hooks/use-api-mutation"

describe("useApiMutation hook", () => {
  let queryClient: QueryClient

  beforeEach(() => {
    queryClient = new QueryClient({
      defaultOptions: {
        mutations: {
          retry: false,
        },
      },
    })
  })

  const createWrapper = () => {
    return ({ children }: { children: ReactNode }) => (
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    )
  }

  it("returns data on successful mutation", async () => {
    const mockData = { id: 1, name: "Created" }
    const mutationFn = mock(async (variables: { name: string }) => ({
      data: { ...mockData, name: variables.name },
      error: null,
    }))

    const { result } = renderHook(() => useApiMutation(mutationFn), { wrapper: createWrapper() })

    expect(result.current.isPending).toBe(false)

    result.current.mutate({ name: "Test" })

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true)
    })

    expect(result.current.data).toEqual({ ...mockData, name: "Test" })
    expect(mutationFn).toHaveBeenCalledWith({ name: "Test" })
  })

  it("throws error when response has error", async () => {
    const testError = new Error("Mutation failed")
    const mutationFn = mock(async () => ({
      data: null,
      error: testError,
    }))

    const { result } = renderHook(() => useApiMutation(mutationFn), { wrapper: createWrapper() })

    result.current.mutate(undefined)

    await waitFor(() => {
      expect(result.current.isError).toBe(true)
    })

    expect(result.current.error).toEqual(testError)
  })

  it("passes through mutation options", async () => {
    const mockData = { value: "success" }
    const onSuccess = mock(() => {})
    const mutationFn = async () => ({
      data: mockData,
      error: null,
    })

    const { result } = renderHook(
      () =>
        useApiMutation(mutationFn, {
          onSuccess,
        }),
      { wrapper: createWrapper() }
    )

    result.current.mutate(undefined)

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true)
    })

    expect(result.current.data).toEqual(mockData)
    expect(onSuccess).toHaveBeenCalledTimes(1)
    expect(onSuccess).toHaveBeenCalledWith(
      mockData,
      undefined,
      undefined,
      expect.objectContaining({ client: queryClient })
    )
  })

  it("handles mutation with variables", async () => {
    interface CreateUserInput {
      email: string
      name: string
    }

    interface CreateUserResponse {
      id: number
      email: string
      name: string
    }

    const mockResponse: CreateUserResponse = {
      id: 1,
      email: "user@example.com",
      name: "John Doe",
    }

    const mutationFn = mock(async (variables: CreateUserInput) => ({
      data: { ...mockResponse, ...variables },
      error: null,
    }))

    const { result } = renderHook(() => useApiMutation(mutationFn), { wrapper: createWrapper() })

    const variables = { email: "newuser@example.com", name: "Jane Doe" }
    result.current.mutate(variables)

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true)
    })

    expect(result.current.data).toEqual({ ...mockResponse, ...variables })
    expect(mutationFn).toHaveBeenCalledWith(variables)
  })

  it("tracks pending state during mutation", async () => {
    const { promise, resolve } = Promise.withResolvers<void>()

    const mutationFn = async () => {
      await promise
      return { data: { success: true }, error: null }
    }

    const { result } = renderHook(() => useApiMutation(mutationFn), { wrapper: createWrapper() })

    expect(result.current.isPending).toBe(false)

    result.current.mutate(undefined)

    await waitFor(() => {
      expect(result.current.isPending).toBe(true)
    })

    resolve()

    await waitFor(() => {
      expect(result.current.isPending).toBe(false)
    })
  })

  it("handles mutation reset", async () => {
    const mockData = { id: 1 }
    const mutationFn = async () => ({
      data: mockData,
      error: null,
    })

    const { result } = renderHook(() => useApiMutation(mutationFn), { wrapper: createWrapper() })

    result.current.mutate(undefined)

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true)
    })

    act(() => result.current.reset())

    await waitFor(() => {
      expect(result.current.isIdle).toBe(true)
    })
    expect(result.current.data).toBeUndefined()
    expect(result.current.isSuccess).toBe(false)
  })
})
