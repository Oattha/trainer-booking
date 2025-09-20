import { useEffect, useState } from "react"
import { api } from "../lib/api"

type Booking = {
  id: number
  status: "pending" | "approved" | "rejected" | "completed"
  user: { id: number; name: string; email: string }
  trainer: { id: number; name: string }
  date: string
  location: string
}

export default function BookingsTable() {
  const [bookings, setBookings] = useState<Booking[]>([])

  async function loadBookings() {
    try {
      const res = await api.get("/admin/bookings")
      setBookings(res.data)
    } catch (err) {
      console.error("Failed to load bookings", err)
    }
  }

  useEffect(() => {
    loadBookings()
  }, [])

  // ✅ เพิ่ม type "unapprove"
  async function handleAction(
    id: number,
    action: "approve" | "reject" | "unapprove"
  ) {
    try {
      await api.put(`/admin/bookings/${id}/${action}`)
      await loadBookings()
    } catch (err) {
      console.error(`Failed to ${action} booking`, err)
    }
  }

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Bookings</h2>
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-100 text-left">
            <th className="p-2 border">ID</th>
            <th className="p-2 border">User</th>
            <th className="p-2 border">Trainer</th>
            <th className="p-2 border">Status</th>
            <th className="p-2 border">Scheduled</th>
            <th className="p-2 border">Location</th>
            <th className="p-2 border">Actions</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map((b) => (
            <tr key={b.id}>
              <td className="p-2 border">{b.id}</td>
              <td className="p-2 border">{b.user.name}</td>
              <td className="p-2 border">{b.trainer.name}</td>
              <td className="p-2 border">{b.status}</td>
              <td className="p-2 border">
                {new Date(b.date).toLocaleString()}
              </td>
              <td className="p-2 border">{b.location}</td>
              <td className="p-2 border space-x-2">
                {/* ✅ ปุ่มอนุมัติ ↔ ยกเลิกอนุมัติ */}
                <button
                  onClick={() =>
                    handleAction(
                      b.id,
                      b.status === "approved" ? "unapprove" : "approve"
                    )
                  }
                  className={`px-3 py-1 rounded text-white ${
                    b.status === "approved" ? "bg-gray-600" : "bg-green-600"
                  }`}
                >
                  {b.status === "approved"
                    ? "↩️ ยกเลิกอนุมัติ"
                    : "✅ อนุมัติ"}
                </button>

                {/* ✅ ปุ่มปฏิเสธ/ยกเลิกปฏิเสธ */}
                <button
                  onClick={() =>
                    handleAction(
                      b.id,
                      b.status === "rejected" ? "approve" : "reject"
                    )
                  }
                  className={`px-3 py-1 rounded text-white ${
                    b.status === "rejected" ? "bg-gray-600" : "bg-red-600"
                  }`}
                >
                  {b.status === "rejected"
                    ? "↩️ ยกเลิกปฏิเสธ"
                    : "❌ ปฏิเสธ"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
