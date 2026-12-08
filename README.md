# 🛍️ Digikala Full-Stack E-Commerce Website

A full-stack clone of the [Digikala](https://www.digikala.com/) website, built with HTML, Tailwind CSS, JavaScript, and Node.js.

This project consists of two main parts: **Frontend** and **Backend**.

- **Frontend:** Built with HTML, Tailwind CSS, and JavaScript. It handles the user interface and dynamically displays website content.
- **Backend:** A Node.js server that provides data through REST API endpoints. The data is stored in JSON files and served to the frontend through API requests.

The frontend fetches data from the backend APIs and uses it to dynamically render different sections of the website.

## 📸 Preview

![Desktop Preview](./assets/desktop-preview.png)

## 🎥 Demo

![Website Demo](./assets/demo.gif)

## Project Structure

```text
digikala-fullstack/
│
├── assets/
│   ├── desktop-preview.png
│   └── demo.gif
│
├── backend/
│   └── ...
│
├── frontend/
│   └── ...
│
└── README.md
```

## 🚀 Getting Started

To run the project locally, follow these steps:

### 1. Start the Backend Server

Open a terminal and navigate to the `backend` directory:

```bash
cd backend
npm run dev
```

This starts the backend server and makes the API endpoints available to the frontend.

### 2. Start Tailwind CSS

Open a **new terminal**, navigate to the `frontend` directory:

```bash
cd frontend
npm run tailwind
```

This starts the Tailwind CSS process and compiles the styles.

### 3. Run the Frontend

Open **another new terminal**, navigate to the `frontend` directory:

```bash
cd frontend
npm run dev
```

The frontend development server will start. Open the local URL displayed in the terminal to view the website.

**Note:** Keep all three terminal processes running while using the project.

👩‍💻 Author

Rosa Raad

GitHub