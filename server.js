const express = require("express");
const cors = require("cors");
const path = require("path");
const fs = require("fs");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = "codealpha_ecommerce_secret_change_in_production";
const DB_FILE = path.join(__dirname, "database.json");

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// ---------- Simple JSON-file "database" ----------
function readDB() {
  return JSON.parse(fs.readFileSync(DB_FILE, "utf8"));
}
function writeDB(data) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}

// ---------- Auth middleware ----------
function authenticate(req, res, next) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Authentication token required" });
  }
  const token = header.split(" ")[1];
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded; // { id, name, email }
    next();
  } catch (err) {
    return res.status(401).json({ error: "Invalid or expired token" });
  }
}

// ======================= AUTH ROUTES =======================

// Register
app.post("/api/register", async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ error: "Name, email and password are required" });
  }

  const db = readDB();
  const existing = db.users.find((u) => u.email === email);
  if (existing) {
    return res.status(400).json({ error: "An account with this email already exists" });
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const newUser = {
    id: db.users.length ? db.users[db.users.length - 1].id + 1 : 1,
    name,
    email,
    password: hashedPassword
  };
  db.users.push(newUser);
  writeDB(db);

  return res.json({ success: true, message: "Registration successful. Please log in." });
});

// Login
app.post("/api/login", async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: "Email and password are required" });
  }

  const db = readDB();
  const user = db.users.find((u) => u.email === email);
  if (!user) {
    return res.status(401).json({ error: "Invalid email or password" });
  }

  const match = await bcrypt.compare(password, user.password);
  if (!match) {
    return res.status(401).json({ error: "Invalid email or password" });
  }

  const token = jwt.sign(
    { id: user.id, name: user.name, email: user.email },
    JWT_SECRET,
    { expiresIn: "7d" }
  );

  return res.json({ success: true, token, user: { id: user.id, name: user.name, email: user.email } });
});

// Get current logged-in user
app.get("/api/me", authenticate, (req, res) => {
  res.json({ user: req.user });
});

// ======================= PRODUCT ROUTES =======================

// Get all products
app.get("/api/products", (req, res) => {
  const db = readDB();
  res.json(db.products);
});

// Get single product (product details page)
app.get("/api/products/:id", (req, res) => {
  const db = readDB();
  const product = db.products.find((p) => p.id === parseInt(req.params.id));
  if (!product) return res.status(404).json({ error: "Product not found" });
  res.json(product);
});

// ======================= ORDER ROUTES =======================

// Place an order (checkout) - requires login
app.post("/api/orders", authenticate, (req, res) => {
  const { items } = req.body; // [{ productId, quantity }]
  if (!items || !items.length) {
    return res.status(400).json({ error: "Cart is empty" });
  }

  const db = readDB();
  let total = 0;
  const orderItems = [];

  for (const item of items) {
    const product = db.products.find((p) => p.id === item.productId);
    if (!product) {
      return res.status(400).json({ error: `Product with id ${item.productId} not found` });
    }
    if (product.stock < item.quantity) {
      return res.status(400).json({ error: `Not enough stock for ${product.name}` });
    }
    product.stock -= item.quantity;
    const lineTotal = product.price * item.quantity;
    total += lineTotal;
    orderItems.push({
      productId: product.id,
      name: product.name,
      price: product.price,
      quantity: item.quantity,
      lineTotal
    });
  }

  const newOrder = {
    id: db.orders.length ? db.orders[db.orders.length - 1].id + 1 : 1,
    userId: req.user.id,
    userName: req.user.name,
    items: orderItems,
    total,
    status: "Processing",
    createdAt: new Date().toISOString()
  };

  db.orders.push(newOrder);
  writeDB(db);

  return res.json({ success: true, order: newOrder });
});

// Get logged-in user's order history
app.get("/api/orders/my", authenticate, (req, res) => {
  const db = readDB();
  const myOrders = db.orders.filter((o) => o.userId === req.user.id);
  res.json(myOrders);
});

// ======================= HOME =======================
app.get("/api/health", (req, res) => {
  res.send("Backend is running...");
});

app.listen(PORT, () => {
  console.log(`E-commerce server running on http://localhost:${PORT}`);
});
