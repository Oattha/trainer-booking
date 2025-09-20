import { create } from "zustand"

type User = {
  id: number
  name: string
  email: string
  role: "user" | "admin"   // ✅ เพิ่ม role ตรงนี้
}

type AuthState = {
  user: User | null
  token: string | null
  login: (token: string, user: User) => void
  logout: () => void
}

export const useAuth = create<AuthState>((set) => ({
  user: null,
  token: null,
  login: (token, user) => set({ user, token }),
  logout: () => set({ user: null, token: null }),
}))
