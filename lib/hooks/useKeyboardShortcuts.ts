'use client'

import { useEffect, useCallback } from 'react'

interface KeyboardShortcutHandlers {
  onNumberKey?: (num: number) => void
  onEnter?: () => void
  onEscape?: () => void
  onUndo?: () => void
  enabled?: boolean
}

/**
 * Hook for game keyboard shortcuts
 * - Number keys (1-9) for color/option selection
 * - Enter for submit
 * - Escape to cancel
 * - Ctrl+Z / Cmd+Z for undo
 */
export function useKeyboardShortcuts({
  onNumberKey,
  onEnter,
  onEscape,
  onUndo,
  enabled = true,
}: KeyboardShortcutHandlers) {
  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (!enabled) return

      // Ignore if user is typing in an input
      if (
        event.target instanceof HTMLInputElement ||
        event.target instanceof HTMLTextAreaElement
      ) {
        return
      }

      // Number keys 1-9
      if (onNumberKey && event.key >= '1' && event.key <= '9') {
        event.preventDefault()
        onNumberKey(parseInt(event.key, 10) - 1) // Convert to 0-indexed
        return
      }

      // Enter key
      if (onEnter && event.key === 'Enter') {
        event.preventDefault()
        onEnter()
        return
      }

      // Escape key
      if (onEscape && event.key === 'Escape') {
        event.preventDefault()
        onEscape()
        return
      }

      // Undo (Ctrl+Z / Cmd+Z)
      if (onUndo && event.key === 'z' && (event.ctrlKey || event.metaKey)) {
        event.preventDefault()
        onUndo()
        return
      }
    },
    [enabled, onNumberKey, onEnter, onEscape, onUndo]
  )

  useEffect(() => {
    if (!enabled) return

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handleKeyDown, enabled])
}
