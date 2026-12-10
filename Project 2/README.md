# 🛍️ ShopEase – E-Commerce Website

ShopEase is a responsive e-commerce web application developed using React.js and Vite. It allows users to explore products, search and filter items, view product details, manage their shopping cart, and proceed through a simple checkout process.

The application fetches product information dynamically using the Fake Store API and provides a simple and user-friendly shopping experience.

## ✨ Features

- **Product Listing:** Browse a collection of products fetched from the Fake Store API.
- **Product Search:** Search for products by their names.
- **Category Filtering:** Filter products based on different categories.
- **Product Sorting:** Sort products by price (low to high, high to low) and customer ratings.
- **Product Details:** View individual product descriptions, prices, categories, images, and ratings.
- **Shopping Cart:** Add products to the cart and manage selected items.
- **Quantity Management:** Increase or decrease product quantities.
- **Remove Products:** Remove unwanted products from the cart.
- **Cart Persistence:** Shopping cart data is saved using browser localStorage.
- **Checkout:** Enter customer details and place a sample order.
- **Responsive Design:** User-friendly interface for desktop and mobile devices.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| JavaScript | Application functionality |
| HTML5 | Web page structure |
| CSS3 | Styling and responsive design |
| Vite | Development server and build tool |
| React Router DOM | Navigation and routing |
| Fake Store API | Product data and information |
| Local Storage | Shopping cart persistence |

## 📂 Project Structure

```text
ecommerce-store/
│
├── public/
│   ├── favicon.svg
│   └── icons.svg
│
├── src/
│   ├── assets/
│   ├── components/
│   ├── context/
│   ├── pages/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## 🚀 Getting Started

Follow these instructions to run the project locally.

### Prerequisites

Make sure you have the following installed:

- Node.js
- npm (Node Package Manager)
- Visual Studio Code (recommended)

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/your-username/ecommerce-store.git
```

**2. Navigate to the project directory**

```bash
cd ecommerce-store
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

**5. Open the application**

Open the local URL displayed in your terminal, usually:

```text
http://localhost:5173/
```

## 🌐 API Integration

This project uses the [Fake Store API](https://fakestoreapi.com/) to retrieve product information.

The API provides:

- Product details
- Product images
- Product prices
- Product categories
- Product ratings

All product information is dynamically fetched from the API.

## 🛒 Application Pages

- **Home:** Displays products with search, filtering, and sorting options.
- **Product Details:** Displays detailed information about individual products.
- **Shopping Cart:** Allows users to manage products and quantities.
- **Checkout:** Collects customer information and simulates order placement.

## 🔮 Future Enhancements

- User registration and login authentication.
- Secure payment gateway integration.
- Backend development and database connectivity.
- Order history and tracking.
- Wishlist functionality.
- Admin dashboard for product management.

- 
