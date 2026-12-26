# Mini Social Post App

A social feed where users can post text or images, like and comment.

**Live demo:** https://mini-social-xi.vercel.app/

## Features
- Signup and login with email and password
- Create posts with text, image or both
- Public feed with likes and comments
- Sort by latest, most liked or most commented
- Search loaded posts, "Load more" pagination, dark and light mode

## Tech Stack
React (Vite), Material UI, Node.js, Express, MongoDB Atlas, JWT

## Run Locally

Create `backend/.env`:

```
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=5000
```

Backend:

```bash
cd backend
npm install
npm run dev
```

Frontend (in a second terminal):

```bash
cd frontend
npm install
npm run dev
```

## Note
The backend runs on Render's free plan, so the first request may take up to a minute.

## Author
Vineet Kumar ([vineet6389kg](https://github.com/vineet6389kg))
