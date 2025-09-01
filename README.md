# 💰 Money Manager API

A simple **Money Manager Application** built with **Node.js, Express, Sequelize, and SQLite**.  
This API allows you to manage **incomes** and **expenses** with CRUD operations.

---

## 🚀 Features
- Add, view, update, and delete transactions
- Store transactions as **income** or **expense**
- Categorize expenses (Food, Travel, Bills, etc.)
- Lightweight database using **SQLite**

---

## 📂 Project Structure
```
money-manager-api/
│── server.js          # Entry point
│── package.json       # Dependencies & scripts
│── config/            # Database configuration
│── models/            # Sequelize models
│── routes/            # API routes
│── money_manager.sqlite # SQLite database (ignored in .gitignore)
```

---

## 🛠️ Installation

1. Clone this repo:
   ```bash
   git clone https://github.com/your-username/money-manager-api.git
   cd money-manager-api
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the server:
   ```bash
   node server.js
   ```
   Server runs on: `http://localhost:5000`

---

## 📌 API Endpoints

### ➕ Create Transaction
**POST** `/api/transactions`  
```json
{
  "type": "expense",
  "category": "Food",
  "amount": 250,
  "date": "2025-09-01",
  "note": "Lunch at restaurant"
}
```

### 📖 Get All Transactions
**GET** `/api/transactions`

### 📖 Get Transaction by ID
**GET** `/api/transactions/:id`

### ✏️ Update Transaction
**PUT** `/api/transactions/:id`

### ❌ Delete Transaction
**DELETE** `/api/transactions/:id`

---

## ⚙️ Tech Stack
- **Node.js** – Backend runtime
- **Express.js** – Web framework
- **Sequelize ORM** – Database ORM
- **SQLite** – Lightweight database

---

## 👨‍💻 Author
**Nihal Shameem**  
📧 [nihalshameem6@gmail.com](mailto:nihalshameem6@gmail.com)

---
