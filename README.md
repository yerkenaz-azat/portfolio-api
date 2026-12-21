# Assignment 2: Personal Portfolio 
 
**Name:** Yerkenaz Azat
**Group:** SE-2514
 
## Objective
 
The goal of this assignment was to build a backend application with Node.js and Express.js for managing portfolio profiles. While doing it, I practised MVC architecture, modular routing, middleware and error handling. There is no frontend, so I tested everything in Postman.
 
## Project Setup
 
To run the project:
 
```bash
npm install
node app.js
```
 
The server starts on `http://localhost:3000`.
 
## Project Structure
 
```
portfolio-api/
├── controllers/profileController.js
├── middleware/logger.js
├── middleware/validateId.js
├── middleware/validateProfile.js
├── models/profileModel.js
├── routes/profileRoutes.js
├── screenshots/
├── app.js
└── package.json
```
 
## API Endpoints
 
| Method | Endpoint | Description | Status codes |
|--------|----------|-------------|--------------|
| GET | `/api/profiles` | Get all profiles | 200 |
| GET | `/api/profiles/:id` | Get one profile | 200, 400, 404 |
| POST | `/api/profiles` | Create a profile | 201, 400 |
| PUT | `/api/profiles/:id` | Update a profile | 200, 400, 404 |
| DELETE | `/api/profiles/:id` | Delete a profile | 200, 400, 404 |
 
Any endpoint returns 500 if an unexpected server error happens.
 
Example request body for POST and PUT:
 
```json
{
  "name": "Yerkenaz",
  "email": "yerkenaz@gmail.com",
  "title": "Developer",
  "bio": "Student"
}
```
 
## Implementation Steps
 
### Step 1. Creating the project
 
I initialized the project with `npm init -y`, installed Express with `npm install express` and added `node_modules` to `.gitignore`.
 
![Project structure](screenshots/12-project-structure.png)
 
### Step 2. Creating the Express server
 
In `app.js` I created a server that listens on port 3000 and uses `express.json()` to read JSON from requests.
 
![Server running](screenshots/13-server-running.png)
 
![app-js.png](screenshots/app-js.png)
 
### Step 3. Model
 
The model stores profiles in a JavaScript array and has functions to get, create, update and delete them. Each profile has an ID, name, email, professional title and biography.
 
![Model](screenshots/model-js.png)
 
### Step 4. Controller
 
The controller takes data from the request, calls the model and sends a JSON response with a status code.
 
![Controller](screenshots/controller-js.png)
 
### Step 5. Routes
 
I used `express.Router()` in `routes/profileRoutes.js` and connected each endpoint to a controller function.
 
![Routes](screenshots/routes-js.png)
 
### Step 6. Validation
 
The validation middleware checks that all required fields are filled in and that the email format is correct. Another check makes sure the ID is a number.
 
![Validation middleware](screenshots/validate-profile.png)
![Validation middleware](screenshots/validate-id.png)
 
### Step 7. Logger and error handling
 
The logger prints the time, method and URL of every request. In `app.js` there is a handler for unknown routes (404) and a centralized error handler for invalid JSON (400) and server errors (500).
 
![Request logger](screenshots/14-logger.png)
 
## Postman Testing
 
### Test 1. Create a profile: POST /api/profiles (201 Created)
 
![Test 1](screenshots/01-create.png)
 
### Test 2. Get all profiles: GET /api/profiles (200 OK)
 
![Test 2](screenshots/02-get-all.png)
 
### Test 3. Get one profile: GET /api/profiles/1 (200 OK)
 
![Test 3](screenshots/03-get-one.png)
 
### Test 4. Update a profile: PUT /api/profiles/1 (200 OK)
 
![Test 4](screenshots/04-update.png)
 
### Test 5. Missing fields: POST /api/profiles (400 Bad Request)
 
![Test 5](screenshots/05-validation-error.png)
 
### Test 6. Invalid JSON: POST /api/profiles (400 Bad Request)
 
![Test 6](screenshots/06-invalid-json.png)
 
### Test 7. Invalid ID: GET /api/profiles/abc (400 Bad Request)
 
![Test 7](screenshots/07-invalid-id.png)
 
### Test 8. Delete a profile: DELETE /api/profiles/1 (200 OK)
 
![Test 8](screenshots/08-delete.png)
 
### Test 9. Profile not found: GET /api/profiles/1 (404 Not Found)
 
![Test 9](screenshots/09-not-found.png)
 
### Test 10. Unknown route: GET /api/unknown (404 Not Found)
 
![Test 10](screenshots/10-unknown-route.png)
 
### Test 11. Server error: GET /api/profiles (500 Internal Server Error)
 
For this test I temporarily added `throw new Error('test')` to the controller and removed it afterwards.
 
![Test 11](screenshots/11-server-error.png)
 
## Summary
 
I built the project step by step: first the server, then the model, controller, routes and middleware. Some things were confusing at the beginning. After this assignment I understand better how a request goes through routes, middleware, controller and model. The data is kept in memory, so it disappears when the server restarts.
 