const db = require('../config/database');

class Message {
  static async create(conversationId, sender, content, channel) {
    const result = await db.query(
      'INSERT INTO messages (conversation_id, sender, content, channel) VALUES ($1, $2, $3, $4) RETURNING *',
      [conversationId, sender, content, channel]
    );
    return result.rows[0];
  }

  static async findByConversationId(conversationId) {
    const result = await db.query('SELECT * FROM messages WHERE conversation_id = $1 ORDER BY timestamp ASC', [conversationId]);
    return result.rows;
  }
}

module.exports = Message;
