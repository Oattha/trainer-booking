import multer from "multer"
import path from "path"

// ตั้งค่า storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(process.cwd(), "public", "uploads")) // เก็บไฟล์ที่ public/uploads
  },
  filename: (req, file, cb) => {
    const uniqueName =
      file.fieldname + "-" + Date.now() + path.extname(file.originalname)
    cb(null, uniqueName)
  },
})

export const upload = multer({ storage })
