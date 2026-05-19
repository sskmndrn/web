import { Pool } from 'pg'

// Читаем переменные окружения напрямую
const dbHost = process.env.DB_HOST || 'localhost'
const dbPort = parseInt(process.env.DB_PORT || '5432')
const dbName = process.env.DB_NAME || 'myapp'
const dbUser = process.env.DB_USER || 'myapp'
const dbPassword = process.env.DB_PASSWORD || 'postgres123'

console.log('🔍 Connecting to DB:', {
  host: dbHost,
  port: dbPort,
  database: dbName,
  user: dbUser,
  hasPassword: !!dbPassword
})

const pool = new Pool({
  host: dbHost,
  port: dbPort,
  database: dbName,
  user: dbUser,
  password: dbPassword,
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 5000,
})

pool.on('connect', () => {
  console.log('✅ PostgreSQL connected successfully')
})

pool.on('error', (err) => {
  console.error('❌ PostgreSQL error:', err)
})

export interface User {
  id: number
  first_name: string
  last_name: string
  email: string
  phone: string
  password_hash: string
  created_at: Date
}

export interface Comment {
  id: number
  user_id: number
  content: string
  likes: number
  dislikes: number
  created_at: Date
}

export interface Vote {
  id: number
  user_id: number
  comment_id: number
  vote_type: 'like' | 'dislike'
  created_at: Date
}

export interface Feedback {
  id: number
  name: string
  email: string | null
  phone: string | null
  message: string
  created_at: Date
}

export async function getUserByEmail(email: string): Promise<User | null> {
  const result = await pool.query(
    'SELECT * FROM users WHERE email = $1',
    [email.toLowerCase().trim()]
  )
  return result.rows[0] || null
}

export async function getUserByPhone(phone: string): Promise<User | null> {
  const cleanPhone = phone.replace(/\D/g, '')
  const result = await pool.query(
    'SELECT * FROM users WHERE regexp_replace(phone, \'\\D\', \'\', \'g\') = $1',
    [cleanPhone]
  )
  return result.rows[0] || null
}

export async function getUserById(id: number): Promise<Omit<User, 'password_hash'> | null> {
  const result = await pool.query(
    'SELECT id, first_name, last_name, email, phone, created_at FROM users WHERE id = $1',
    [id]
  )
  return result.rows[0] || null
}

export async function createUser(user: {
  first_name: string
  last_name: string
  email: string
  phone: string
  password_hash: string
}): Promise<Omit<User, 'password_hash'>> {
  const result = await pool.query(
    `INSERT INTO users (first_name, last_name, email, phone, password_hash) 
     VALUES ($1, $2, $3, $4, $5) 
     RETURNING id, first_name, last_name, email, phone, created_at`,
    [user.first_name, user.last_name, user.email.toLowerCase().trim(), user.phone, user.password_hash]
  )
  return result.rows[0]
}

export async function updateUserPassword(userId: number, passwordHash: string): Promise<void> {
  await pool.query(
    'UPDATE users SET password_hash = $1 WHERE id = $2',
    [passwordHash, userId]
  )
}

export async function getComments(): Promise<(Comment & { user_name: string })[]> {
  const result = await pool.query(
    `SELECT c.*, CONCAT(u.first_name, ' ', u.last_name) as user_name 
     FROM comments c 
     JOIN users u ON c.user_id = u.id 
     ORDER BY c.created_at DESC`
  )
  return result.rows
}

export async function getCommentsByUser(userId: number): Promise<Comment[]> {
  const result = await pool.query(
    'SELECT * FROM comments WHERE user_id = $1 ORDER BY created_at DESC',
    [userId]
  )
  return result.rows
}

export async function createComment(userId: number, content: string): Promise<Comment & { user_name: string }> {
  const result = await pool.query(
    `INSERT INTO comments (user_id, content) 
     VALUES ($1, $2) 
     RETURNING id, user_id, content, likes, dislikes, created_at`,
    [userId, content.trim()]
  )
  
  const user = await getUserById(userId)
  
  return {
    ...result.rows[0],
    user_name: `${user?.first_name} ${user?.last_name}`
  }
}

export async function deleteComment(commentId: number, userId: number): Promise<boolean> {
  const result = await pool.query(
    'DELETE FROM comments WHERE id = $1 AND user_id = $2 RETURNING id',
    [commentId, userId]
  )
  return result.rows.length > 0
}

