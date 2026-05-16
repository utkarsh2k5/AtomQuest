import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import {
  MOCK_USERS,
  type User,
  type UserRole,
} from '../data/mockData'

interface AuthContextValue {
  user: User | null
  error: string | null
  login: (email: string, password: string) => boolean
  loginAsRole: (role: UserRole) => void
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

const STORAGE_KEY = 'atomquest_user'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (!stored) return null
    try {
      return JSON.parse(stored) as User
    } catch {
      return null
    }
  })
  const [error, setError] = useState<string | null>(null)

  const persist = useCallback((next: User | null) => {
    setUser(next)
    if (next) localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    else localStorage.removeItem(STORAGE_KEY)
  }, [])

  const login = useCallback((email: string, _password: string) => {
    setError(null)
    const match = Object.values(MOCK_USERS).find(
      (u) => u.email.toLowerCase() === email.toLowerCase(),
    )
    if (match) {
      persist(match)
      return true
    }
    setError('Invalid credentials. Try a demo login or use a mock user email.')
    return false
  }, [persist])

  const loginAsRole = useCallback(
    (role: UserRole) => {
      setError(null)
      persist(MOCK_USERS[role])
    },
    [persist],
  )

  const logout = useCallback(() => {
    setError(null)
    persist(null)
  }, [persist])

  const value = useMemo(
    () => ({ user, error, login, loginAsRole, logout }),
    [user, error, login, loginAsRole, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
