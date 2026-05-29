# 🖋️ Blogify — Modern Blogging Platform 

Live Link : https://blog-platform-three-gamma.vercel.app/

Blogify is a stunning, high-performance, dark-themed frontend for a full-stack blogging platform. Built with **React**, **Vite**, **React Router**, **Tailwind CSS**, and **Context API**, it features a modern glassmorphism design system, responsive user interfaces, and mock data operations.

---

##  Features

-  **Dark Theme by Default** — A premium, immersive color palette with vibrant background glowing orbs.
-  **Glassmorphism UI** — Soft frosted backdrops, subtle card borders, and sleek transitions.
-  **Fully Responsive** — Beautiful, fluid experience tailored for desktop, tablet, and mobile browsers (with dynamic mobile drawer).
-  **Interactive Search & Filter** — Instant filtering of posts by title, excerpt, or category.
-  **Authentication State** — Simulated login, registration, and automatic demo account access powered by Context API.
-  **Post & Comment Management** — Complete CRUD capability for posts (create, read, edit, delete), dynamic comment section, and like reactions.
-  **Skeletons & Transitions** — Built-in shimmering skeleton loading placeholders and clean micro-animations.

---

##  Tech Stack

- **Framework:** React 19 + Vite 8
- **Styling:** Tailwind CSS v4 (Vite Plugin)
- **Routing:** React Router v7
- **Icons:** Lucide React
- **State Management:** React Context API

---

##  File Structure

```
src/
├── components/
│   ├── Navbar.jsx          # Scroll-aware navigation bar & mobile drawer
│   ├── Footer.jsx          # Multi-column footer with brand social links
│   ├── BlogCard.jsx        # Grid & featured horizontal layouts with animations
│   ├── CommentCard.jsx     # User comments with avatar and relative dates
│   ├── ProtectedRoute.jsx  # Security barrier for author paths
│   └── LoadingSpinner.jsx  # Custom dual-ring spinner & shimmer skeletons
├── context/
│   └── AppContext.jsx      # Global Auth & Blog state controls
├── data/
│   └── mockData.js         # Curated articles, users, and date helpers
├── pages/
│   ├── HomePage.jsx        # Landing hero, stats, search, & post feed
│   ├── BlogDetailsPage.jsx # Article contents, interactions, & comments
│   ├── LoginPage.jsx       # Email/password form + instant demo access
│   ├── RegisterPage.jsx    # Signup form with inline validation
│   ├── CreatePostPage.jsx  # Author compose console
│   ├── EditPostPage.jsx    # Post correction controls (author-only)
│   └── ProfilePage.jsx     # User overview, author statistics, & post list
├── App.jsx                 # Routing and Provider tree shell
└── index.css               # Design tokens, custom animations & utilities
```

---

##  Getting Started

Follow these steps to run the application locally on your machine:

### 1. Install Dependencies
```bash
npm install
```

### 2. Launch Local Dev Server
```bash
npm run dev
```
Open **[http://localhost:5174](http://localhost:5174)** in your web browser to explore.

### 3. Run Production Build
```bash
npm run build
```

---

##  Demo Credentials

For quick testing without creating a new account:
- **Email:** `alex@example.com`
- **Password:** `password123`
*Or simply click the **"Try Demo Account"** button on the Login page!*
