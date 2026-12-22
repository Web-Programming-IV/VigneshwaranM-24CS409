# AgriNexus – Full-Stack Application

## Experiment 6
Connecting Frontend with Backend (Full-Stack Application)

## Aim
To connect the React frontend with the Node.js and Express.js backend using MongoDB Atlas.

## Project Description
AgriNexus is a direct farmer-to-customer marketplace where customers can view agricultural products and add them to their shopping cart.

## Technologies Used
- React.js
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JavaScript
- CSS
- REST APIs

## Project Structure
- frontend/ – React application
- backend/ – Express server and API routes
- README.md – Project documentation

## Backend Setup
1. Navigate to the backend folder:
   `cd backend`
2. Install dependencies:
   `npm install`
3. Create a `.env` file using `.env.example`.
4. Configure your own MongoDB Atlas connection string and JWT secret.
5. Start the backend:
   `node server.js`

The backend should display:
- MongoDB Connected Successfully!
- Server running on port 5001

## Frontend Setup
Open a second Terminal window in the project folder and run:
1. `cd frontend`
2. `npm install`
3. `npm run dev`

Open the local URL displayed by Vite, normally `http://localhost:5173`.

## API Endpoints
| Method | Endpoint | Description |
|---|---|---|
| GET | /api/products | Retrieve all products |
| POST | /api/products | Add a product |
| PUT | /api/products/:id | Update a product |
| DELETE | /api/products/:id | Delete a product |
| POST | /api/auth/register | Register a user |
| POST | /api/auth/login | Login a user |

## Features
- User registration and login.
- Frontend and backend integration.
- MongoDB Atlas database connectivity.
- Display products retrieved from the database.
- Add products to the shopping cart.
- REST API communication.

## Result
The AgriNexus full-stack application was successfully developed by connecting the React frontend with the Node.js and Express.js backend using MongoDB Atlas.
