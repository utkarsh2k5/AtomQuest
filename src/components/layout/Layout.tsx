import { useState, type ReactNode } from 'react'
import { Outlet } from 'react-router-dom'
import { Sidebar } from './Sidebar'
import { TopBar } from './TopBar'

interface LayoutProps {
  searchPlaceholder?: string
}

export function Layout({ searchPlaceholder }: LayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
      <TopBar
        onMenuClick={() => setMobileOpen(true)}
        searchPlaceholder={searchPlaceholder}
      />
      <main className="lg:ml-[280px]">
        <div className="mx-auto max-w-container px-4 pb-12 pt-20 lg:px-10">
          <Outlet />
        </div>
      </main>
    </div>
  )
}

export function PageWrapper({ children }: { children: ReactNode }) {
  return <div className="animate-fade-in space-y-8">{children}</div>
}
