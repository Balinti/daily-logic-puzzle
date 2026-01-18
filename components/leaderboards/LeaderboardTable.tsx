'use client'

import { memo } from 'react'
import { motion } from 'framer-motion'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { formatRank, formatScore, formatAccuracy } from '@/lib/utils/format'
import { formatDuration } from '@/lib/utils/dates'
import { cn } from '@/lib/utils/format'

interface LeaderboardEntry {
  rank: number
  user: {
    id: string
    display_name: string
    avatar_url: string | null
  }
  score: number
  accuracy: number
  duration_ms: number
}

interface LeaderboardTableProps {
  entries: LeaderboardEntry[]
  currentUserId?: string
  loading?: boolean
}

interface LeaderboardRowProps {
  entry: LeaderboardEntry
  index: number
  isCurrentUser: boolean
}

const LeaderboardRow = memo(function LeaderboardRow({
  entry,
  index,
  isCurrentUser,
}: LeaderboardRowProps) {
  return (
    <motion.tr
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05 }}
      className={cn(
        'border-b transition-colors hover:bg-muted/50',
        isCurrentUser && 'bg-primary/5'
      )}
    >
      <TableCell className="font-medium">
        {formatRank(entry.rank)}
      </TableCell>
      <TableCell>
        <div className="flex items-center gap-2">
          {entry.user.avatar_url ? (
            <img
              src={entry.user.avatar_url}
              alt={`${entry.user.display_name}'s avatar`}
              className="w-6 h-6 rounded-full"
              loading="lazy"
            />
          ) : (
            <div
              className="w-6 h-6 rounded-full bg-muted flex items-center justify-center text-xs"
              aria-hidden="true"
            >
              {entry.user.display_name[0].toUpperCase()}
            </div>
          )}
          <span className={cn(
            isCurrentUser && 'font-medium'
          )}>
            {entry.user.display_name}
            {isCurrentUser && (
              <span className="ml-1 text-xs text-muted-foreground">(you)</span>
            )}
          </span>
        </div>
      </TableCell>
      <TableCell className="text-right font-medium">
        {formatScore(entry.score)}
      </TableCell>
      <TableCell className="text-right">
        {formatAccuracy(entry.accuracy)}
      </TableCell>
      <TableCell className="text-right font-mono text-sm">
        {formatDuration(entry.duration_ms)}
      </TableCell>
    </motion.tr>
  )
})

export function LeaderboardTable({
  entries,
  currentUserId,
  loading = false,
}: LeaderboardTableProps) {
  if (loading) {
    return (
      <div className="space-y-2" role="status" aria-label="Loading leaderboard">
        {Array.from({ length: 10 }).map((_, i) => (
          <div
            key={i}
            className="h-12 bg-muted animate-pulse rounded-lg"
            aria-hidden="true"
          />
        ))}
        <span className="sr-only">Loading leaderboard entries...</span>
      </div>
    )
  }

  if (entries.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground" role="status">
        No entries yet. Be the first to submit a score!
      </div>
    )
  }

  return (
    <Table aria-label="Leaderboard rankings">
      <TableHeader>
        <TableRow>
          <TableHead className="w-16" scope="col">Rank</TableHead>
          <TableHead scope="col">Player</TableHead>
          <TableHead className="text-right" scope="col">Score</TableHead>
          <TableHead className="text-right" scope="col">Accuracy</TableHead>
          <TableHead className="text-right" scope="col">Time</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {entries.map((entry, index) => (
          <LeaderboardRow
            key={entry.user.id}
            entry={entry}
            index={index}
            isCurrentUser={entry.user.id === currentUserId}
          />
        ))}
      </TableBody>
    </Table>
  )
}
