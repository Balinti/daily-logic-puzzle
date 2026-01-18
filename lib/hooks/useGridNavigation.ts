import { useState, useCallback, useRef, useEffect, RefObject } from 'react'

interface GridNavigationOptions {
  gridSize: number
  interactive: boolean
  onSelect?: (row: number, col: number) => void
}

interface GridNavigationResult {
  focusedCell: { row: number; col: number } | null
  setFocusedCell: (cell: { row: number; col: number } | null) => void
  cellRefs: RefObject<Map<string, HTMLButtonElement>>
  setCellRef: (row: number, col: number, el: HTMLButtonElement | null) => void
  handleKeyDown: (e: React.KeyboardEvent, row: number, col: number) => void
  focusCell: (row: number, col: number) => void
  getTabIndex: (row: number, col: number) => number
}

export function useGridNavigation({
  gridSize,
  interactive,
  onSelect,
}: GridNavigationOptions): GridNavigationResult {
  const [focusedCell, setFocusedCell] = useState<{ row: number; col: number } | null>(null)
  const cellRefs = useRef<Map<string, HTMLButtonElement>>(new Map())

  const setCellRef = useCallback((row: number, col: number, el: HTMLButtonElement | null) => {
    const key = `${row}-${col}`
    if (el) {
      cellRefs.current.set(key, el)
    } else {
      cellRefs.current.delete(key)
    }
  }, [])

  const focusCell = useCallback((row: number, col: number) => {
    const key = `${row}-${col}`
    const cell = cellRefs.current.get(key)
    if (cell) {
      cell.focus()
      setFocusedCell({ row, col })
    }
  }, [])

  const handleKeyDown = useCallback((e: React.KeyboardEvent, row: number, col: number) => {
    if (!interactive) return

    let newRow = row
    let newCol = col
    let handled = false

    switch (e.key) {
      case 'ArrowUp':
        newRow = Math.max(0, row - 1)
        handled = true
        break
      case 'ArrowDown':
        newRow = Math.min(gridSize - 1, row + 1)
        handled = true
        break
      case 'ArrowLeft':
        newCol = Math.max(0, col - 1)
        handled = true
        break
      case 'ArrowRight':
        newCol = Math.min(gridSize - 1, col + 1)
        handled = true
        break
      case 'Home':
        if (e.ctrlKey) {
          newRow = 0
          newCol = 0
        } else {
          newCol = 0
        }
        handled = true
        break
      case 'End':
        if (e.ctrlKey) {
          newRow = gridSize - 1
          newCol = gridSize - 1
        } else {
          newCol = gridSize - 1
        }
        handled = true
        break
      case 'Enter':
      case ' ':
        onSelect?.(row, col)
        handled = true
        break
    }

    if (handled) {
      e.preventDefault()
      if (newRow !== row || newCol !== col) {
        focusCell(newRow, newCol)
      }
    }
  }, [interactive, gridSize, onSelect, focusCell])

  // Auto-focus first cell when grid becomes interactive
  useEffect(() => {
    if (interactive && focusedCell === null) {
      const timer = setTimeout(() => {
        focusCell(0, 0)
      }, 100)
      return () => clearTimeout(timer)
    }
  }, [interactive, focusedCell, focusCell])

  const getTabIndex = useCallback((row: number, col: number): number => {
    if (!interactive) return -1
    const isFocused = focusedCell?.row === row && focusedCell?.col === col
    return isFocused ? 0 : -1
  }, [interactive, focusedCell])

  return {
    focusedCell,
    setFocusedCell,
    cellRefs,
    setCellRef,
    handleKeyDown,
    focusCell,
    getTabIndex,
  }
}
