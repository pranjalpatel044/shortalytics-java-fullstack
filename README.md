# 🚀 Shortalytics - URL Shortener & Analytics Platform

![Java](https://img.shields.io/badge/Backend-Spring%20Boot-6DB33F?logo=springboot&logoColor=white) ![React](https://img.shields.io/badge/Frontend-React.js-61DAFB?logo=react&logoColor=black) ![MySQL](https://img.shields.io/badge/Database-MySQL-4479A1?logo=mysql&logoColor=white) ![Security](https://img.shields.io/badge/Auth-JWT%20Security-red) ![Chart.js](https://img.shields.io/badge/Analytics-Chart.js-FF6384?logo=chartdotjs&logoColor=white)

## 📖 Overview
**Shortalytics** is a modern, full-stack URL shortening web application designed for performance and scalability. It allows users to generate concise short links and provides a detailed **Analytics Dashboard** to track click performance in real-time.

Built with **Spring Boot (Java 21)** and **React**, this application features secure **JWT Authentication** and interactive data visualization using **Chart.js**, making it a production-ready solution for link management.

## ✨ Key Features

### 📊 Advanced Analytics
* **Visual Data:** Interactive charts powered by `react-chartjs-2` to visualize click trends over time.
* **Traffic Tracking:** Monitor total clicks per link to measure engagement.
* **Date Filtering:** Filter analytics data to analyze performance for specific periods.

### 🔗 Link Management
* **Instant Shortening:** Generate short, memorable links in milliseconds.
* **Clipboard Actions:** One-click copy functionality with `react-hot-toast` notifications.
* **Redirect Engine:** Fast and reliable redirection to the original URL.

### 🔐 Security & UI
* **Secure Auth:** User registration and login protected by **Spring Security & JWT**.
* **Modern UI:** Responsive design built with **Tailwind CSS** and smooth animations using **Framer Motion**.
* **User Dashboard:** Centralized hub to manage, view, and delete shortened links.

## 🛠 Tech Stack

| Component | Technologies Used |
| :--- | :--- |
| **Backend** | Java 21, Spring Boot, Spring Security (JWT) |
| **Frontend** | React.js, Tailwind CSS, Framer Motion |
| **Database** | MySQL |
| **Visualization** | Chart.js, React-Chartjs-2 |
| **Tools** | Maven, Git, Postman |

## 📸 Screenshots
| Landing Page | User Dashboard |
|:---:|:---:|
| ![Landing](./url-shortener-fe/screenshots/landing.png) | ![Dashboard](./url-shortener-fe/screenshots/dashboard.png) |

| Analytics & Charts | Login Screen |
|:---:|:---:|
| ![Analytics](./url-shortener-fe/screenshots/analytics.png) | ![Login](./url-shortener-fe/screenshots/login.png) |

## 🔌 API Endpoints
The backend exposes RESTful APIs for seamless frontend integration:

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| **POST** | `/api/auth/register` | Register a new user |
| **POST** | `/api/auth/login` | Authenticate user & get JWT |
| **POST** | `/api/urls/shorten` | Create a new short URL |
| **GET** | `/api/urls/myurls` | Fetch all URLs for the logged-in user |
| **GET** | `/api/analytics/{shortUrl}` | Get click data & charts for a link |
| **GET** | `/{shortUrl}` | Redirect to the original URL |

## 🚀 Getting Started

### Prerequisites
* **Java JDK 21** or higher
* **Node.js** (v18+) & **npm**
* **MySQL** installed and running

### 1️⃣ Backend Setup (Spring Boot)
1.  Clone the repository and navigate to the backend folder:
    ```bash
    git clone [https://github.com/pranjalpatel044/shortalytics.git](https://github.com/pranjalpatel044/shortalytics.git)
    cd shortalytics/backend
    ```
2.  Configure database in `src/main/resources/application.properties`:
    ```properties
    spring.datasource.url=jdbc:mysql://localhost:3306/shortalytics_db
    spring.datasource.username=root
    spring.datasource.password=your_password
    app.jwt.secret=your_super_secret_key
    ```
3.  Run the application:
    ```bash
    mvn spring-boot:run
    ```

### 2️⃣ Frontend Setup (React)
1.  Navigate to the frontend folder:
    ```bash
    cd ../url-shortener-fe
    ```
2.  Install dependencies and run:
    ```bash
    npm install
    npm run dev
    ```

---
**Developed by [Pranjal Patel](https://github.com/pranjalpatel044)**
