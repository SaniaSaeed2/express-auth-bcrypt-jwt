# Express Auth — Bcrypt & JWT

A user authentication app built with Node.js and Express.js. Passwords are hashed using bcrypt before storage, and authentication state is managed via JWT stored in HTTP cookies.

## Features

- User registration with bcrypt password hashing (10 salt rounds)
- Secure login with password verification
- JWT token generation on registration and login
- Authentication state stored in HTTP cookies
- Logout by clearing the token cookie
- Environment variables for securing JWT secret
- Server-side rendering with EJS

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB with Mongoose
- **Authentication:** bcrypt, jsonwebtoken
- **Templating:** EJS
- **Styling:** Tailwind CSS
- **Other:** cookie-parser, dotenv

## Screenshots

### Create Account
![Create Form](./UI/create-form.webp)

### Login
![Login Form](./UI/login-form.webp)

### Registration Response
![Response](./UI/response.webp)

## Setup

1. Clone the repository
\`\`\`bash
git clone https://github.com/SaniaSaeed2/express-auth-bcrypt-jwt.git
cd express-auth-bcrypt-jwt
\`\`\`

2. Install dependencies
\`\`\`bash
npm install
\`\`\`

3. Create a `.env` file in the project root with the following variable:
\`\`\`
JWT_SECRET=your_secret_key_here
\`\`\`

4. Make sure MongoDB is running locally on port 27017

5. Start the server
\`\`\`bash
node app.js
\`\`\`

6. Visit `http://localhost:3000`

## Environment Variables

| Variable | Description |
|----------|-------------|
| `JWT_SECRET` | Secret key used to sign and verify JWT tokens |

## API Routes

| Method | Route | Description |
|--------|-------|-------------|
| GET | `/` | Render registration form |
| POST | `/create` | Register new user |
| GET | `/login` | Render login form |
| POST | `/login` | Authenticate user |
| GET | `/logout` | Clear token and redirect |

## Known Limitations

- No protected route middleware yet — JWT is generated but not verified on incoming requests (work in progress)
- No token expiry set on JWT
- No duplicate email check on registration
- No input validation on forms

## What I Learned

Built this to understand how authentication works at the implementation level. Key takeaways: bcrypt's one-way hashing means you never store or retrieve a real password, and salting ensures two users with identical passwords produce different hashes. JWT allows stateless authentication across requests without hitting the database on every call. Next step is implementing protected route middleware to verify tokens on incoming requests.
