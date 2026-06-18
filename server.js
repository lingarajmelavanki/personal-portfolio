import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import { rateLimit } from 'express-rate-limit'
import contactRouter from './src/routes/contact.js'

const app = express()
const PORT = process.env.PORT || 5000

// ── Security headers ───────────────────────────────────────────
app.use(helmet())

// ── CORS ──────────────────────────────────────────────────────
app.use(
  cors({
    origin: [
      process.env.FRONTEND_URL || 'http://localhost:3000',
      'http://localhost:5173', // Vite default dev port
    ],
    methods: ['GET', 'POST'],
    allowedHeaders: ['Content-Type'],
    credentials: false,
  })
)

// ── Body parsing ───────────────────────────────────────────────
app.use(express.json({ limit: '10kb' }))
app.use(express.urlencoded({ extended: true, limit: '10kb' }))

// ── Global rate limiter ───────────────────────────────────────
const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { success: false, message: 'Too many requests. Please try again later.' },
})
app.use(globalLimiter)

// ── Routes ────────────────────────────────────────────────────
app.use('/api/contact', contactRouter)

// ── Health check ──────────────────────────────────────────────
app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'lingaraj-portfolio-api',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  })
})

// ── 404 handler ───────────────────────────────────────────────
app.use((_req, res) => {
  res.status(404).json({ success: false, message: 'Route not found.' })
})

// ── Global error handler ──────────────────────────────────────
app.use((err, _req, res, _next) => {
  const statusCode = err.statusCode || 500
  console.error('[Error]', err.message)
  res.status(statusCode).json({
    success: false,
    message:
      process.env.NODE_ENV === 'development'
        ? err.message
        : 'An internal server error occurred.',
  })
})

// ── Start ─────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n🚀  Portfolio API running`)
  console.log(`   ↳  http://localhost:${PORT}/api/health`)
  console.log(`   ↳  Environment: ${process.env.NODE_ENV || 'development'}\n`)
})
