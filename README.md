# 🕉️ DivineNagpur - MERN Temple Finder

A full-stack Temple Finder web application built with the MERN stack (MongoDB, Express, React, Node.js) and Tailwind CSS v4. Pre-populated with popular, historic temples in Nagpur, Maharashtra, India.

This application features a **Self-Healing Database Fallback**: if a local MongoDB service is not running on your computer, the backend automatically spins up an in-memory MongoDB instance and seeds it on the fly, allowing the app to run completely out of the box!

---

## 🚀 Key Features

*   **Self-Healing Fallback Database**: Automatically falls back to an in-memory MongoDB instance if the local server is offline, then self-seeds the database programmatically.
*   **Search & Autocomplete**: Real-time search suggestions as you type to find temples by name, city, state, or category.
*   **Advanced Filters**: Filter shrines dynamically by deity category, city, or state.
*   **Responsive Details Page**: Displays opening/closing hours, address, phone contacts, history descriptions, and an embedded interactive Google Map.
*   **User Favorites**: Mark temples as favorites (persisted in the browser's `localStorage` for smooth user experience).
*   **Admin Dashboard**: Secure panel protected by JWT tokens. Authenticated admins can Add, Edit, and Delete temples through a validation-enabled modal.
*   **Dark/Light Mode**: Styled with modern CSS/Tailwind themes that match your system preferences or toggle manually.
*   **Mobile-First Responsive Layout**: Optimised for smartphones, tablets, and desktops.

---

## 📂 Project Structure

```
pro1/
├── client/                 # React Frontend (Vite)
│   ├── src/
│   │   ├── assets/         # Images & static graphics
│   │   ├── components/     # Navbar, TempleCard, MapModal
│   │   ├── pages/          # Home, Favorites, Login, AdminDashboard, TempleDetail
│   │   ├── services/       # API Axios service wrapper
│   │   ├── App.jsx         # Routes definition
│   │   └── index.css       # Tailwind imports and custom styles
│   └── vite.config.js      # Vite compilation configurations
└── server/                 # Express Backend (Node.js)
    ├── middleware/         # JWT verify token middleware
    ├── models/             # Temple Mongoose schema
    ├── routes/             # authRoutes, templeRoutes
    ├── .env                # Port, URI, and credential properties
    ├── seed.js             # Seed script (standalone)
    └── server.js           # Server startup script (with auto-seed fallback)
```

---

## 🛠️ Setup Instructions

### 📋 Prerequisites
*   [Node.js](https://nodejs.org/) (v16+ recommended)
*   [MongoDB](https://www.mongodb.com/) (Optional: The application automatically handles MongoDB initialization in-memory if local service is missing).

### ⚙️ Step 1: Backend Setup
1. Open a terminal and navigate to the server folder:
   ```bash
   cd server
   ```
2. Install the backend dependencies:
   ```bash
   npm install
   ```
3. Look at or modify the `server/.env` configuration:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://127.0.0.1:27017/temple_finder
   JWT_SECRET=temple_finder_super_secret_key_12345
   ADMIN_USERNAME=admin
   ADMIN_PASSWORD=adminpassword
   ```
4. Start the backend server:
   *   **Development mode** (with auto-reload):
       ```bash
       npm run dev
       ```
   *   **Production mode**:
       ```bash
       npm start
       ```

*Note: On boot, the console will print whether it connected to local MongoDB or spun up an in-memory database.*

### ⚙️ Step 2: Frontend Setup
1. Open a new terminal and navigate to the client folder:
   ```bash
   cd client
   ```
2. Install the client dependencies:
   ```bash
   npm install
   ```
3. Start the Vite React development server:
   ```bash
   npm run dev
   ```
4. Open your browser and navigate to the address shown in the terminal (usually `http://localhost:5173`).

---

## 🔐 Credentials for Admin Access

Navigate to the Admin Shield icon in the top right nav (or go to `http://localhost:5173/login`) and enter:
*   **Username**: `admin`
*   **Password**: `adminpassword`

*(These are configurable inside `server/.env`)*

---

## 🌐 API Endpoint Checksheet

| Method | Endpoint | Description | Protected |
| :--- | :--- | :--- | :--- |
| **POST** | `/api/auth/login` | Login admin and receive JWT token | No |
| **GET** | `/api/auth/verify` | Verify current JWT token validity | No |
| **GET** | `/api/temples` | Get paginated temples with search, filters, distinct categories | No |
| **GET** | `/api/temples/search` | Search temples by name, city, state query parameters | No |
| **GET** | `/api/temples/suggestions` | Fetch autocomplete suggestions for input keywords | No |
| **GET** | `/api/temples/:id` | Fetch detail of a single temple | No |
| **POST** | `/api/temples` | Add a new temple | **Yes (JWT)** |
| **PUT** | `/api/temples/:id` | Edit details of a temple | **Yes (JWT)** |
| **DELETE** | `/api/temples/:id` | Remove a temple record | **Yes (JWT)** |
