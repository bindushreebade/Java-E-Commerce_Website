# 🛒 Full Stack E-Commerce Platform

A full-stack e-commerce web application built using **Spring Boot, React, and MySQL** with secure JWT authentication, role-based authorization, persistent cart management, order placement, and admin dashboard functionality.

---

# 🚀 Features

## 🔐 Authentication & Security

* JWT Authentication
* Spring Security integration
* Role-Based Access Control (ADMIN / USER)
* Secure password encryption using BCrypt

---

## 🛍️ E-Commerce Functionalities

* Product browsing
* Persistent cart management
* Quantity increase/decrease in cart
* Order placement system
* Inventory/stock management
* Admin dashboard for product management

---

## 🏗️ Backend Features

* RESTful APIs
* Layered architecture:

    * Controller Layer
    * Service Layer
    * Repository Layer
* Hibernate & JPA ORM
* Global exception handling
* Input validation
* MySQL database integration
* Maven dependency management

---

# 🛠️ Tech Stack

## Backend

* Java
* Spring Boot
* Spring Security
* JWT
* Hibernate
* JPA
* MySQL
* Maven

## Frontend

* React
* Tailwind CSS
* Axios
* React Router

---

# 📂 Project Structure

## Backend

```bash
src/main/java/com/example/ecommercebackend
│
├── controller
├── service
├── repository
├── model
├── security
├── config
└── exception
```

## Frontend

```bash
src
│
├── pages
├── components
├── context
└── assets
```

---

# 🔑 API Endpoints

## Authentication

| Method | Endpoint           |
| ------ | ------------------ |
| POST   | /api/auth/register |
| POST   | /api/auth/login    |

---

## Products

| Method | Endpoint           |
| ------ | ------------------ |
| GET    | /api/products      |
| POST   | /api/products/add  |
| DELETE | /api/products/{id} |

---

## Cart

| Method | Endpoint                  |
| ------ | ------------------------- |
| GET    | /api/cart                 |
| POST   | /api/cart/{productId}     |
| PUT    | /api/cart/{id}?quantity=2 |
| DELETE | /api/cart/{id}            |

---

## Orders

| Method | Endpoint    |
| ------ | ----------- |
| POST   | /api/orders |

---

# ⚙️ Setup Instructions

## Backend Setup

### 1. Clone Repository

```bash
git clone https://github.com/bindushreebade/Java-E-Commerce_Website.git
```

### 2. Configure MySQL

Update:

```properties
application.properties
```

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/ecommerce
spring.datasource.username=root
spring.datasource.password=yourpassword
```

### 3. Run Backend

```bash
mvn spring-boot:run
```

Backend runs on:

```bash
http://localhost:8080
```

---

# 💻 Frontend Setup

### Install Dependencies

```bash
npm install
```

### Run Frontend

```bash
npm run dev
```

Frontend runs on:

```bash
http://localhost:5173
```

---

# 🔥 Highlights

* Full JWT-based authentication flow
* Persistent database cart
* Real-time cart quantity management
* Secure admin-only APIs
* RESTful backend architecture
* Production-style layered backend structure

---

# 📸 Future Improvements

* Order history page
* Payment gateway integration
* Product search & filtering
* Deployment
* Responsive frontend polish

---

# 👨‍💻 Author

Built with ❤️ using Spring Boot & React.
