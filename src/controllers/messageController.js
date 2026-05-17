const Message = require('../models/Message');
const Conversation = require('../models/Conversation');

exports.sendMessage = async (req, res, next) => {
  try {
    const { conversation_id, content, channel } = req.body;
    const userId = req.user.id;

    // Verify if conversation belongs to user
    const conversation = await Conversation.findById(conversation_id, userId);
    if (!conversation) {
      return res.status(404).json({ error: 'Conversation not found' });
    }

    // In a real app, here you would send the message via the respective API (WhatsApp/Instagram)
    
    const message = await Message.create(
      conversation_id,
      'agent', // The sender is the agent/system
      content,
      channel
    );

    res.status(201).json(message);
  } catch (error) {
    next(error);
  }
};
