'use client'

export function SkipLinks() {
  return (
    <div className="sr-only focus-within:not-sr-only">
      <a
        href="#main-content"
        className="fixed top-0 left-0 z-[100] bg-primary text-primary-foreground px-4 py-2 font-medium focus:not-sr-only focus:outline-none focus:ring-2 focus:ring-ring"
      >
        Skip to main content
      </a>
      <a
        href="#main-nav"
        className="fixed top-0 left-40 z-[100] bg-primary text-primary-foreground px-4 py-2 font-medium focus:not-sr-only focus:outline-none focus:ring-2 focus:ring-ring"
      >
        Skip to navigation
      </a>
    </div>
  )
}
