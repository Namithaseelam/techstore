# TechStore – Mini Product Showcase Website

## Overview

TechStore is a modern, responsive Mini Product Showcase Website built using **Next.js (App Router)** and **TypeScript**. The application demonstrates component-based architecture, reusable code, responsive UI design, SEO best practices, client-side state management, and modern frontend development principles.

The project was developed as part of the technical assessment for the **Angular & Next.js Developer** position.

---

# Live Demo

> **Deployment:** *(Add your Vercel URL here after deployment)*

Example:

https://techstore.vercel.app

---

# GitHub Repository

> **Repository:** *(Add your GitHub repository URL here)*

Example:

https://github.com/yourusername/techstore

---

# Tech Stack

* Next.js 15 (App Router)
* React 19
* TypeScript
* Bootstrap 5
* Bootstrap Icons
* Context API
* Next.js Image Optimization
* ESLint

---

# Features Implemented

## Home Page

* Responsive Hero Section
* Featured Products
* Call-to-Action button
* Modern responsive layout

---

## Product Listing

* Product Grid
* Search functionality
* Category filtering
* Product sorting
* Responsive cards

---

## Product Details

* Product image
* Product description
* Brand
* Category
* Rating
* Stock
* Specifications
* Related Products
* Add to Cart

---

## Cart

* Add products
* Increase quantity
* Decrease quantity
* Remove products
* Clear Cart
* Order Summary
* Total Price calculation
* Cart count in Navbar

---

## Checkout

* Mock checkout flow
* Success page
* Cart cleared after successful checkout

---

## Authentication

* User Login
* Guest Login
* Logout
* User information stored in Local Storage

---

## About Us

* Company Overview
* Mission
* Vision
* Why Choose Us
* Team Members

---

## Contact Us

* Contact Information
* Contact Form
* Success Message
* Form Reset after Submission

---

# SEO Features

The project follows Next.js SEO best practices.

Implemented features include:

* Dynamic Metadata
* Page Titles
* Meta Descriptions
* Semantic HTML
* Heading Hierarchy (H1, H2, H3)
* robots.ts
* sitemap.ts
* Open Graph Metadata
* Metadata API

---

# Responsive Design

The application has been tested for:

* Mobile Devices
* Tablets
* Laptops
* Desktop Screens

Bootstrap Grid System has been used throughout the application.

---

# Folder Structure

```text
app/
├── about/
├── cart/
├── checkout/
│   └── success/
├── contact/
├── login/
├── products/
│   └── [slug]/
├── error.tsx
├── loading.tsx
├── not-found.tsx
├── robots.ts
├── sitemap.ts
├── layout.tsx
└── page.tsx

components/
├── about/
├── common/
├── contact/
├── home/
├── layout/
├── product/

context/
├── AuthContext.tsx
├── CartContext.tsx

hooks/
types/
utils/
data/
public/
```

---

# Application Architecture

The project follows a modular component architecture.

* Reusable Components
* Context API for State Management
* Utility Functions
* JSON-based Mock Data
* TypeScript Interfaces
* Dynamic Routing
* Separation of Concerns

---

# State Management

React Context API is used for:

* Authentication
* Shopping Cart

This avoids unnecessary prop drilling and keeps the application scalable.

---

# Routing

Implemented using the Next.js App Router.

Routes include:

* /
* /products
* /products/[slug]
* /cart
* /checkout/success
* /login
* /about
* /contact

---

# Data Source

Since backend APIs were not available, the application uses static JSON files located inside the `data` folder.

Example:

* products.json
* team.json

---

# Project Setup

## 1. Clone Repository

```bash
git clone <repository-url>
```

---

## 2. Navigate to Project

```bash
cd techstore
```

---

## 3. Install Dependencies

```bash
npm install
```

---

## 4. Run Development Server

```bash
npm run dev
```

Open:

http://localhost:3000

---

## 5. Production Build

```bash
npm run build
```

---

## 6. Start Production Server

```bash
npm start
```

---

## 7. Lint

```bash
npm run lint
```

---

# AI Tools Used

The following AI tools were used to assist development:

* ChatGPT (OpenAI)

  * Project architecture
  * Component planning
  * Next.js guidance
  * TypeScript support
  * SEO implementation
  * Code optimization
  * Documentation assistance

AI assistance was used to accelerate development while all implementation, integration, debugging, testing, and project organization were completed and verified during development.

---

# Architectural Decisions

* Used Next.js App Router for modern routing.
* Chose TypeScript for improved type safety and maintainability.
* Implemented Context API for authentication and cart state management.
* Used reusable UI components to reduce duplication.
* Followed modular folder structure for scalability.
* Used Bootstrap for rapid responsive UI development.
* Stored mock application data in JSON files to simulate backend APIs.
* Used Local Storage to persist authentication and shopping cart state.

---

# SOLID & DRY Principles

The project follows software engineering best practices:

* Single Responsibility Principle
* Reusable Components
* Separation of Concerns
* DRY (Don't Repeat Yourself)
* Modular Architecture

---

# Assumptions

* Backend APIs were not available.
* Authentication is simulated using Local Storage.
* Checkout is a mock implementation.
* Payment processing is simulated.
* Product data is stored in static JSON files.
* Team member images use publicly available placeholder image services.

---

# Limitations

* No real backend integration.
* No payment gateway.
* No database persistence.
* No user registration.
* No order history.
* Authentication is client-side only.

---

# Future Enhancements

* Backend API integration
* JWT Authentication
* User Registration
* Wishlist
* Product Reviews
* Order History
* Payment Gateway Integration
* Admin Dashboard
* Product Pagination
* Product Recommendations
* Dark Mode
* Unit Testing
* End-to-End Testing

---

# Performance Considerations

* Next.js Image Optimization
* Static JSON Data
* Optimized Component Rendering
* Responsive Images
* Metadata API
* Modular Component Design

---

# Developer

**Namitha Seelam**

Built as part of the technical assignment for the Angular & Next.js Developer position.
