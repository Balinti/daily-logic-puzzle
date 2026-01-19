'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { User, Settings, LogOut, Crown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Badge } from '@/components/ui/badge'
import { ThemeToggle } from '@/components/app/ThemeToggle'
import { createClient } from '@/lib/supabase/client'
import { GoogleAuth } from "@/components/GoogleAuth"
import { useRouter } from 'next/navigation'

interface TopNavProps {
  user?: {
    id: string
    display_name: string
    avatar_url: string | null
  }
  entitlement?: {
    plan: string
    status: string
  }
}

export function TopNav({ user, entitlement }: TopNavProps) {
  const pathname = usePathname()
  const router = useRouter()
  const supabase = createClient()

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    router.push('/')
    router.refresh()
  }

  const isPaid = entitlement?.plan !== 'free' && entitlement?.status === 'active'

  const navItems = [
    { href: '/app', label: 'Dashboard', isActive: pathname === '/app' },
    { href: '/app/play', label: 'Daily Play', isActive: pathname.startsWith('/app/play') },
    { href: '/app/run/weekly', label: 'Weekly Run', isActive: pathname.startsWith('/app/run') },
    { href: '/app/leaderboards', label: 'Leaderboards', isActive: pathname.startsWith('/app/leaderboards') },
  ]

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-14 items-center px-4 lg:px-6">
        <Link 
          href="/app" 
          className="flex items-center gap-2 font-bold text-lg"
          aria-label="Pattern League - Go to dashboard"
        >
          <span className="text-2xl" aria-hidden="true">🧠</span>
          <span className="hidden sm:inline">Pattern League</span>
        </Link>

        <nav 
          id="main-nav" 
          className="ml-6 hidden md:flex items-center gap-4 text-sm"
          aria-label="Main navigation"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={item.isActive ? 'text-foreground font-medium' : 'text-muted-foreground hover:text-foreground'}
              aria-current={item.isActive ? 'page' : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <ThemeToggle />
          {!isPaid && (
            <Link href="/pricing" aria-label="Upgrade to League+ subscription">
              <Button variant="outline" size="sm" className="hidden sm:flex gap-1">
                <Crown className="h-4 w-4 text-yellow-500" aria-hidden="true" />
                Upgrade
              </Button>
            </Link>
          )}

          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="gap-2"
                  aria-label={`User menu for ${user.display_name}`}
                  aria-haspopup="menu"
                >
                  {user.avatar_url ? (
                    <img
                      src={user.avatar_url}
                      alt=""
                      className="h-6 w-6 rounded-full"
                      aria-hidden="true"
                    />
                  ) : (
                    <User className="h-4 w-4" aria-hidden="true" />
                  )}
                  <span className="hidden sm:inline">{user.display_name}</span>
                  {isPaid && (
                    <Badge variant="secondary" className="ml-1 text-xs">
                      League+
                    </Badge>
                  )}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48" role="menu">
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/app/profile" role="menuitem">
                    <User className="mr-2 h-4 w-4" aria-hidden="true" />
                    Profile
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/app/stats" role="menuitem">
                    <span className="mr-2" aria-hidden="true">📊</span>
                    Stats
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/app/settings" role="menuitem">
                    <Settings className="mr-2 h-4 w-4" aria-hidden="true" />
                    Settings
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleSignOut} role="menuitem">
                  <LogOut className="mr-2 h-4 w-4" aria-hidden="true" />
                  Sign out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <GoogleAuth />
          )}
        </div>
      </div>
    </header>
  )
}
