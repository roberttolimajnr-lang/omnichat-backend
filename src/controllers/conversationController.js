const Conversation = require('../models/Conversation');
const Message = require('../models/Message');

exports.getAllConversations = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const conversations = await Conversation.findByUserId(userId);
    res.json(conversations);
  } catch (error) {
    next(error);
  }
};

exports.getConversationById = async (req, res, next) => {
  try {
    const conversationId = req.params.id;
    const userId = req.user.id;

    const conversation = await Conversation.findById(conversationId, userId);
    if (!conversation) {
      return res.status(404).json({ error: 'Conversation not found' });
    }

    const messages = await Message.findByConversationId(conversationId);
    
    res.json({
      ...conversation,
      messages
    });
  } catch (error) {
    next(error);
  }
};
