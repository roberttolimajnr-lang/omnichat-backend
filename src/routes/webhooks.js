const express = require('express');
const router = express.Router();
const webhookController = require('../controllers/webhookController');

// WhatsApp Webhooks
router.get('/whatsapp', webhookController.verifyWhatsAppWebhook);
router.post('/whatsapp', webhookController.handleWhatsAppWebhook);

// Instagram Webhooks
router.get('/instagram', webhookController.verifyInstagramWebhook);
router.post('/instagram', webhookController.handleInstagramWebhook);

module.exports = router;
