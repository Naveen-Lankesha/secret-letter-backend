# Backend Setup Instructions

## Installation

1. Install Node.js dependencies:

```bash
npm install
```

## Configuration

Create a `.env` file (or use your existing one) with your MongoDB Atlas connection. Example:

```env
PORT=5000
MONGODB_URI=<your-mongodb-atlas-connection-string>
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
ENCRYPTION_KEY=your-32-char-encryption-key-here-change-this
```

**IMPORTANT for Production:**

- Change `JWT_SECRET` to a secure random string (at least 32 characters)
- Change `ENCRYPTION_KEY` to a random 32-character string
- Keep these values secret and never commit them to version control

## Running the Server

### Development Mode (with auto-reload):

```bash
npm run dev
```

### Production Build:

```bash
npm run build
npm start
```

The server will start on `http://localhost:5000`

## Docker (distroless)

Build:

```bash
docker build -t secret-letter-backend:distroless .
```

Run (loads your Atlas settings from `.env`):

```bash
docker run --rm \
	--env-file .env \
	-p 5000:5000 \
	--name secret-letter-backend \
	secret-letter-backend:distroless
```

## API Testing

You can test the API at `http://localhost:5000/api/health`

## Available Scripts

- `npm run dev` - Start development server with nodemon
- `npm run build` - Build TypeScript to JavaScript
- `npm start` - Start production server

## Database

The application is connected to MongoDB Atlas. The database name is `secret-letter`.

Collections:

- `users` - User accounts
- `secrets` - Secret letters

## Security Notes

1. All user passwords are hashed with bcrypt
2. Secrets are encrypted with AES encryption (double-layer)
3. JWT tokens expire after 30 days
4. Input validation is performed on all routes
