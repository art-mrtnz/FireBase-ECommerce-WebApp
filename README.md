## Firebase E-Commerce WebApp

This is a modern e-commerce web application built with React, Firebase, Redux Toolkit, and Vite. It features user authentication, product catalog, shopping cart, order history, and admin product management.

### Features
- User registration, login, and authentication (Firebase Auth)
- Browse and search products
- Add/remove products to/from cart
- Place orders and view order history
- Admin: Add and manage products
- Responsive, modern UI

### Tech Stack
- React 18
- Redux Toolkit
- React Router DOM
- Firebase (Auth, Firestore, Analytics)
- React Query
- Vite (build tool)

### Getting Started
1. **Install dependencies:**
	```bash
	npm install
	```
2. **Start the development server:**
	```bash
	npm run dev
	```
3. **Open your browser:**
	Visit [http://localhost:5173](http://localhost:5173)

### Project Structure
- `src/` — Main source code
  - `pages/` — App pages (Home, Cart, Auth, etc.)
  - `components/` — Reusable UI components
  - `api/` — API and Firebase logic
  - `redux/` — Redux store and slices

### Firebase Setup
This project uses Firebase for authentication and data storage. Update `src/firebase.js` with your Firebase project config if needed.

### Scripts
- `npm run dev` — Start development server
- `npm run build` — Build for production
- `npm run preview` — Preview production build

---
**Author:** art-mrtnz
