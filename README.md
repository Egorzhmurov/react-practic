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

## 🚀 Getting Started & Installation

### Step 1: Clone the repository
Open your terminal and run the following command to clone the repository to your local machine:

```bash
git clone [https://github.com/Egorzhmurov/Practic-node-js-.git](https://github.com/Egorzhmurov/Practic-node-js-.git)
cd Practic-node-js-/devtaminnodeapimongodb
### Step 2: Install dependencies
Install all required project dependencies using npm:

```bash
npm install
### Step 3: Configure environment variables
Create a `.env` file in the root directory of the project and specify your MongoDB connection string and port:
### Step 5: Test the API
Open Insomnia (or Postman), create a new request with the **POST** method, set the URL to `http://localhost:3000/products`, provide the required JSON data (`name` and `price`), and click **Send** to test your backend.
