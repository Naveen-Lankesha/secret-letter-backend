# Backend Setup Instructions

## Installation

1. Install Node.js dependencies:

```bash
npm install
```

## Configuration

The `.env` file is already configured with your MongoDB Atlas connection. Here are the settings:

```env
PORT=5000
MONGODB_URI=mongodb+srv://lankeshaghn_db_user:JtgzofYw66IcK6Vz@cluster0.omjtwju.mongodb.net/secret-letter?retryWrites=true&w=majority&appName=Cluster0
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
