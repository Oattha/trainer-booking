import { Link, useLocation } from "react-router-dom"

type Props = {
  onLogout: () => void
}

export default function AdminNavbar({ onLogout }: Props) {
  const location = useLocation()

  const navItems = [
    { path: "/admin/users", label: "Users" },
    { path: "/admin/trainers", label: "Trainers" },
    { path: "/admin/bookings", label: "Bookings" },
  ]

  return (
    <div className="h-screen w-64 bg-gray-800 text-white flex flex-col">
      {/* Logo / Title */}
      <div className="px-6 py-4 border-b border-gray-700">
        <span className="font-bold text-xl">Admin Dashboard</span>
      </div>

      {/* Menu Items */}
      <nav className="flex-1 px-4 py-6 space-y-2">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`block px-3 py-2 rounded-md ${
              location.pathname === item.path
                ? "bg-gray-700 text-blue-400 font-semibold"
                : "hover:bg-gray-700 hover:text-gray-200"
            }`}
          >
            {item.label}
          </Link>
        ))}
      </nav>

      {/* Logout Button */}
      <div className="px-4 py-4 border-t border-gray-700">
        <button
          onClick={onLogout}
          className="w-full bg-red-500 hover:bg-red-600 px-4 py-2 rounded-md"
        >
          Logout
        </button>
      </div>
    </div>
  )
}
