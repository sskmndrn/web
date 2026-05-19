import { defineEventHandler, createError } from 'h3'
import { pool } from '../utils/database'

export default defineEventHandler(async (event) => {
  try {
    await pool.query('SELECT 1')
    return {
      status: 'healthy',
      timestamp: new Date().toISOString(),
      database: 'connected'
    }
  } catch (error) {
    console.error('Health check failed:', error)
    throw createError({
      statusCode: 503,
      statusMessage: 'Database connection failed'
    })
  }
})