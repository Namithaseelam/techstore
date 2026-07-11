# TechStore – Mini Product Showcase Website

## Overview

TechStore is a modern, responsive Mini Product Showcase Website built using **Next.js (App Router)** and **TypeScript**. The application demonstrates component-based architecture, reusable code, responsive UI design, SEO best practices, client-side state management, and modern frontend development principles.

The project was developed as part of the technical assessment for the **Angular & Next.js Developer** position.

---

# Live Demo

**Deployment:**
https://techstore-black.vercel.app

---

# GitHub Repository

**Repository:**
https://github.com/Namithaseelam/techstore.git

---

# Tech Stack

* Next.js (App Router)
* React
* TypeScript
* Bootstrap 5
* Bootstrap Icons
* React Context API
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
* Responsive product cards

---

## Product Details

* Product Image
* Product Description
* Brand Information
* Category
* Rating
* Stock Availability
* Product Specifications
* Related Products
* Add to Cart functionality

---

## Cart

* Add Products
* Increase Quantity
* Decrease Quantity
* Remove Products
* Clear Cart
* Order Summary
* Total Price Calculation
* Dynamic Cart Count in Navbar

---

## Checkout

* Mock Checkout Flow
* Order Success Page
* Cart cleared after successful checkout

---

## Authentication

* User Login
* Guest Login
* Logout
* User information persisted using Local Storage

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
* Automatic Form Reset after submission

---

# SEO Features

The project follows Next.js SEO best practices.

Implemented features include:

* Dynamic Metadata API
* Dynamic Page Titles
* Meta Descriptions
* Semantic HTML
* Proper Heading Hierarchy (H1, H2, H3)
* robots.ts
* sitemap.ts
* Open Graph Metadata

---

# Responsive Design

The application has been tested for:

* Mobile Devices
* Tablets
* Laptops
* Desktop Screens

Bootstrap Grid System has been used throughout the application to ensure responsiveness.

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
* React Context API for State Management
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

This approach avoids unnecessary prop drilling and keeps the application scalable and maintainable.

---

# Routing

Implemented using the Next.js App Router.

Available Routes:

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

Files used:

* products.json
* team.json

---

# Project Setup

## 1. Clone Repository

```bash
git clone https://github.com/Namithaseelam/techstore.git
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

Open your browser and visit:

```
http://localhost:3000
```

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

## 7. Run ESLint

```bash
npm run lint
```

---

# AI Tools Used

The following AI tool was used to assist during development:

**ChatGPT (OpenAI)**

Used for:

* Project planning
* Folder structure design
* Next.js App Router guidance
* TypeScript implementation
* Component architecture
* Context API implementation
* SEO recommendations
* Debugging assistance
* Code optimization
* README documentation
* Deployment guidance

AI was used as a development assistant for planning, learning, debugging, and documentation. All generated suggestions were reviewed, integrated, tested, and adapted before inclusion in the final project.

---

# Architectural Decisions

* Used Next.js App Router for modern routing.
* Chose TypeScript for improved type safety and maintainability.
* Implemented React Context API for authentication and shopping cart state management.
* Created reusable UI components to reduce duplication.
* Followed a modular folder structure for better scalability.
* Used Bootstrap 5 for responsive and consistent UI development.
* Stored mock application data in JSON files to simulate backend APIs.
* Used Local Storage to persist authentication and shopping cart data.

---

# SOLID & DRY Principles

The project follows software engineering best practices:

* Single Responsibility Principle (SRP)
* Reusable Components
* Separation of Concerns
* DRY (Don't Repeat Yourself)
* Modular Architecture

---

# Assumptions

* Backend APIs were unavailable.
* Authentication is simulated using Local Storage.
* Checkout is a mock implementation.
* Payment processing is simulated.
* Product data is loaded from static JSON files.
* Team member images use publicly available placeholder image services.

---

# Limitations

* No real backend integration
* No payment gateway integration
* No database persistence
* No user registration
* No order history
* Client-side authentication only

---

# Future Enhancements

* Backend API Integration
* JWT Authentication
* User Registration
* Wishlist Feature
* Product Reviews & Ratings
* Order History
* Payment Gateway Integration
* Admin Dashboard
* Product Pagination
* Product Recommendations
* Dark Mode Support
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

GitHub: https://github.com/Namithaseelam

Project Repository: https://github.com/Namithaseelam/techstore.git

Live Demo: https://techstore-black.vercel.app

Built as part of the technical assignment for the **Angular & Next.js Developer** position at **Revalsys Technologies**.
