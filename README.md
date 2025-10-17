# Auth JWT MVC

Simple example of User Authentication & Authorization using JWT tokens in Node.js + Express + Mongoose.

## Features
- User registration with hashed passwords (bcrypt)
- Login with JWT issuance
- Protected route with 'Bearer' token verification middleware
- MVC structure (models/controllers/routes)
- Express-validator input validation

## Setup
1. Clone repo
2. `npm install`
3. Copy `.env.example` to `.env` and set `MONGODB_URI`, `JWT_SECRET`, `PORT`.
4. Start DB (e.g., `mongod` or use Atlas)
5. `npm run dev` (uses nodemon) or `npm start`

## API Endpoints
- `POST /api/auth/register` — register new user
- `POST /api/auth/login` — login and receive JWT
- `GET /api/user/profile` — protected route. Requires header `Authorization: Bearer <token>`

See Postman examples in README below.

## Notes
- Tokens are signed with `JWT_SECRET` and expire according to `JWT_EXPIRES_IN`.
- Password hashing is implemented using `pre('save')` hook; comparison via instance method.
