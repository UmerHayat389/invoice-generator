import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import helmet from 'helmet'
import morgan from 'morgan'
import rateLimit from 'express-rate-limit'

import connectDB from './config/db.js'
import authRoutes    from './routes/auth.js'
import invoiceRoutes from './routes/invoices.js'
import clientRoutes  from './routes/clients.js'
import errorHandler  from './middleware/errorHandler.js'

dotenv.config()

const app = express()

// ── Connect Database ──
connectDB()

// ── Security Middleware ──
app.use(helmet())
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:3000',
  credentials: true,
}))

// ── Rate Limiting ──
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: 'Too many requests, please try again later.',
})
app.use('/api', limiter)

// ── Body Parser ──
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true }))

// ── Logger ──
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'))
}

// ── Health Check ──
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: '✅ Invoice Generator API is running',
    version: '1.0.0',
  })
})

// ── Routes ──
app.use('/api/auth',     authRoutes)
app.use('/api/invoices', invoiceRoutes)
app.use('/api/clients',  clientRoutes)

// ── 404 Handler ──
app.use((req, res) => {
  res.status(404).json({ message: `Route ${req.originalUrl} not found` })
})

// ── Error Handler ──
app.use(errorHandler)

// ── Start Server ──
const PORT = process.env.PORT || 5000

const server = app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`)
  console.log(`📁 Environment: ${process.env.NODE_ENV}`)
})

// ── Handle Unhandled Rejections ──
process.on('unhandledRejection', (err) => {
  console.error(`❌ Unhandled Rejection: ${err.message}`)
  server.close(() => process.exit(1))
})

// ── Handle Uncaught Exceptions ──
process.on('uncaughtException', (err) => {
  console.error(`❌ Uncaught Exception: ${err.message}`)
  process.exit(1)
})

// ── Graceful Shutdown ──
process.on('SIGTERM', () => {
  console.log('👋 SIGTERM received — shutting down gracefully')
  server.close(() => {
    console.log('✅ Server closed')
    process.exit(0)
  })
})