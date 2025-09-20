// src/admin/TrainersTable.tsx
import { useEffect, useState } from "react"
import { api } from "../lib/api"

type Trainer = {
  id: number
  name: string
  specialty: string
  bio: string
  imageUrl?: string | null
}

export default function TrainersTable() {
  const [trainers, setTrainers] = useState<Trainer[]>([])
  const [editingId, setEditingId] = useState<number | null>(null)

  // form state
  const [name, setName] = useState("")
  const [specialty, setSpecialty] = useState("")
  const [bio, setBio] = useState("")
  const [image, setImage] = useState<File | null>(null)

  // โหลด trainer ทั้งหมด
  const fetchTrainers = async () => {
    try {
      const res = await api.get("/trainers")
      setTrainers(res.data)
    } catch (err) {
      console.error("Failed to load trainers", err)
    }
  }

  useEffect(() => {
    fetchTrainers()
  }, [])

  // ✅ เพิ่มหรือแก้ไข
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const formData = new FormData()
      formData.append("name", name)
      formData.append("specialty", specialty)
      formData.append("bio", bio)
      if (image) formData.append("image", image)

      if (editingId) {
        // update
        await api.put(`/admin/trainers/${editingId}`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        })
      } else {
        // create
        await api.post("/admin/trainers", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        })
      }

      resetForm()
      fetchTrainers()
    } catch (err) {
      console.error("Failed to save trainer", err)
    }
  }

  // ✅ ลบ
  const handleDelete = async (id: number) => {
    if (!confirm("คุณต้องการลบ Trainer นี้หรือไม่?")) return
    try {
      await api.delete(`/admin/trainers/${id}`)
      fetchTrainers()
    } catch (err) {
      console.error("Failed to delete trainer", err)
    }
  }

  // ✅ set form ตอนกดแก้ไข
  const handleEdit = (t: Trainer) => {
    setEditingId(t.id)
    setName(t.name)
    setSpecialty(t.specialty)
    setBio(t.bio)
    setImage(null)
  }

  const resetForm = () => {
    setEditingId(null)
    setName("")
    setSpecialty("")
    setBio("")
    setImage(null)
  }

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Trainers</h2>

      {/* ฟอร์มเพิ่ม/แก้ไข */}
      <form
        onSubmit={handleSubmit}
        className="mb-6 p-4 border rounded bg-gray-50 space-y-4"
      >
        <div>
          <label className="block font-medium">Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full border px-3 py-2 rounded"
          />
        </div>

        <div>
          <label className="block font-medium">Specialty</label>
          <input
            type="text"
            value={specialty}
            onChange={(e) => setSpecialty(e.target.value)}
            required
            className="w-full border px-3 py-2 rounded"
          />
        </div>

        <div>
          <label className="block font-medium">Bio</label>
          <textarea
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            required
            className="w-full border px-3 py-2 rounded"
          />
        </div>

        <div>
          <label className="block font-medium">Image</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImage(e.target.files?.[0] || null)}
          />
        </div>

        <div className="flex gap-3">
          <button
            type="submit"
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
          >
            {editingId ? "Update Trainer" : "Add Trainer"}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="bg-gray-400 hover:bg-gray-500 text-white px-4 py-2 rounded"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {/* ตาราง */}
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-100 text-left">
            <th className="p-2 border">ID</th>
            <th className="p-2 border">Name</th>
            <th className="p-2 border">Specialty</th>
            <th className="p-2 border">Bio</th>
            <th className="p-2 border">Image</th>
            <th className="p-2 border">Actions</th>
          </tr>
        </thead>
        <tbody>
          {trainers.map((t) => (
            <tr key={t.id}>
              <td className="p-2 border">{t.id}</td>
              <td className="p-2 border">{t.name}</td>
              <td className="p-2 border">{t.specialty}</td>
              <td className="p-2 border">{t.bio}</td>
<td className="p-2 border">
  {t.imageUrl ? (
    <img
      src={t.imageUrl}   // ✅ Cloudinary URL
      alt={t.name}
      className="h-12 w-12 object-cover rounded"
    />
  ) : (
    "-"
  )}
</td>


              <td className="p-2 border space-x-2">
                <button
                  onClick={() => handleEdit(t)}
                  className="bg-yellow-400 hover:bg-yellow-500 text-white px-3 py-1 rounded"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(t.id)}
                  className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
