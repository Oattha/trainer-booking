import { Routes, Route } from "react-router-dom"
import Navbar from "./components/Navbar"
import Trainers from "./pages/Trainers"
import TrainerDetail from "./pages/TrainerDetail"
import Register from "./pages/Register"
import Login from "./pages/Login"
import NotFound from "./pages/NotFound"

import AdminDashboard from "./admin/AdminDashboard"
import UsersTable from "./admin/UsersTable"
import TrainersTable from "./admin/TrainersTable"
import BookingsTable from "./admin/BookingsTable"
import ProtectedRoute from "./components/ProtectedRoute"

// ✅ import หน้า user bookings
import MyBookings from "./pages/user/MyBookings"

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Routes>
        {/* Public Routes พร้อม Navbar */}
        <Route
          path="/"
          element={
            <>
              <Navbar />
              <div className="max-w-7xl mx-auto px-4 py-6">
                <h1 className="text-3xl font-bold text-center text-green-700">
                  Welcome to Trainer Booking
                </h1>
                <p className="text-center text-gray-600 mt-2">
                  เลือกเทรนเนอร์ที่เหมาะกับคุณแล้วจองได้เลย 🚀
                </p>
              </div>
            </>
          }
        />

        {/* ✅ หน้า Trainer list */}
        <Route
          path="/trainers"
          element={
            <>
              <Navbar />
              <Trainers />
            </>
          }
        />

        <Route
          path="/trainers/:id"
          element={
            <>
              <Navbar />
              <TrainerDetail />
            </>
          }
        />

        <Route
          path="/register"
          element={
            <>
              <Navbar />
              <Register />
            </>
          }
        />
        <Route
          path="/login"
          element={
            <>
              <Navbar />
              <Login />
            </>
          }
        />

        {/* ✅ User Protected Route */}
        <Route
          path="/my-bookings"
          element={
            <ProtectedRoute>
              <>
                <Navbar />
                <MyBookings />
              </>
            </ProtectedRoute>
          }
        />

        {/* ✅ Admin Protected Routes */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          }
        >
          <Route path="users" element={<UsersTable />} />
          <Route path="trainers" element={<TrainersTable />} />
          <Route path="bookings" element={<BookingsTable />} />
        </Route>

        {/* 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  )
}
