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

MongoDB database "utkarsh" has two separate collections:
  teachers         -> used by Teacher login
  administrators   -> used by Administration login

Demo logins (created automatically on first run, only if the collection is empty):
  Teacher Login         ->  teacher1 / teacher123
  Administration Login  ->  admin1  / admin123

Server folder layout:
  server.js                  main file (connects everything)
  config.js                  settings
  seed.js                    demo accounts
  models/                    Teacher.js, Administrator.js (collections)
  routes/                    login.js (POST /api/login), me.js (GET /api/me)
  middleware/requireLogin.js checks the login token

Using MongoDB Atlas? Set MONGO_URI before npm start:
  Mac/Linux:           MONGO_URI="your-connection-string" npm start
  Windows PowerShell:  $env:MONGO_URI="your-connection-string"; npm start