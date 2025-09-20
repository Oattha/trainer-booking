import { useEffect, useState } from "react"
import { api } from "../../lib/api"
import { FiCalendar, FiMapPin, FiUser } from "react-icons/fi"

type Booking = {
  id: number
  status: string
  trainer: { id: number; name: string }
  date: string
  location: string
}

export default function MyBookings() {
  const [bookings, setBookings] = useState<Booking[]>([])

  useEffect(() => {
    api
      .get("/bookings/me")
      .then((res) => setBookings(res.data))
      .catch((err) => console.error("Failed to load my bookings", err))
  }, [])

  return (
    <div className="max-w-4xl mx-auto py-10 px-4">
      {/* Header */}
      <h2 className="text-3xl font-extrabold text-center mb-8 bg-gradient-to-r from-green-600 to-emerald-400 bg-clip-text text-transparent">
        การจองของฉัน
      </h2>

      {bookings.length === 0 ? (
        <p className="text-center text-gray-500">ยังไม่มีการจอง ✨</p>
      ) : (
        <div className="space-y-6">
          {bookings.map((b) => (
            <div
              key={b.id}
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition p-6 flex justify-between items-center"
            >
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-lg font-semibold text-gray-800">
                  <FiUser className="text-green-600" />
                  เทรนเนอร์: {b.trainer.name}
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <FiCalendar className="text-gray-400" />
                  วันที่: {new Date(b.date).toLocaleString()}
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <FiMapPin className="text-gray-400" />
                  สถานที่: {b.location}
                </div>
              </div>

              <span
                className={`px-4 py-1.5 rounded-full text-sm font-medium shadow-md capitalize
                  ${
                    b.status === "pending"
                      ? "bg-yellow-100 text-yellow-700 border border-yellow-300"
                      : b.status === "approved"
                      ? "bg-green-100 text-green-700 border border-green-300"
                      : b.status === "rejected"
                      ? "bg-red-100 text-red-700 border border-red-300"
                      : "bg-gray-100 text-gray-700 border border-gray-300"
                  }`}
              >
                {b.status}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
