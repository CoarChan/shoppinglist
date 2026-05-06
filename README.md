# Shopping List App

A simple full stack shopping list application built with React, TypeScript, Express and MongoDB.

Users can add products to a shopping list, mark them as bought and delete them. Bought items are visually marked and automatically moved to the bottom of the list.

## Features

- Add shopping list items
- Display all items
- Mark items as bought
- Bought items are shown with a strikethrough
- Bought items are sorted below open items
- Delete items
- Responsive and accessible UI
- Client-side state management with React hooks
- REST API built with Express
- MongoDB persistence using Mongoose

## Tech Stack

### Frontend

- React
- TypeScript
- Vite
- CSS

### Backend

- Node.js
- Express
- TypeScript
- MongoDB
- Mongoose

### Development

- Docker Compose for local MongoDB
- dotenv for environment variables

## Requirements

Before running the project, make sure the following tools are installed:

- Node.js
- npm
- Docker
- Docker Compose

## Setup

Clone the repository:

    git clone https://github.com/CoarChan/shoppinglist
    cd shoppinglist

## Environment Variables

Both frontend and backend use environment variables.

### Backend

Create a .env file in the backend folder:

    cd backend
    cp .env.example .env

Example:

    PORT=4000
    MONGO_URI=mongodb://localhost:27017/shoppinglist

### Frontend

Create a .env file in the frontend folder:

    cd frontend
    cp .env.example .env

Example:

    VITE_API_URL=http://localhost:4000

### Start MongoDB

MongoDB can be started locally using Docker Compose.

From the project root:

    docker compose up -d

The MongoDB container will run on:

    mongodb://localhost:27017

The database used by the backend is:

    shoppinglist

Data is persisted in a Docker volume.

To stop the MongoDB container:

    docker compose down

To stop the container and delete the database volume:

    docker compose down -v
    
### Start the Backend

Open a terminal and run:

    cd backend
    npm install
    npm run dev

The backend will start on:

    http://localhost:4000

You can check if the backend is running by opening:

    http://localhost:4000/health

Expected response:

    {
    "status": "ok"
    }


### Start the Frontend

Open another terminal and run:

    cd frontend
    npm install
    npm run dev

The frontend will start on:

    http://localhost:5173

## API Endpoints
### Get all items

    GET /items

Returns all shopping list items.

Example response:

    [
    {
        "_id": "665f1c8f4f5c2b0012345678",
        "name": "Butter",
        "bought": false,
        "createdAt": "2026-05-06T10:00:00.000Z"
    }
    ]

### Create item

    POST /items

Request body:

    {
    "name": "Butter"
    }

Creates a new shopping list item.

### Update bought status
    PUT /items/:id

Request body:

    {
    "bought": true
    }

Updates the bought status of an item.

### Delete item
    DELETE /items/:id

Deletes an item from the shopping list.

## MongoDB Data Model
    interface ShoppingItem {
    _id: ObjectId;
    name: string;
    bought: boolean;
    createdAt: Date;
    }

The createdAt field is generated automatically by Mongoose timestamps.

## UI Libraries

No external UI library was used.

The user interface was built with custom CSS to keep the project lightweight and to demonstrate basic layout, responsiveness and styling.

## Available Scripts
### Backend
    npm run dev

Starts the backend in development mode.

    npm run build

Compiles the TypeScript backend into the dist folder.

    npm start

Starts the compiled backend from the dist folder.

### Frontend
    npm run dev

Starts the frontend development server.

    npm run build

Builds the frontend for production.

    npm run preview

Previews the production build locally.

## Notes

- Authentication is not included, as it was not required for this task.
- The frontend manages state client-side using React useState and useEffect.
- The backend uses basic request validation and returns appropriate HTTP status codes for invalid input, missing items and server errors.
- Bought items are sorted below open items in the frontend for better usability.