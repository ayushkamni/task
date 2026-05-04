# Task Management App 📝

Welcome to the **Task Management App**! This is a simple, lightweight, and beginner-friendly web application built to help you manage and organize your daily tasks efficiently. 

It was built from scratch without any heavy frontend frameworks, relying on clean HTML, CSS, and Vanilla JavaScript for a fast and snappy experience.

---

## 🚀 Features

- **User Authentication:** Secure signup and login using JWT (JSON Web Tokens).
- **Role-based Access:** 
  - **Admin:** Can create tasks, assign them to users, and delete them.
  - **User:** Can view their assigned tasks and update their status.
- **Task Dashboard:** A clean, easy-to-read dashboard for managing tasks.
- **Status Tracking:** Update tasks between `Pending`, `In Progress`, and `Done`.
- **Overdue Alerts:** Automatically highlights tasks that are past their due date!

---

## 🛠️ Technology Stack

- **Frontend:** HTML5, CSS3 (Custom styles), Vanilla JavaScript.
- **Backend:** Node.js, Express.js.
- **Database:** MongoDB (via Mongoose).
- **Authentication:** JWT, bcryptjs for password hashing.

---

## ⚙️ Local Setup & Installation

If you'd like to run this app on your local machine, follow these simple steps:

1. **Clone the repository**
   ```bash
   git clone https://github.com/ayushkamni/task.git
   cd task
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env` file in the root directory and add the following:
   ```env
   PORT=3000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_secret_key
   ```

4. **Run the server**
   ```bash
   node app.js
   ```

5. **Open the app**
   Visit `http://localhost:3000` in your web browser.

---

## 📸 How It Works

1. Head over to the **Signup** page and create an account. Choose the "Admin" role if you want to create tasks.
2. Once logged in, you'll see your personalized dashboard.
3. If you're an Admin, click **Create Task** to assign a new task to yourself or a teammate.
4. Update the task status as you make progress, and watch it seamlessly sync with the database.

---

Made with ❤️ for organizing life better!
