# E-commerce Project

Backend: NestJS + PostgreSQL + TypeORM  
Frontend: React

Features:
- Register
- Login (JWT)
- Products list
- Add to cart
- Cart count
- Navbar auth

----------------------------------

## Backend setup

1. Install PostgreSQL

2. Create database

testdb

3. Open backend

Change DB config in app.module.ts if needed

example:

host: localhost  
port: 5432  
username: postgres  
password: yourpassword  
database: testdb  

4. Run backend

npm install  
npm run start  


----------------------------------

## Frontend setup

cd frontend  

npm install  

npm run dev  


----------------------------------

## Notes

If DB not connected, update postgres username and password in app.module.ts