# 🎯 Auction Gallery – Real-Time Bidding Platform

An online auction marketplace built with the **MERN stack**, where users can browse, bid, win, and manage unique items. Features include **live bidding**, **real-time notifications**, **JWT authentication**, **favorites**, and an **admin dashboard**.

---

## 🚀 Project Goal

To develop a full-stack, production-level auction platform using the MERN stack — optimized for **real-world use**, **portfolio showcasing**, and **freelancing gigs**.

---

## 📄 Pages & Features Overview

### 🏠 Home Page
- Hero section with CTA ("Explore Auctions")
- Carousel of upcoming auctions
- Quick access to live auctions
- Highlights: Top 3 items (highest bid / most favorited)

### 🔍 Auctions Page
- Browse all auction items
- Filters: Category, Time left, Price range
- Search bar
- Paginated or infinite scroll
- Real-time countdown
- Actions: Place Bid, Add to Favorites

### 📄 Auction Detail Page
- Full item description
- Live bid history
- Bid placement with validation (min + increment)
- Shareable link
- Related auctions section

### ❤️ Favorites Page
- View favorited items
- Remove from favorites
- Total of all current bids on favorites

### 👤 User Dashboard
- My Bids (active + expired)
- Won Auctions
- Profile settings (password, profile image)
- Notification center (outbids, ending soon alerts)

### 🛠 Admin Dashboard *(Protected)*
- View all users
- Add/Edit/Delete auction items
- Manage reported content
- Block/Unblock users

### 🔐 Login / Register
- JWT authentication
- Role-based access: `user`, `admin`, `seller`
- Google OAuth (optional)

### ➕ Create Auction Page
- For sellers/admins
- Form: Title, Description, Category, Start Bid, End Time, Min Increment
- Image upload (Cloudinary)
- Preview option

### 🗂 Categories Page *(Optional)*
- Browse auctions by category (Electronics, Art, etc.)

### ❓ How It Works Page
- Beginner-friendly guide
- Visual walkthrough of bidding process
- FAQ section

### ⚠️ 404 & Error Pages
- Custom 404
- Global fallback for broken routes

---

## 🧠 Core Functional Requirements

### 🔐 Authentication
- JWT-based sign up/login
- Role-based protection using `PrivateRoute`
- Secure password hashing

### 🔁 Auctions
- Real-time countdowns
- Bid validation (min + increment rules)
- Auto-end auctions with status update
- Show current highest bidder live

### 💸 Bidding Logic
- No consecutive bids by the same user
- Outbid notifications
- Auction winner alert on item close
- “Sold” status for ended auctions

### ❤️ Favorites System
- User-specific favorite list
- Stored securely in MongoDB

### 🔔 Notifications
- Real-time alerts via Socket.io
- Badge indicator in navbar
- Types: Outbid, Won Auction, Auction Ending Soon

### 💳 Payments *(Optional for MVP)*
- Stripe integration
- Checkout for won items
- Store transactions securely

### 🧑‍💼 Admin Controls
- Full CRUD on auctions
- Review & manage flagged items
- User moderation

---

## 🛠 Tech Stack

### Frontend
- React
- TailwindCSS + DaisyUI
- Axios
- React Router
- Framer Motion (Animations)

### Backend
- Node.js + Express
- MongoDB + Mongoose
- JSON Web Tokens (JWT)
- Multer (for image handling)
- Socket.io (real-time features)

### Others
- Cloudinary (image uploads)
- Stripe (optional payment system)
- Deployment: Netlify (frontend) + Render/Fly.io (backend)

---

## 🌐 General Enhancements
- Fully mobile-responsive layout
- Skeleton loading components
- Toasts for UX feedback
- Smooth animations (GSAP/Framer Motion)
- SEO-friendly meta tags

---

## 📦 Setup Instructions (coming soon)

> Full installation, environment setup, and deployment guide will be added here soon.

---

## 📸 Sneak Peek (coming soon)

> Screenshots or Loom demo preview will be added to visualize the experience.

---

## 👨‍💻 Author

**Ashik** — MERN Stack Developer, Portfolio Project  
[Email](mailto:your@email.com) • [LinkedIn](#) • [GitHub](#)

---

## 📜 License

MIT – Free to use with attribution.
