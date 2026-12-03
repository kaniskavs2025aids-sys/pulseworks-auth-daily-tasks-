# pulseworks-auth

## Setup
    npm install
    npm start            # needs MongoDB running (see .env)
    npm run demo:bcrypt
    npm run demo:jwt
    npm run demo:cookie

## User management task (whiteboard order)
1. models/User.js - name, age, email, password, role (user/admin)
2. middleware/checkrole.js (+ verifyToken.js)
3. POST /register - validate -> bcrypt hash -> save to MongoDB
4. POST /login - compare with bcrypt -> JWT -> cookie
5. GET /home - "Welcome" (protected)

## Test (curl)
    curl -X POST localhost:3000/register -H "Content-Type: application/json" -d '{"name":"Kaniska","age":20,"email":"k@x.com","password":"hello@123","role":"admin"}'
    curl -c c.txt -X POST localhost:3000/login -H "Content-Type: application/json" -d '{"email":"k@x.com","password":"hello@123"}'
    curl -b c.txt localhost:3000/home
