import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import { api } from "../lib/api"
import { FiMapPin, FiCalendar, FiCheckCircle } from "react-icons/fi"

type Trainer = {
  id: number
  name: string
  specialty: string
  bio: string
  imageUrl?: string
}

export default function TrainerDetail() {
  const { id } = useParams()
  const [trainer, setTrainer] = useState<Trainer | null>(null)
  const [date, setDate] = useState("")
  const [location, setLocation] = useState("")

  useEffect(() => {
    if (id) {
      api.get(`/trainers/${id}`).then((res) => setTrainer(res.data))
    }
  }, [id])

  async function requestBooking(e: React.FormEvent) {
    e.preventDefault()
    await api.post("/bookings", { trainerId: Number(id), date, location })
    alert("ส่งคำขอแล้ว ✅")
  }

  if (!trainer)
    return <p className="text-center text-gray-500">Loading trainer...</p>

  return (
    <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 py-10 px-4">
      {/* Trainer Info */}
      <div className="md:col-span-2 bg-white rounded-2xl shadow-lg overflow-hidden">
        {trainer.imageUrl && (
          <img
            src={trainer.imageUrl}
            alt={trainer.name}
            className="w-full h-72 object-cover"
          />
        )}
        <div className="p-6">
          <h1 className="text-3xl font-extrabold text-gray-900">
            {trainer.name}
          </h1>
          <p className="text-green-600 font-medium">{trainer.specialty}</p>
          <p className="mt-4 text-gray-700 leading-relaxed">{trainer.bio}</p>
        </div>
      </div>

      {/* Booking Form */}
      <form
        onSubmit={requestBooking}
        className="bg-white rounded-2xl shadow-lg p-6 space-y-5"
      >
        <h3 className="text-xl font-bold text-gray-800 border-b pb-2">
          จองนัดหมาย
        </h3>

        <div className="relative">
          <FiCalendar className="absolute top-3 left-3 text-gray-400" />
          <input
            type="datetime-local"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full pl-10 pr-3 py-2 border rounded-lg focus:ring-2 focus:ring-green-400 outline-none"
            required
          />
        </div>

        <div className="relative">
          <FiMapPin className="absolute top-3 left-3 text-gray-400" />
          <input
            placeholder="สถานที่"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full pl-10 pr-3 py-2 border rounded-lg focus:ring-2 focus:ring-green-400 outline-none"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-green-500 to-emerald-400 text-white py-2.5 rounded-lg shadow-md hover:opacity-90 transition"
        >
          <FiCheckCircle />
          ส่งคำขอ
        </button>
      </form>
    </div>
  )
}
