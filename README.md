# CodeAlpha_SimpleEcommerceStore

**Internship:** CodeAlpha — Full Stack Development (Task 1)

A simple full-stack e-commerce store built with **Node.js/Express** (backend) and **HTML/CSS/JavaScript** (frontend).

## ✨ Features

- 🛒 **Product Listing** — homepage shows all products from the backend
- 📄 **Product Details Page** — click any product to see full description, price, and stock
- 🧺 **Shopping Cart** — add/remove items, cart persists across pages (localStorage) and across browser refreshes
- 🔐 **User Registration & Login** — passwords hashed with bcrypt, sessions via JWT
- 📦 **Order Processing** — checkout creates a real order on the backend, reduces stock, and is tied to the logged-in user
- 🧾 **Order History** — logged-in users can view all their past orders
- 💾 **Database** — lightweight JSON-file-based database (`database.json`) storing products, users, and orders (easy to swap for MongoDB/MySQL later)

## 🛠️ Tech Stack

| Layer    | Tech |
|----------|------|
| Frontend | HTML, CSS, JavaScript (fetch API, localStorage) |
| Backend  | Node.js, Express.js |
| Auth     | JWT + bcryptjs |
| Database | JSON file (`database.json`) — simulates a persistent DB |

## 📁 Project Structure

```
CodeAlpha_SimpleEcommerceStore/
├── server.js          # Express API: auth, products, orders
├── database.json      # Products / users / orders data store
├── package.json
└── public/
    ├── index.html      # Product listing (home page)
    ├── product.html    # Product details page
    ├── cart.html        # Cart + checkout
    ├── login.html
    ├── register.html
    ├── orders.html      # Order history
    ├── style.css
    └── app.js           # Shared auth/cart helpers
```

## 🚀 Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the server:
   ```bash
   npm start
   ```

3. Open `http://localhost:5000` in your browser.

4. Register a new account, log in, browse products, add to cart, and check out — your order will be saved in `database.json`.

## 🔌 API Endpoints

| Method | Endpoint            | Auth required | Description                  |
|--------|---------------------|---------------|------------------------------|
| POST   | `/api/register`     | No            | Create a new user account    |
| POST   | `/api/login`         | No            | Log in, returns JWT token    |
| GET    | `/api/me`            | Yes           | Get current logged-in user   |
| GET    | `/api/products`      | No            | List all products            |
| GET    | `/api/products/:id`  | No            | Get one product's details    |
| POST   | `/api/orders`        | Yes           | Place an order (checkout)    |
| GET    | `/api/orders/my`     | Yes           | Get logged-in user's orders  |

## ⚠️ Notes for Production

- Replace `database.json` with a real database (MongoDB, PostgreSQL, MySQL).
- Move `JWT_SECRET` into an environment variable (`.env`), never hardcode it.
- Add HTTPS in production.
- Add pagination/search/filtering for larger product catalogs.
- Add an admin panel to manage products and view all orders.

## 📝 Internship Submission Checklist

- [ ] Push this code to a GitHub repo named `CodeAlpha_SimpleEcommerceStore`
- [ ] Record a short video walkthrough and post on LinkedIn, tagging @CodeAlpha
- [ ] Submit via the official CodeAlpha submission form

## 👩‍💻 Author

**Rukhsana Kanwal**
Computer Engineering Student
CodeAlpha Full Stack Development Intern
