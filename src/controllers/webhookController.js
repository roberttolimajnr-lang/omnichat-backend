const env = require('../config/env');
const Conversation = require('../models/Conversation');
const Message = require('../models/Message');

exports.verifyWhatsAppWebhook = (req, res) => {
  const mode = req.query['hub.mode'];
  const token = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];

  if (mode && token) {
    if (mode === 'subscribe' && token === env.whatsappVerifyToken) {
      console.log('WEBHOOK_VERIFIED');
      res.status(200).send(challenge);
    } else {
      res.sendStatus(403);
    }
  }
};

exports.handleWhatsAppWebhook = async (req, res, next) => {
  try {
    const body = req.body;
    
    if (body.object === 'whatsapp_business_account') {
      // Logic to parse whatsapp messages and save them
      console.log("WhatsApp Webhook Received", JSON.stringify(body));
      res.status(200).send('EVENT_RECEIVED');
    } else {
      res.sendStatus(404);
    }
  } catch (error) {
    next(error);
  }
};

exports.verifyInstagramWebhook = (req, res) => {
  const mode = req.query['hub.mode'];
  const token = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];

  if (mode && token) {
    if (mode === 'subscribe' && token === env.instagramVerifyToken) {
      console.log('WEBHOOK_VERIFIED');
      res.status(200).send(challenge);
    } else {
      res.sendStatus(403);
    }
  }
};

exports.handleInstagramWebhook = async (req, res, next) => {
  try {
    const body = req.body;
    
    if (body.object === 'instagram') {
      console.log("Instagram Webhook Received", JSON.stringify(body));
      res.status(200).send('EVENT_RECEIVED');
    } else {
      res.sendStatus(404);
    }
  } catch (error) {
    next(error);
  }
};