export async function updateComment(commentId: number, userId: number, content: string): Promise<Comment | null> {
  const result = await pool.query(
    'UPDATE comments SET content = $1 WHERE id = $2 AND user_id = $3 RETURNING *',
    [content.trim(), commentId, userId]
  )
  return result.rows[0] || null
}

export async function getUserVote(userId: number, commentId: number): Promise<'like' | 'dislike' | null> {
  const result = await pool.query(
    'SELECT vote_type FROM votes WHERE user_id = $1 AND comment_id = $2',
    [userId, commentId]
  )
  return result.rows[0]?.vote_type || null
}

export async function updateVote(
  userId: number, 
  commentId: number, 
  voteType: 'like' | 'dislike'
): Promise<{ likes: number; dislikes: number; userVote: 'like' | 'dislike' | null }> {
  const client = await pool.connect()
  
  try {
    await client.query('BEGIN')
    
    const existingVote = await client.query(
      'SELECT vote_type FROM votes WHERE user_id = $1 AND comment_id = $2 FOR UPDATE',
      [userId, commentId]
    )
    
    let newUserVote: 'like' | 'dislike' | null = voteType
    
    if (existingVote.rows[0]) {
      if (existingVote.rows[0].vote_type === voteType) {
        await client.query(
          'DELETE FROM votes WHERE user_id = $1 AND comment_id = $2',
          [userId, commentId]
        )
        newUserVote = null
      } else {
        await client.query(
          'UPDATE votes SET vote_type = $1 WHERE user_id = $2 AND comment_id = $3',
          [voteType, userId, commentId]
        )
      }
    } else {
      await client.query(
        'INSERT INTO votes (user_id, comment_id, vote_type) VALUES ($1, $2, $3)',
        [userId, commentId, voteType]
      )
    }
    
    await client.query(
      `UPDATE comments SET 
        likes = (SELECT COUNT(*) FROM votes WHERE comment_id = $1 AND vote_type = 'like'),
        dislikes = (SELECT COUNT(*) FROM votes WHERE comment_id = $1 AND vote_type = 'dislike')
       WHERE id = $1`,
      [commentId]
    )
    
    const result = await client.query(
      'SELECT likes, dislikes FROM comments WHERE id = $1',
      [commentId]
    )
    
    await client.query('COMMIT')
    
    return {
      likes: result.rows[0].likes,
      dislikes: result.rows[0].dislikes,
      userVote: newUserVote
    }
  } catch (error) {
    await client.query('ROLLBACK')
    throw error
  } finally {
    client.release()
  }
}

export async function getCommentVotes(commentId: number): Promise<{ likes: number; dislikes: number }> {
  const result = await pool.query(
    'SELECT likes, dislikes FROM comments WHERE id = $1',
    [commentId]
  )
  return result.rows[0] || { likes: 0, dislikes: 0 }
}

export async function saveFeedback(feedback: {
  name: string
  email: string | null
  phone: string | null
  message: string
}): Promise<Feedback> {
  const result = await pool.query(
    `INSERT INTO feedback (name, email, phone, message) 
     VALUES ($1, $2, $3, $4) 
     RETURNING *`,
    [feedback.name.trim(), feedback.email?.trim() || null, feedback.phone?.trim() || null, feedback.message.trim()]
  )
  return result.rows[0]
}

export async function getAllFeedback(limit: number = 100): Promise<Feedback[]> {
  const result = await pool.query(
    'SELECT * FROM feedback ORDER BY created_at DESC LIMIT $1',
    [limit]
  )
  return result.rows
}

export async function getStats(): Promise<{
  totalUsers: number
  totalComments: number
  totalFeedback: number
  totalLikes: number
}> {
  const result = await pool.query(`
    SELECT 
      (SELECT COUNT(*) FROM users) as total_users,
      (SELECT COUNT(*) FROM comments) as total_comments,
      (SELECT COUNT(*) FROM feedback) as total_feedback,
      (SELECT COALESCE(SUM(likes), 0) FROM comments) as total_likes
  `)
  
  return {
    totalUsers: parseInt(result.rows[0].total_users),
    totalComments: parseInt(result.rows[0].total_comments),
    totalFeedback: parseInt(result.rows[0].total_feedback),
    totalLikes: parseInt(result.rows[0].total_likes)
  }
}

export { pool }