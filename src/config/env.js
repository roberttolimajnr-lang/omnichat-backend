require('dotenv').config();

module.exports = {
  port: process.env.PORT || 3000,
  databaseUrl: process.env.DATABASE_URL,
  jwtSecret: process.env.JWT_SECRET,
  stripeSecretKey: process.env.STRIPE_SECRET_KEY,
  whatsappVerifyToken: process.env.WHATSAPP_WEBHOOK_VERIFY_TOKEN,
  instagramVerifyToken: process.env.INSTAGRAM_WEBHOOK_VERIFY_TOKEN,
};
