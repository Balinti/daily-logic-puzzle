import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Home, Gamepad2 } from 'lucide-react'

export default function AppNotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4">
      <div className="flex flex-col items-center text-center max-w-md">
        <div className="rounded-full bg-muted p-4 mb-6">
          <Gamepad2 className="h-12 w-12 text-muted-foreground" />
        </div>
        <h1 className="text-4xl font-bold mb-2">404</h1>
        <h2 className="text-xl font-semibold mb-2">Page not found</h2>
        <p className="text-muted-foreground mb-6">
          This game or page doesn&apos;t exist. Check the URL or head back to the dashboard.
        </p>
        <div className="flex gap-3">
          <Button asChild>
            <Link href="/dashboard">
              <Home className="mr-2 h-4 w-4" />
              Dashboard
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/play">
              <Gamepad2 className="mr-2 h-4 w-4" />
              Play Games
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
