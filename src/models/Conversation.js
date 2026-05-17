const db = require('../config/database');

class Conversation {
  static async create(userId, contactName, channel) {
    const result = await db.query(
      'INSERT INTO conversations (user_id, contact_name, channel) VALUES ($1, $2, $3) RETURNING *',
      [userId, contactName, channel]
    );
    return result.rows[0];
  }

  static async findByUserId(userId) {
    const result = await db.query('SELECT * FROM conversations WHERE user_id = $1 ORDER BY created_at DESC', [userId]);
    return result.rows;
  }

  static async findById(id, userId) {
    const result = await db.query('SELECT * FROM conversations WHERE id = $1 AND user_id = $2', [id, userId]);
    return result.rows[0];
  }
}

module.exports = Conversation;
