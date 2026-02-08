\# Naksh Jewels – Mini E-Commerce Module



This project is a mini e-commerce application built as part of the Naksh Jewels ReactJS \& Node.js Internship Assessment.  

It demonstrates frontend development with React, backend APIs with Node.js and Express, and containerization using Docker and Docker Compose.



---



\## 🚀 Tech Stack



\### Frontend

\- React (Create React App)

\- Context API for state management

\- Plain CSS (no UI libraries)



\### Backend

\- Node.js

\- Express.js

\- In-memory data storage

\- Validation middleware and error handling



\### DevOps

\- Docker

\- Docker Compose



---



\## 📂 Project Structure



naksh-jewels-assignment/

│

├── frontend/

│ ├── Dockerfile

│ ├── package.json

│ └── src/

│ ├── components/

│ ├── pages/

│ ├── context/

│ └── data/

│

├── backend/

│ ├── Dockerfile

│ ├── package.json

│ ├── .env

│ └── src/

│ ├── routes/

│ ├── middleware/

│ └── data/

│

├── docker-compose.yml

└── README.md





---



\## 🔌 Backend APIs



\### GET /products

Returns a list of available products.



\### POST /cart

Adds a product to the cart with basic validation.



---



\## 🐳 Running the Application Using Docker (Mandatory)



\### Prerequisites

\- Docker Desktop installed and running



\### Steps to Run

From the root project directory, run:



```bash

docker-compose up --build

Access the Application

Frontend: http://localhost:3000



Backend API: http://localhost:5000/products



To stop the application:



docker-compose down

✅ Features Implemented

Product listing page



Add to cart functionality



Cart summary



State management using Context API



Backend API with validation middleware



Dockerized frontend and backend



Single-command startup using Docker Compose



📝 Notes

No external UI libraries were used.



Functional components are used throughout the frontend.



The application runs successfully using docker-compose up as required.



👤 Author

Nakshatra Pandey





