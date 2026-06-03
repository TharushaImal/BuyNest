# BuyNest

BuyNest is a modern full-stack e-commerce platform developed as a personal software engineering project. Although originally started during my second year of study, the project is being designed and developed beyond academic requirements to simulate a real-world online shopping system.

The platform focuses on delivering a clean shopping experience for customers while providing scalable architecture, secure data management, and maintainable backend services using Java and Hibernate.

## Project Goals

- Build a production-style e-commerce application
- Apply software engineering best practices
- Gain hands-on experience with enterprise Java development
- Implement modern frontend and backend integration
- Prepare the foundation for future commercial-grade features

## Features

### Customer Features
- User Registration and Login
- Product Browsing and Searching
- Product Categories
- Shopping Cart Management
- Secure Checkout Process
- Order Tracking
- User Profile Management
- Responsive Design

### Admin Features
- Product Management (Add, Update, Delete)
- Category Management
- Customer Management
- Order Management
- Dashboard and Reports

## Tech Stack

### Backend
- Java
- Hibernate ORM
- JDBC
- RESTful APIs

### Database
- MySQL

### Frontend
- HTML5
- CSS3
- Bootstrap 5
- JavaScript

### Planned Integrations
- Payment Gateway
- Email Notifications
- Order Tracking
- Product Reviews
- Wishlist System

## Project Structure

```
BuyNest/
├── web/
│   ├── WEB-INF/
│   ├── assets/
│       ├── css/
│       ├── images/
│       └── js/
│   ├── product-images/
|   └── pages
|
├── src/
│   ├── conf/
│   └── java/
│       ├── controller/
│       ├── hibernate/
│       └── model/
│
|
├── 
├── 
│
├── 
└── README.md
```

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```

2. Move the project to your web server directory.

3. Create a MySQL database.

4. Import the provided SQL file.

5. Update database credentials in the configuration file.

6. Start Apache and MySQL.

7. Open the application in your browser.

## Database Configuration

Update the database connection settings:

```php
$host = "localhost";
$username = "root";
$password = "";
$database = "buynest";
```

## User Roles

### Customer
- Browse products
- Add products to cart
- Place orders
- Manage profile

### Administrator
- Manage products
- Manage categories
- Manage customers
- Manage orders
- View reports

## Screenshots

Add screenshots of the application here.

## Development Roadmap

### Completed
- User Authentication
- User Registration
- Login Validation
- Product Catalog
- Search Functionality
- Responsive UI Components

### In Progress
- Shopping Cart System
- Order Management
- User Dashboard

### Planned
- Payment Gateway Integration
- Invoice Generation
- Email Notifications
- Product Reviews & Ratings
- Wishlist Feature
- Admin Analytics Dashboard

## Contributors

- Project Team Members

## License

This project is developed for educational and academic purposes.
