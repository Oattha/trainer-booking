import { Navigate } from "react-router-dom"
import { useAuth } from "../store/auth"

type Props = {
  children: React.ReactNode
  role?: "admin" | "user"
}

export default function ProtectedRoute({ children, role }: Props) {
  const { user, token } = useAuth()

  // ❌ ถ้าไม่มี token = ยังไม่ล็อกอิน → เด้งไป login
  if (!token || !user) {
    return <Navigate to="/login" replace />
  }

  // ❌ ถ้ามี role ที่กำหนดไว้ แต่ user.role ไม่ตรง → เด้งไปหน้าแรก
  if (role && user.role !== role) {
    return <Navigate to="/" replace />
  }

  // ✅ ผ่านเงื่อนไขทั้งหมด → render children
  return <>{children}</>
}
