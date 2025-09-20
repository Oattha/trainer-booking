import { Link, useNavigate } from "react-router-dom"
import { useAuth } from "../store/auth"

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate("/login")
  }

  return (
    <nav className="sticky top-0 z-50 border-b border-white/20 
                   bg-white/40 backdrop-blur-md shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-extrabold bg-gradient-to-r from-green-600 to-emerald-400 
                     bg-clip-text text-transparent tracking-tight hover:scale-105 transition"
        >
          Trainer Booking
        </Link>

        {/* Menu */}
        <div className="flex gap-6 items-center">
<Link
  to="/trainers"
  className="text-gray-700 font-medium hover:text-green-600 transition"
>
  Trainers
</Link>

          {user ? (
            <>
              <Link
                to="/my-bookings"
                className="text-gray-700 font-medium hover:text-green-600 transition"
              >
                My Bookings
              </Link>

              <span className="font-semibold text-gray-900 bg-gray-100 px-3 py-1 rounded-full shadow-sm">
                {user.name}
              </span>

              <button
                onClick={handleLogout}
                className="px-4 py-1.5 rounded-full bg-gradient-to-r from-red-500 to-pink-500 
                           text-white font-medium shadow hover:opacity-90 transition"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="px-4 py-1.5 rounded-full border border-green-500 text-green-600 
                           font-medium hover:bg-green-500 hover:text-white transition"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="px-4 py-1.5 rounded-full bg-gradient-to-r from-green-500 to-emerald-400 
                           text-white font-medium shadow hover:opacity-90 transition"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}
