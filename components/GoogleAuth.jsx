'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { LogOut } from 'lucide-react'

// Hardcoded Supabase configuration - shared across all apps
const SUPABASE_URL = 'https://api.srv936332.hstgr.cloud'
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyAgCiAgICAicm9sZSI6ICJhbm9uIiwKICAgICJpc3MiOiAic3VwYWJhc2UtZGVtbyIsCiAgICAiaWF0IjogMTY0MTc2OTIwMCwKICAgICJleHAiOiAxNzk5NTM1NjAwCn0.dc_X5iR_VP_qT0zsiyj_I_OZ2T9FtRU2BBNWN8Bu4GE'
const APP_SLUG = 'pattern-memory-challenge'

let supabaseClient = null

async function getSupabaseClient() {
  if (supabaseClient) return supabaseClient

  // Dynamically load Supabase from CDN if not already loaded
  if (typeof window !== 'undefined' && !window.supabase) {
    await new Promise((resolve, reject) => {
      const script = document.createElement('script')
      script.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js'
      script.onload = resolve
      script.onerror = reject
      document.head.appendChild(script)
    })
  }

  if (typeof window !== 'undefined' && window.supabase) {
    supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
    return supabaseClient
  }

  return null
}

// Track user login - upsert to user_tracking table
async function trackUserLogin(user) {
  const client = await getSupabaseClient()
  if (!client || !user) return

  try {
    // Try to update existing record first
    const { data: existing } = await client
      .from('user_tracking')
      .select('login_cnt')
      .eq('user_id', user.id)
      .eq('app', APP_SLUG)
      .single()

    if (existing) {
      // Update: increment login_cnt and update last_login_ts
      await client
        .from('user_tracking')
        .update({
          login_cnt: existing.login_cnt + 1,
          last_login_ts: new Date().toISOString(),
          email: user.email,
        })
        .eq('user_id', user.id)
        .eq('app', APP_SLUG)
    } else {
      // Insert new record
      await client
        .from('user_tracking')
        .insert({
          user_id: user.id,
          email: user.email,
          app: APP_SLUG,
          login_cnt: 1,
          last_login_ts: new Date().toISOString(),
        })
    }
  } catch (error) {
    console.error('Error tracking user login:', error)
  }
}

export function GoogleAuth() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true

    async function initAuth() {
      const client = await getSupabaseClient()
      if (!client || !mounted) return

      // Get initial session
      const { data: { session } } = await client.auth.getSession()
      if (mounted && session?.user) {
        setUser(session.user)
      }
      if (mounted) setLoading(false)

      // Listen for auth changes
      const { data: { subscription } } = client.auth.onAuthStateChange(
        async (event, session) => {
          if (!mounted) return

          if (event === 'SIGNED_IN' && session?.user) {
            setUser(session.user)
            await trackUserLogin(session.user)
          } else if (event === 'SIGNED_OUT') {
            setUser(null)
          }
        }
      )

      return () => {
        subscription?.unsubscribe()
      }
    }

    initAuth()

    return () => {
      mounted = false
    }
  }, [])

  const signInWithGoogle = async () => {
    const client = await getSupabaseClient()
    if (!client) return

    setLoading(true)
    const { error } = await client.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: window.location.origin + window.location.pathname,
      },
    })

    if (error) {
      console.error('Error signing in with Google:', error)
      setLoading(false)
    }
  }

  const signOut = async () => {
    const client = await getSupabaseClient()
    if (!client) return

    setLoading(true)
    await client.auth.signOut()
    setUser(null)
    setLoading(false)
  }

  if (loading) {
    return (
      <Button variant="outline" size="sm" disabled>
        Loading...
      </Button>
    )
  }

  if (user) {
    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="sm" className="gap-2">
            {user.user_metadata?.avatar_url ? (
              <img
                src={user.user_metadata.avatar_url}
                alt=""
                className="h-5 w-5 rounded-full"
              />
            ) : null}
            <span className="max-w-[150px] truncate">{user.email}</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onClick={signOut}>
            <LogOut className="mr-2 h-4 w-4" />
            Sign Out
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    )
  }

  return (
    <Button variant="outline" size="sm" onClick={signInWithGoogle} className="gap-2">
      <svg className="h-4 w-4" viewBox="0 0 24 24">
        <path
          fill="currentColor"
          d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
        />
        <path
          fill="currentColor"
          d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        />
        <path
          fill="currentColor"
          d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
        />
        <path
          fill="currentColor"
          d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
        />
      </svg>
      Sign in with Google
    </Button>
  )
}

export { getSupabaseClient, trackUserLogin }
