import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { api } from "../lib/api"
import { FiUser } from "react-icons/fi"

type Trainer = {
  id: number
  name: string
  specialty: string
  bio: string
  imageUrl?: string
}

export default function Trainers() {
  const [items, setItems] = useState<Trainer[]>([])

  useEffect(() => {
    api.get("/trainers").then((res) => setItems(res.data))
  }, [])

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-extrabold text-center mb-10 text-green-700">
        Meet Our Trainers
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {items.map((t) => (
          <Link
            to={`/trainers/${t.id}`}
            key={t.id}
            className="group bg-white rounded-2xl shadow-lg overflow-hidden 
                       hover:shadow-2xl transform hover:-translate-y-1 
                       transition duration-300"
          >
            {t.imageUrl ? (
              <img
                src={t.imageUrl} // ✅ ใช้ Cloudinary URL ตรง ๆ
                alt={t.name}
                className="w-full h-48 object-cover group-hover:scale-105 transition duration-300"
              />
            ) : (
              <div className="h-48 flex items-center justify-center bg-gradient-to-br from-green-100 to-emerald-200">
                <FiUser className="text-6xl text-green-600 opacity-70" />
              </div>
            )}

            <div className="p-5">
              <h2 className="text-lg font-bold text-gray-800 group-hover:text-green-600 transition">
                {t.name}
              </h2>
              <p className="text-sm text-gray-500">{t.specialty}</p>
              <p className="mt-2 text-sm text-gray-600 line-clamp-2">
                {t.bio}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
