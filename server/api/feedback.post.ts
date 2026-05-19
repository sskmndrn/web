import { defineEventHandler, readBody, createError } from 'h3'
import { saveFeedback } from '../utils/database'

export default defineEventHandler(async (event) => {
  try {
    const body = await readBody(event)
    const { name, email, phone, message } = body

    if (!name || !message) {
      throw createError({
        statusCode: 400,
        statusMessage: 'Имя и сообщение обязательны для заполнения'
      })
    }

    const feedback = await saveFeedback({
      name,
      email: email || null,
      phone: phone || null,
      message
    })

    return {
      success: true,
      message: 'Сообщение отправлено! Мы свяжемся с вами в ближайшее время.',
      feedback
    }
  } catch (error: any) {
    console.error('Feedback error:', error)
    throw createError({
      statusCode: error.statusCode || 500,
      statusMessage: error.statusMessage || 'Ошибка при отправке сообщения'
    })
  }
})