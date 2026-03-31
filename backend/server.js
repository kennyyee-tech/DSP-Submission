require('dotenv').config()
const express = require('express')
const cors = require('cors')
const path = require('path')
const multer = require('multer')
const fs = require('fs')
const { v4: uuidv4 } = require('uuid')

const ordersRouter = require('./routes/orders')

const app = express()
const PORT = process.env.PORT || 3001

// --- Middleware ---
app.use(cors({ origin: process.env.CORS_ORIGIN || 'http://localhost:5173' }))
app.use(express.json({ limit: '50mb' }))
app.use(express.urlencoded({ extended: true, limit: '50mb' }))

// --- Static file serving for uploads ---
const UPLOADS_DIR = path.join(__dirname, 'uploads')
if (!fs.existsSync(UPLOADS_DIR)) fs.mkdirSync(UPLOADS_DIR, { recursive: true })
app.use('/uploads', express.static(UPLOADS_DIR))

// --- Multer storage ---
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const type = req.body.type || 'misc'
    const dir = path.join(UPLOADS_DIR, type)
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true })
    cb(null, dir)
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname)
    cb(null, `${uuidv4()}${ext}`)
  },
})

const upload = multer({
  storage,
  limits: { fileSize: 20 * 1024 * 1024 }, // 20MB
  fileFilter: (req, file, cb) => {
    const allowedMimes = [
      'image/jpeg', 'image/png', 'image/gif', 'image/webp', 'image/svg+xml',
      'font/ttf', 'font/otf', 'font/woff', 'font/woff2',
      'application/octet-stream', // fonts sometimes come as this
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    ]
    if (allowedMimes.includes(file.mimetype)) {
      cb(null, true)
    } else {
      // Allow by extension as fallback
      const ext = path.extname(file.originalname).toLowerCase()
      const allowedExts = ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.svg', '.ttf', '.otf', '.woff', '.woff2', '.pdf', '.doc', '.docx']
      if (allowedExts.includes(ext)) {
        cb(null, true)
      } else {
        cb(new Error(`File type not allowed: ${file.mimetype}`))
      }
    }
  },
})

// --- Upload route ---
app.post('/api/upload', upload.single('file'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'No file uploaded' })
  }
  const type = req.body.type || 'misc'
  const url = `/uploads/${type}/${req.file.filename}`
  return res.json({ url, filename: req.file.filename })
})

// --- API routes ---
app.use('/api/orders', ordersRouter)

// --- Health check ---
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

// --- Serve frontend build in production ---
if (process.env.NODE_ENV === 'production') {
  const distDir = path.join(__dirname, '..', 'dist')
  app.use(express.static(distDir))
  app.get('*', (req, res) => {
    res.sendFile(path.join(distDir, 'index.html'))
  })
}

// --- Error handler ---
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).json({ message: err.message || 'Internal server error' })
})

app.listen(PORT, () => {
  console.log(`\n🚀 DSP Backend running on http://localhost:${PORT}`)
  console.log(`   - API: http://localhost:${PORT}/api`)
  console.log(`   - Uploads: http://localhost:${PORT}/uploads\n`)
})
