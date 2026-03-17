# SocialSpace - Full Stack Networking Platform

SocialSpace is a visually stunning, responsive, full-stack social networking platform built for a portfolio project. 

> [!NOTE]
> This repository is optimized for GitHub by excluding heavy binaries (Node.js, MongoDB) and `node_modules`. To run it locally, you should follow the setup instructions below.

## Tech Stack
- **Frontend:** React, Vite, Tailwind CSS (Modern Dark Theme), Axios, Socket.io-client, Lucide-React
- **Backend:** Node.js, Express, MongoDB (Mongoose), Socket.io, Multer (local uploads), JWT & bcrypt

## Features
- **Aesthetic UI:** Dark Slate theme with vibrant Indigo accents, glassmorphic cards, and fully responsive layout.
- **Authentication:** JWT-based stateless login and registration.
- **Posts & Feed:** Create posts with text and local media (images/videos). View a curated feed.
- **Social Interaction:** Like and comment on posts.
- **Profiles & Friends:** View user profiles, send friend requests, accept friendships.
- **Real-Time WebSockets:** Configured Socket.io base logic to emit and receive instant updates (e.g. new comments, friend requests).

## Setup Instructions

### 1. Backend Setup
1. Navigate to the `backend` folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables:
   Create a `.env` file in the `backend` folder (one is provided by default):
   ```env
   MONGO_URI=mongodb://localhost:27017/socialnetwork
   JWT_SECRET=supersecretjwtkey_please_change_in_production
   PORT=5000
   ```
   *(Ensure you have MongoDB running locally, or replace the URI with a MongoDB Atlas string if you want to use cloud hosting).*
4. Start the server:
   ```bash
   npm run dev
   ```
   *(The server runs on http://localhost:5000 and exposes `/uploads` statically)*

### 2. Frontend Setup
1. Navigate to the `frontend` folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
   *(The frontend typically runs on http://localhost:5173).*

### 3. Usage & Testing
1. Open http://localhost:5173 in your browser.
2. Register a new account.
3. Test creating a text post or attaching an image using the "Add Media" button. 
4. The media saves completely locally in the backend's `/uploads` folder, successfully bypassing Cloudinary!
