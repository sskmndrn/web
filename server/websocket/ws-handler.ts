import { defineWebSocketHandler } from 'nitro/websocket'
import { 
  getComments, 
  createComment, 
  updateVote, 
  getUserById,
  getUserVote 
} from '../utils/database'

interface Client {
  id: number
  userId: number | null
  send: (data: string) => void
}

const clients = new Map<number, Client>()
let nextClientId = 1

export default defineWebSocketHandler({
  async open(peer) {
    const clientId = nextClientId++
    clients.set(clientId, {
      id: clientId,
      userId: null,
      send: (data) => peer.send(data)
    })
    console.log(`Client ${clientId} connected`)
  },

  async message(peer, message) {
    const client = Array.from(clients.values()).find(c => c.send === peer.send.bind(peer))
    if (!client) return

    try {
      const data = JSON.parse(message.text())
      console.log(`Received from client ${client.id}:`, data.type)

      switch (data.type) {
        case 'auth':
          client.userId = data.userId
          console.log(`Client ${client.id} authenticated as user ${client.userId}`)
          peer.send(JSON.stringify({ type: 'auth_success' }))
          break

        case 'get_comments':
          const comments = await getComments()
          
          // Add user vote info
          if (client.userId) {
            const commentsWithVotes = await Promise.all(
              comments.map(async (comment) => ({
                ...comment,
                user_vote: await getUserVote(client.userId!, comment.id)
              }))
            )
            peer.send(JSON.stringify({ type: 'comments_list', comments: commentsWithVotes }))
          } else {
            peer.send(JSON.stringify({ type: 'comments_list', comments }))
          }
          break

        case 'new_comment':
          if (!client.userId) {
            peer.send(JSON.stringify({ type: 'error', error: 'Необходима авторизация' }))
            return
          }
          
          const newComment = await createComment(client.userId, data.content)
          const user = await getUserById(client.userId)
          
          const commentWithVote = {
            ...newComment,
            user_name: `${user?.first_name} ${user?.last_name}`,
            user_vote: null
          }
          
          // Broadcast to all clients
          for (const c of clients.values()) {
            c.send(JSON.stringify({ type: 'comment_added', comment: commentWithVote }))
          }
          break

        case 'vote':
          if (!client.userId) {
            peer.send(JSON.stringify({ type: 'error', error: 'Необходима авторизация' }))
            return
          }
          
          const { commentId, voteType } = data
          const voteResult = await updateVote(client.userId, commentId, voteType)
          
          // Broadcast updated vote to all clients
          for (const c of clients.values()) {
            c.send(JSON.stringify({ 
              type: 'vote_updated', 
              commentId, 
              likes: voteResult.likes,
              dislikes: voteResult.dislikes,
              userVote: voteResult.userVote
            }))
          }
          break
      }
    } catch (error) {
      console.error('WebSocket error:', error)
      peer.send(JSON.stringify({ type: 'error', error: 'Ошибка обработки запроса' }))
    }
  },

  async close(peer: { send: { bind: (arg0: any) => (data: string) => void } }) {
    const client = Array.from(clients.values()).find(c => c.send === peer.send.bind(peer))
    if (client) {
      clients.delete(client.id)
      console.log(`Client ${client.id} disconnected`)
    }
  }
})