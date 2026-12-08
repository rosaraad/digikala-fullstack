# 🛍️ Digikala Full-Stack E-Commerce Website

A fully responsive, full-stack clone of the [Digikala](https://www.digikala.com/) website, built with HTML, Tailwind CSS, JavaScript, and Node.js.

This project consists of two main parts: **Frontend** and **Backend**.

- **Frontend:** Built with HTML, Tailwind CSS, and JavaScript. It handles the user interface and dynamically displays website content.
- **Backend:** Built with Node.js using its built-in HTTP module. It runs a custom server that reads data from JSON files and provides it through HTTP API endpoints.

The frontend uses JavaScript's Fetch API to retrieve data from the backend and dynamically render different sections of the website.

## 📸 Preview

![Desktop Preview](./assets/desktop-preview.png)

## 🎥 Demo

![Website Demo](./assets/demo.gif)

## 📁 Project Structure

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

Follow these steps to run the project locally.

### Prerequisites

Before running the project, make sure you have installed:

- [Node.js](https://nodejs.org/) (LTS version recommended)
- npm (included with Node.js)

You can check your installed versions using:

```bash
node -v
npm -v
```

### 1. Install Backend Dependencies

Open a terminal and navigate to the `backend` directory:

```bash
cd backend
npm install
```

### 2. Install Frontend Dependencies

Open another terminal and navigate to the `frontend` directory:

```bash
cd frontend
npm install
```

### 3. Start the Backend Server

In the backend terminal, run:

```bash
npm run dev
```

The backend server will start on port 3000.

### 4. Start Tailwind CSS

Open a new terminal, navigate to the `frontend` directory, and run:

```bash
npm run tailwind
```

This starts the Tailwind CSS process and compiles the styles.

### 5. Run the Frontend

Open another new terminal, navigate to the `frontend` directory, and run:

```bash
npm run dev
```

Open the local URL displayed in the terminal to view the website.

**Note:** Keep all three terminal processes (backend server, Tailwind CSS, and frontend development server) running while using the project.

## 👩‍💻 Author

**Rosa Raad**

[GitHub](https://github.com/rosaraad)