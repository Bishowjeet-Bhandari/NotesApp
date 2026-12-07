# NoteSpace

A beginner-friendly MERN notes application, built in deliberate stages.

## Project structure

```
Notes App/
├── client/       # React + Vite user interface
└── server/       # Express API + MongoDB connection
```

## Run locally

1. In `server`, copy `.env.example` to `.env`. You may leave `MONGODB_URI` blank during the initial API setup.
2. Start the API: `cd server` then `npm run dev`.
3. In another terminal, start React: `cd client` then `npm run dev`.

The API health check is available at `http://localhost:5000/api/health`.
