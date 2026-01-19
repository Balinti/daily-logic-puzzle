import { getUserWithProfile } from '@/lib/auth/requireUser'
import { AppShell } from '@/components/app/AppShell'

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const userData = await getUserWithProfile()

  // App works without login - user data is optional
  return (
    <AppShell
      user={userData ? {
        id: userData.user.id,
        display_name: userData.profile?.display_name || userData.user.email?.split('@')[0] || 'Player',
        avatar_url: userData.profile?.avatar_url || null,
      } : undefined}
      entitlement={userData?.entitlement || undefined}
    >
      {children}
    </AppShell>
  )
}
