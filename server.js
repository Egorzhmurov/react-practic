const express = require("express");
const mongoose = require("mongoose");
const Product = require("./models/productModel");
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse incoming JSON requests
app.use(express.json());

// Home route
app.get("/", (req, res) => {
  res.status(200).send("hello node api");
});

// Blog route
app.get("/blog", (req, res) => {
  res.send("Blog my name is Yehor");
});

// Get all products from the database
app.get("/products", async (req, res) => {
  try {
    const products = await Product.find({});
    res.status(200).json(products);
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ message: error.message });
  }
});

// Get a single product by its ID
app.get("/products/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findById(id);
    res.status(200).json(product);
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ message: error.message });
  }
});

// Update a product by its ID
app.put("/products/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findByIdAndUpdate(id, req.body);
    if (!product) {
      return res.status(404).json({ message: `cannot find product ${id}` });
    }
    const updatedProduct = await Product.findById(id);
    res.status(200).json(updatedProduct);
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ message: error.message });
  }
});

app.delete("/products/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findByIdAndDelete(id);
    if (!product) {
      return res.status(404).json({ message: `cannot find product ${id}` });
    }
    res.status(200).json(product);
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ message: error.message });
  }
});

// Create a new product
app.post("/products", async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.status(200).json(product);
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ message: error.message });
  }
});

mongoose.set("strictQuery", false);

// Connect to MongoDB and seed initial data on startup
mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("connected to mongo db");

    try {
      // Clear existing products and insert sample data
      await Product.deleteMany({});
      
      await Product.insertMany([
        {
          name: "Banana",
          quantity: 0,
          price: 12,
          image: "https://images.pexels.com/photos/61127/pexels-photo-61127.jpeg"
        },
        {
          name: "Apple",
          quantity: 0,
          price: 20,
          image: "https://images.pexels.com/photos/7214602/pexels-photo-7214602.jpeg"
        },
        {
          name: "Orange",
          quantity: 0,
          price: 1,
          image: "https://images.pexels.com/photos/12815076/pexels-photo-12815076.jpeg"
        },
        {
          name: "Milk",
          quantity: 5,
          price: 25,
          image: "https://images.pexels.com/photos/248412/pexels-photo-248412.jpeg"
        },
        {
          name: "Bread",
          quantity: 10,
          price: 15,
          image: "https://images.pexels.com/photos/209206/pexels-photo-209206.jpeg"
        }
      ]);
      console.log("Sample products added to database!");
    } catch (err) {
      console.log("Error seeding data:", err.message);
    }

    // Start the server
    app.listen(PORT, () => {
      console.log(`node api app is running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.log(error);
  });