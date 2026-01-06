import { renderHook, act, waitFor } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { useTypingEngine } from '../hooks/useTypingEngine'

// Mock API
vi.mock('@/lib/api', () => ({
    fetchWords: async () => "hello world test"
}))

describe('useTypingEngine', () => {

    afterEach(() => {
        vi.useRealTimers()
    })

    it('initializes with correct default state', async () => {
        const { result } = renderHook(() => useTypingEngine(30))

        // Initial loading state
        expect(result.current.isLoading).toBe(true)

        // Wait for words to load
        await waitFor(() => {
            expect(result.current.isLoading).toBe(false)
        })

        expect(result.current.status).toBe('idle')
        expect(result.current.timeLeft).toBe(30)
        expect(result.current.typed).toBe('')
        expect(result.current.words).toBe('hello world test')
    })

    it('starts game on first input', async () => {
        const { result } = renderHook(() => useTypingEngine(30))

        await waitFor(() => expect(result.current.isLoading).toBe(false))

        act(() => {
            // Simulate typing 'h'
            const event = { target: { value: 'h' } } as React.ChangeEvent<HTMLInputElement>
            result.current.handleInputChange(event)
        })

        expect(result.current.status).toBe('run')
        expect(result.current.typed).toBe('h')
    })

    it('calculates wpm and accuracy correctly', async () => {
        const { result } = renderHook(() => useTypingEngine(60)) // 60s duration

        await waitFor(() => expect(result.current.isLoading).toBe(false))

        // Switch to fake timers BEFORE starting the game
        vi.useFakeTimers()

        // Start game
        act(() => {
            result.current.handleInputChange({ target: { value: 'h' } } as any)
        })

        // Advance time by 30 seconds
        act(() => {
            vi.advanceTimersByTime(30000)
        })

        // Type "hello" correctly
        act(() => {
            result.current.handleInputChange({ target: { value: 'hello' } } as any)
        })

        expect(result.current.stats.wpm).toBe(2)
        expect(result.current.stats.accuracy).toBe(100)
    })

    it('tracks errors correctly', async () => {
        const { result } = renderHook(() => useTypingEngine(30))

        await waitFor(() => expect(result.current.isLoading).toBe(false))

        act(() => {
            // "he" -> correct
            // "hex" -> 'x' should match 'l' -> error
            result.current.handleInputChange({ target: { value: 'hex' } } as any)
        })

        expect(result.current.typed).toBe('hex')
        expect(result.current.errors).toBe(1)
    })

    it('finishes game when time runs out', async () => {
        const { result } = renderHook(() => useTypingEngine(10))

        await waitFor(() => expect(result.current.isLoading).toBe(false))

        // Switch to fake timers
        vi.useFakeTimers()

        act(() => {
            result.current.handleInputChange({ target: { value: 'a' } } as any)
        })

        act(() => {
            vi.advanceTimersByTime(11000)
        })

        expect(result.current.status).toBe('finish')
    })
})
