
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Products
const products = [
  {
    id: 1,
    name: "Solar Panel",
    price: 5000,
    category: "Panels",
    image: "/images/solar-panel.png",
    description:
      "High-quality solar panel for reliable energy generation."
  },
  {
    id: 2,
    name: "Solar Battery",
    price: 12000,
    category: "Batteries",
    image: "/images/solar-battery.jpg",
    description:
      "Store solar energy and use it whenever you need it."
  },
  {
    id: 3,
    name: "Solar Inverter",
    price: 8500,
    category: "Inverters",
    image: "/images/solar-inverter.jpg",
    description:
      "Convert solar power into usable electricity."
  }
];

// Orders
let orders = [];

// Home route
app.get("/", (req, res) => {
  res.send("SolarStore API is running!");
});

// Get all products
app.get("/api/products", (req, res) => {
  res.json(products);
});

// Get a single product
app.get("/api/products/:id", (req, res) => {
  const product = products.find(
    item => item.id === Number(req.params.id)
  );

  if (!product) {
    return res.status(404).json({
      message: "Product not found"
    });
  }

  res.json(product);
});

// Place an order
app.post("/api/orders", (req, res) => {
  const { customer, items, total } = req.body;

  if (
    !customer ||
    !customer.name ||
    !customer.email ||
    !customer.address ||
    !Array.isArray(items) ||
    items.length === 0
  ) {
    return res.status(400).json({
      message: "Please provide valid customer and order details."
    });
  }

  const validItems = items.every(item =>
    products.some(
      product => product.id === Number(item.id)
    ) &&
    Number.isInteger(Number(item.quantity)) &&
    Number(item.quantity) > 0
  );

  if (!validItems) {
    return res.status(400).json({
      message: "Invalid order items."
    });
  }

  const calculatedTotal = items.reduce((sum, item) => {
    const product = products.find(
      p => p.id === Number(item.id)
    );

    return sum + product.price * Number(item.quantity);
  }, 0);

  if (Number(total) !== calculatedTotal) {
    return res.status(400).json({
      message: "Order total does not match."
    });
  }

  const order = {
    id: Date.now(),
    customer,
    items,
    total: calculatedTotal,
    date: new Date().toISOString()
  };

  orders.push(order);

  res.status(201).json({
    message: "Order placed successfully!",
    order
  });
});

// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`SolarStore backend running on port ${PORT}`);
});
