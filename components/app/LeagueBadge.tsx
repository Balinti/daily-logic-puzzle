'use client'

import { getLeague, getProgressToNextLeague, LEAGUES } from '@/lib/game/leagues'
import { cn } from '@/lib/utils/format'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip'

interface LeagueBadgeProps {
  pr: number
  showProgress?: boolean
  size?: 'sm' | 'md' | 'lg'
}

export function LeagueBadge({ pr, showProgress = false, size = 'md' }: LeagueBadgeProps) {
  const league = getLeague(pr)
  const progress = getProgressToNextLeague(pr)

  const sizeClasses = {
    sm: 'text-xs px-2 py-0.5',
    md: 'text-sm px-2.5 py-1',
    lg: 'text-base px-3 py-1.5',
  }

  const tierSizeClasses = {
    sm: 'text-[10px] w-4 h-4',
    md: 'text-xs w-5 h-5',
    lg: 'text-sm w-6 h-6',
  }

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <div
            className="inline-flex flex-col items-start gap-1"
            role="status"
            aria-label={`League: ${league.name}, Tier ${league.tier} of ${LEAGUES.length}, Pattern Rating: ${pr.toLocaleString()}`}
          >
            <span
              className={cn(
                'inline-flex items-center gap-1.5 rounded-full font-medium',
                sizeClasses[size],
                league.bgClass,
                league.textClass
              )}
            >
              <span aria-hidden="true">{league.icon}</span>
              <span>{league.name}</span>
              {/* Tier indicator for colorblind accessibility */}
              <span
                className={cn(
                  'inline-flex items-center justify-center rounded-full bg-current/20 font-bold',
                  tierSizeClasses[size]
                )}
                aria-hidden="true"
                title={`Tier ${league.tierLabel}`}
              >
                {league.tierLabel}
              </span>
            </span>

            {showProgress && progress.next && (
              <div className="w-full space-y-1">
                <div
                  className="h-1.5 w-full bg-muted rounded-full overflow-hidden"
                  role="progressbar"
                  aria-valuenow={Math.round(progress.progress)}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={`Progress to ${progress.next.name}: ${Math.round(progress.progress)}%`}
                >
                  <div
                    className="h-full bg-primary transition-all duration-500"
                    style={{ width: `${progress.progress}%` }}
                  />
                </div>
                <p className="text-xs text-muted-foreground">
                  {progress.prNeeded} PR to {progress.next.name}
                </p>
              </div>
            )}
          </div>
        </TooltipTrigger>
        <TooltipContent>
          <p>Pattern Rating: {pr.toLocaleString()}</p>
          <p className="text-muted-foreground">
            Tier {league.tier} of {LEAGUES.length}
          </p>
          {progress.next && (
            <p className="text-muted-foreground">
              {progress.prNeeded} PR until {progress.next.name}
            </p>
          )}
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}
