import { Bell, History, LayoutGrid, Menu, Search } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { Avatar } from '../ui'

interface TopBarProps {
  onMenuClick: () => void
  searchPlaceholder?: string
}

export function TopBar({
  onMenuClick,
  searchPlaceholder = 'Search objectives, teams...',
}: TopBarProps) {
  const { user } = useAuth()

  return (
    <header className="fixed right-0 top-0 z-40 flex h-16 w-full items-center justify-between border-b border-slate-100 bg-white px-4 lg:left-[280px] lg:w-[calc(100%-280px)] lg:px-10">
      <div className="flex flex-1 items-center gap-4">
        <button
          type="button"
          onClick={onMenuClick}
          className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>
        <div className="relative hidden w-full max-w-md sm:block">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            placeholder={searchPlaceholder}
            className="input pl-10"
          />
        </div>
      </div>
      <div className="flex items-center gap-2">
        <button
          type="button"
          className="rounded-full p-2 text-slate-500 transition-colors hover:bg-slate-100"
        >
          <Bell className="h-5 w-5" />
        </button>
        <button
          type="button"
          className="hidden rounded-full p-2 text-slate-500 transition-colors hover:bg-slate-100 sm:block"
        >
          <History className="h-5 w-5" />
        </button>
        <button
          type="button"
          className="hidden rounded-full p-2 text-slate-500 transition-colors hover:bg-slate-100 md:block"
        >
          <LayoutGrid className="h-5 w-5" />
        </button>
        {user && <Avatar name={user.name} src={user.avatar} size="sm" />}
      </div>
    </header>
  )
}
