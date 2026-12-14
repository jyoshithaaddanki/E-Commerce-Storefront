# 🛍️ ShopEase – E-Commerce Storefront

A modern and responsive E-Commerce web application built using React.js. ShopEase provides a simple online shopping experience where users can explore products, search for items, filter categories, view product details, manage their shopping cart, and enter checkout details.

---

## 📌 Project Overview

ShopEase is a frontend-based online shopping application developed to demonstrate modern web development concepts using React.

The application fetches product information from the Fake Store API and displays it in an organized shopping interface. It provides product browsing, cart management, and a demo checkout experience.

## 🎯 Project Objectives

- Develop a responsive e-commerce website.
- Understand React components and reusable UI.
- Implement navigation using React Router.
- Fetch product data from a REST API.
- Manage application state using Context API.
- Store cart information using Local Storage.
- Create a user-friendly shopping interface.

## ✨ Features

### 🏠 Home Page
- Modern homepage design.
- Shopping introduction and promotional section.
- Navigation to product collections.
- Featured shopping sections.

### 🛒 Products Page
- Display products dynamically using Fake Store API.
- Search products by name.
- Filter products by category.
- Sort products by price.
- Display product images, titles, and prices.
- Add products to the shopping cart.

### 📦 Product Details
- View individual product information.
- Display product images and descriptions.
- View product prices.
- Add products to cart.

### 🛍️ Shopping Cart
- Add and remove products.
- Increase and decrease product quantities.
- Calculate total price automatically.
- Clear the shopping cart.
- Display cart summary.

### 💳 Checkout Page
- Customer name and email fields.
- Phone number and delivery address.
- City and PIN code details.
- Order total display.
- Demo order placement.

### ✅ Order Success Page
- Display order confirmation.
- Show customer and delivery details.
- Display order total and date.
- Continue shopping option.

**Note:** Checkout is a demonstration feature. No real payment gateway or payment processing is implemented. Order details are stored locally in the browser.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Website structure |
| CSS3 | Styling and responsive design |
| JavaScript | Application logic |
| React.js | Frontend development |
| React Router DOM | Page navigation |
| Context API | Cart state management |
| Local Storage | Browser-side data storage |
| Fake Store API | Product data |
| Vite | Development and build tool |
| Git & GitHub | Version control |

## 📂 Project Folder Structure

```text
E-Commerce-Storefront/
│
├── public/
│
├── src/
│   ├── assets/
│   │   └── hero.png
│   │
│   ├── components/
│   │   └── Navbar.jsx
│   │
│   ├── context/
│   │   └── CartContext.jsx
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Products.jsx
│   │   ├── ProductDetails.jsx
│   │   ├── Cart.jsx
│   │   ├── Checkout.jsx
│   │   └── OrderSuccess.jsx
│   │
│   ├── App.jsx
│   ├── App.css
│   └── index.css
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## ⚙️ Installation and Setup

Follow these steps to run the project locally.

### Step 1: Clone the Repository

```bash
git clone https://github.com/jyoshithaaddanki/E-Commerce-Storefront.git
```

### Step 2: Open the Project Folder

```bash
cd E-Commerce-Storefront
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Start the Development Server

```bash
npm run dev
```

### Step 5: Open in Browser

Visit:

```text
http://localhost:5173/
```

## 🌐 API Integration

ShopEase uses the Fake Store API to retrieve sample product information.

**API Base URL:**

https://fakestoreapi.com

| Endpoint | Description |
|---|---|
| `/products` | Get all products |
| `/products/1` | Get an individual product |
| `/products/categories` | Get product categories |
| `/products/category/electronics` | Get products by category |

API Documentation: https://fakestoreapi.com/docs

The API provides sample shopping data for development and learning purposes.

## 🔄 Application Workflow

1. User visits the ShopEase homepage.
2. User explores the available products.
3. User searches or filters products.
4. User views individual product details.
5. User adds products to the cart.
6. User manages product quantities.
7. User enters delivery details on the checkout page.
8. User places a demo order.
9. The order confirmation page displays the order information.

## 🧠 Key Learning Outcomes

Through this project, I gained practical experience in:

- Building React applications.
- Creating reusable components.
- Managing state with Context API.
- Working with REST APIs.
- Implementing client-side routing.
- Using browser Local Storage.
- Designing responsive web pages.
- Managing projects with Git and GitHub.

## 🚀 Future Enhancements

- User registration and login.
- Wishlist functionality.
- Backend integration.
- MongoDB database integration.
- Real payment gateway integration.
- Order history and tracking.
- Admin dashboard.
- Product reviews and ratings.

## 👩‍💻 Developed By

**Jyoshitha**

B.Tech – Computer Science and Engineering  
Prathyusha Engineering College

**GitHub:**  
https://github.com/jyoshithaaddanki

## 📌 Project Repository

https://github.com/jyoshithaaddanki/E-Commerce-Storefront

---

⭐ If you find this project useful, consider giving the repository a star!

**Thank You for Visiting ShopEase! ❤️**