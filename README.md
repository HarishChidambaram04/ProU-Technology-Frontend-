🧑‍💼 Employee Directory Web Application

A responsive and modern **Employee Directory** built using **React + Firebase**.  
This project allows users to **view, search, and manage employee details** through a clean and interactive interface.

🚀 Overview

The Employee Directory web application enables organizations to easily maintain and access employee information.  
It includes **real-time search**, a **responsive layout**, and **secure Firebase authentication**.

✨ Features

- 📋 View detailed employee profiles (name, role, department, email)
- 🔍 Real-time search by employee name
- 💅 Clean, card-based UI with hover animations
- 📱 Fully responsive design for desktop, tablet, and mobile
- 🔐 Secure Firebase Authentication (Login / Signup)
- ☁️ Firestore integration for dynamic employee data
- 🗑️ Admin-only delete access

🧱 Tech Stack

| Category | Technology |
|-----------|-------------|
| **Frontend** | React (Vite) |
| **Styling** | CSS3 (Custom Responsive Design) |
| **Backend** | Firebase |
| **Database** | Firebase Firestore |
| **Authentication** | Firebase Auth |
| **Version Control** | Git & GitHub |


📂 Folder Structure

Employee-Directory/
├── public/
├── src/
│ ├── assets/
│ ├── components/
│ │ ├── EmployeeCard.jsx
│ │ ├── EmployeeCard.css
│ │ ├── EmployeeList.jsx
│ │ ├── EmployeeList.css
│ │ ├── SearchBar.jsx
│ │ ├── SearchBar.css
│ │ ├── Login.jsx
│ │ ├── Login.css
│ │ ├── Signup.jsx
│ │ └── Signup.css
│ ├── data/
│ ├── App.jsx
│ ├── App.css
│ ├── firebase.js
│ ├── index.css
│ └── main.jsx
├── .gitignore
├── eslint.config.js
└── README.md

⚙️ Installation and Setup

Follow the steps below to set up and run the project locally.

1️⃣ Clone the Repository
git clone https://github.com/HarishChidambaram04/ProU-Technology-Frontend-.git
cd employee-directory

2️⃣ Install Dependencies
npm install

3️⃣ Run the Development Server
npm run dev


Then open your browser and navigate to:  
👉 [http://localhost:5173](http://localhost:5173)


🔥 Firebase Configuration

To connect Firebase to your project, set up your credentials in **firebase.js**:

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyC7dJED5a5hfCqha8bU_BoeoIJSOWxMxIQ",
  authDomain: "authentication-bdaac.firebaseapp.com",
  projectId: "authentication-bdaac",
  appId: "1:455820408669:web:14c88d30984797814a9ab4"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);


🧩 Components Overview

| Component | Description |
|------------|--------------|
| **EmployeeCard.jsx** | Displays employee details (image, name, role, department) |
| **EmployeeList.jsx** | Shows all employee cards in a grid layout |
| **SearchBar.jsx** | Filters employees in real-time by name |
| **Login.jsx / Signup.jsx** | Handles user authentication with Firebase |
| **firebase.js** | Contains Firebase configuration and initialization |


💻 Deployment
project deployed using:"Netlify"

project is already deployed at:[https://euphonious-sprite-ac0c16.netlify.app/](https://euphonious-sprite-ac0c16.netlify.app/)


📜 License

This project is **open-source** and available under the **MIT License**.