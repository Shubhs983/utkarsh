# Utkarsh (React + Express + MongoDB)

Prerequisite: MongoDB must be running (local install or a free MongoDB Atlas cluster).

Open TWO terminals.

Terminal 1 (backend):
  cd server
  npm install
  npm start

Terminal 2 (frontend):
  cd client
  npm install
  npm run dev

Then open http://localhost:5173

Demo logins (created automatically on first run):
  Teacher Login         ->  teacher1 / teacher123
  Administration Login  ->  admin1  / admin123

Using MongoDB Atlas? Set MONGO_URI before npm start:
  Mac/Linux:           MONGO_URI="your-connection-string" npm start
  Windows PowerShell:  $env:MONGO_URI="your-connection-string"; npm start