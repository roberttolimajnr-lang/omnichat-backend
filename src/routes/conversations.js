const express = require('express');
const router = express.Router();
const conversationController = require('../controllers/conversationController');
const auth = require('../middleware/auth');

router.use(auth);

router.get('/', conversationController.getAllConversations);
router.get('/:id', conversationController.getConversationById);

module.exports = router;
