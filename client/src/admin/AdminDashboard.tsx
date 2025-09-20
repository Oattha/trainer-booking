import { useEffect } from "react"
import { useAuth } from "../store/auth"
import { useNavigate, Outlet } from "react-router-dom"
import AdminNavbar from "./AdminNavbar"

export default function AdminDashboard() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  // ✅ กัน user ธรรมดาเข้า
  useEffect(() => {
    if (!user) {
      navigate("/login")
    } else if (user.role !== "admin") {
      navigate("/")
    }
  }, [user, navigate])

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* ✅ Sidebar */}
      <AdminNavbar onLogout={logout} />

      {/* ✅ Content Area */}
      <main className="flex-1 p-6">
        <Outlet />
      </main>
    </div>
  )
}
