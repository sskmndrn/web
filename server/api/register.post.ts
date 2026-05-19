import { defineEventHandler, readBody, createError } from 'h3'
import bcrypt from 'bcrypt'
import { createUser, getUserByEmail, getUserByPhone } from '../utils/database'

export default defineEventHandler(async (event) => {
  try {
    const body = await readBody(event)
    const { firstName, lastName, email, phone, password } = body

    if (!firstName || !lastName || !email || !phone || !password) {
      throw createError({
        statusCode: 400,
        statusMessage: 'Все поля обязательны для заполнения'
      })
    }

    const existingUserByEmail = await getUserByEmail(email)
    if (existingUserByEmail) {
      throw createError({
        statusCode: 409,
        statusMessage: 'Пользователь с таким email уже существует'
      })
    }

    const existingUserByPhone = await getUserByPhone(phone)
    if (existingUserByPhone) {
      throw createError({
        statusCode: 409,
        statusMessage: 'Пользователь с таким телефоном уже существует'
      })
    }

    const saltRounds = 10
    const passwordHash = await bcrypt.hash(password, saltRounds)

    const user = await createUser({
      first_name: firstName,
      last_name: lastName,
      email,
      phone,
      password_hash: passwordHash
    })

    return {
      success: true,
      message: 'Регистрация успешна',
      user
    }
  } catch (error: any) {
    console.error('Register error:', error)
    throw createError({
      statusCode: error.statusCode || 500,
      statusMessage: error.statusMessage || 'Ошибка при регистрации'
    })
  }
})