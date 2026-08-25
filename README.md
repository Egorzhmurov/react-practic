# Node.js MongoDB CRUD API

A robust and lightweight backend application built with Node.js and Express, implementing a complete set of CRUD (Create, Read, Update, Delete) operations integrated with MongoDB Atlas.

## 🛠 Tech Stack

* **Runtime:** Node.js
* **Framework:** Express.js
* **Database & ODM:** MongoDB, Mongoose
* **Environment Configuration:** dotenv

## 📁 Project Structure

```text
devtaminnodeapimongodb/
├── models/
│   └── productModel.js   # Mongoose product data schema
├── .env                  # Environment variables (git-ignored)
├── .gitignore            # Git exclusion rules
├── package.json          # Project dependencies and scripts
└── server.js             # Main server entry point and API routes
### How to Run the Server

1. Open your terminal in the project directory.
2. Start your backend application:
   * Development mode (with auto-reload):
     ```bash
     npm run dev
     ```
   * Standard startup:
     ```bash
     node server.js
     ```
3. The server will run locally at `http://localhost:3000`.
