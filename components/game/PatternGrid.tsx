'use client'

import { motion } from 'framer-motion'
import { getColorHex } from '@/lib/game/generators/flashGrid'
import { cn } from '@/lib/utils/format'
import { useGridNavigation } from '@/lib/hooks/useGridNavigation'

interface PatternGridProps {
  grid: number[][]
  gridSize: number
  interactive: boolean
  showColors: boolean
  binaryMode?: boolean
  reducedMotion?: boolean
  onCellClick?: (row: number, col: number) => void
}

export function PatternGrid({
  grid,
  gridSize,
  interactive,
  showColors,
  binaryMode = false,
  reducedMotion = false,
  onCellClick,
}: PatternGridProps) {
  const cellSize = gridSize <= 3 ? 'w-20 h-20' : gridSize <= 4 ? 'w-16 h-16' : 'w-12 h-12'

  const {
    setCellRef,
    handleKeyDown,
    setFocusedCell,
    getTabIndex,
  } = useGridNavigation({
    gridSize,
    interactive,
    onSelect: onCellClick,
  })

  const ariaLabel = interactive
    ? `${gridSize} by ${gridSize} pattern grid. Use arrow keys to navigate, Enter or Space to select.`
    : `${gridSize} by ${gridSize} pattern grid`

  return (
    <div
      className="inline-grid gap-2 p-4 bg-background rounded-xl shadow-inner mx-auto"
      style={{
        gridTemplateColumns: `repeat(${gridSize}, 1fr)`,
      }}
      role="grid"
      aria-label={ariaLabel}
    >
      {grid.map((row, rowIndex) =>
        row.map((cell, colIndex) => {
          const isActive = cell !== -1
          const backgroundColor = isActive && showColors
            ? binaryMode
              ? 'hsl(var(--primary))'
              : getColorHex(cell)
            : 'hsl(var(--muted))'

          // Animation props that respect reduced motion
          const motionProps = reducedMotion
            ? {}
            : {
                initial: isActive && showColors ? { scale: 0 } : {},
                animate: { scale: 1 },
                transition: { delay: (rowIndex * gridSize + colIndex) * 0.02 },
              }

          return (
            <motion.button
              key={`${rowIndex}-${colIndex}`}
              ref={(el) => setCellRef(rowIndex, colIndex, el)}
              {...motionProps}
              className={cn(
                cellSize,
                'rounded-lg transition-colors',
                'focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2',
                interactive && 'cursor-pointer hover:ring-2 hover:ring-primary hover:ring-offset-2',
                !interactive && 'cursor-default'
              )}
              style={{ backgroundColor }}
              onClick={() => interactive && onCellClick?.(rowIndex, colIndex)}
              onKeyDown={(e) => handleKeyDown(e, rowIndex, colIndex)}
              onFocus={() => setFocusedCell({ row: rowIndex, col: colIndex })}
              disabled={!interactive}
              role="gridcell"
              aria-label={`Cell at row ${rowIndex + 1}, column ${colIndex + 1}${isActive ? ', filled' : ', empty'}`}
              aria-selected={isActive}
              tabIndex={getTabIndex(rowIndex, colIndex)}
            />
          )
        })
      )}
    </div>
  )
}
