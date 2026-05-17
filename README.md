# OmniChat Backend

Professional backend for OmniChat - Dashboard Omnichannel. Built with Node.js, Express, and PostgreSQL.

## Features
- User Authentication (JWT + Bcrypt)
- Conversation & Message Management
- Webhooks for WhatsApp & Instagram
- CORS configured for Bubble.io integration
- Rate Limiting
- Input Validation

## Setup Instructions (Local)

1. **Clone the repository** (if not already local).
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Database Setup**:
   - Ensure PostgreSQL is running locally or use a cloud database.
   - Create a database (e.g., `omnichat`).
   - Run the SQL queries inside `migrations/init.sql` to create the necessary tables.
4. **Environment Variables**:
   - Copy `.env.example` to `.env`.
   - Update `DATABASE_URL`, `JWT_SECRET`, and other variables with your local values.
5. **Run the server**:
   ```bash
   npm run dev
   # or
   node server.js
   ```

## Deploy to Railway.app

1. Create an account on [Railway](https://railway.app/).
2. Click **New Project** -> **Deploy from GitHub repo**.
3. Select your repository.
4. Add a **PostgreSQL** database service within the Railway project.
5. Connect your backend service to the PostgreSQL service.
6. In your backend service **Variables** section, set the environment variables:
   - `PORT` (Railway handles this, but you can set if needed)
   - `DATABASE_URL` (Use the Private URL provided by Railway Postgres)
   - `JWT_SECRET`
   - `STRIPE_SECRET_KEY`
   - `WHATSAPP_WEBHOOK_VERIFY_TOKEN`
   - `INSTAGRAM_WEBHOOK_VERIFY_TOKEN`
7. In the Railway Postgres database, open the **Query** tab and paste the contents of `migrations/init.sql` to create your tables.
8. Railway will automatically build and deploy your app. You can generate a domain in the **Settings** tab of your backend service.

## API Endpoints

### Auth
- `POST /api/auth/signup` - Body: `{ email, password, name }`
- `POST /api/auth/login` - Body: `{ email, password }`

### Conversations
- `GET /api/conversations`
- `GET /api/conversations/:id`

### Messages
- `POST /api/messages` - Body: `{ conversation_id, content, channel }`

### Webhooks
- `POST /webhook/whatsapp`
- `POST /webhook/instagram`

### System
- `GET /health`
