# Utkarsh (React + Express + MongoDB)

Prerequisite: MongoDB must be running (local install or a free MongoDB Atlas cluster).

Open TWO terminals.

Terminal 1 (backend):
  cd server
  npm install
  npm start

Terminal 2 (frontend):
  cd client
  npm install          (needed once more now: Leaflet map libraries were added)
  npm run dev

Then open http://localhost:5173

MongoDB database "utkarsh" collections:
  teachers         -> used by Teacher login
  administrators   -> used by Administration login (each admin has a district + map centre)
  schools          -> schools, each linked to one administrator through the "admin" field
  school_metrics   -> current supply quantities of each school (one document per school)

Demo logins (created automatically on first run):
  Teacher Login         ->  teacher1 / teacher123
  Administration Login  ->  admin1  / admin123   (district: Bengaluru Urban)

API routes (server/routes):
  POST /api/login        login.js
  GET  /api/me           me.js
  GET  /api/admin/map    adminMap.js   (admin only)
  GET  /api/admin/schools adminSchools.js (admin only - only that admin's schools)
  GET  /api/admin/school-supply adminSchoolSupply.js (admin only - schools with supply status)
  GET  /api/admin/school-detail/:id adminSchoolDetail.js (admin only - full supply table of one school)