# ⚡ TINY. URL Shortener

A premium, full-stack URL shortening application built with **React** and **Spring Boot**. Featuring a modern "glassmorphism" UI, dynamic backgrounds, and robust backend handling for even the longest enterprise URLs.

---

## ✨ Features

- **🚀 Instant Shortening**: Transform long, complex URLs into concise links in seconds.
- **🎨 Premium UI/UX**: Stunning dark theme with mesh gradients, glassmorphism, and smooth micro-animations.
- **🔗 Long URL Support**: Optimized to handle URLs up to 2,000 characters (perfect for Flipkart, Amazon, and deep-linked marketing URLs).
- **💓 Live Redirection**: Automatic, high-performance redirection to target destinations.
- **🛠️ Tech Stack**:
  - **Frontend**: React.js, Vite, CSS3 (Modern Hooks & Transitions).
  - **Backend**: Spring Boot, Java 23, Maven.
  - **Database**: H2 In-Memory (SQL-ready for production scaling).

---

## 🛠️ Getting Started

### 1. Backend (Spring Boot)
The backend manages the shortening logic and link persistence.

```bash
cd url/demo
./mvnw spring-boot:run
```
- **Port**: `8080`
- **H2 Console**: `http://localhost:8080/h2-console`
- **JDBC URL**: `jdbc:h2:mem:testdb`

### 2. Frontend (React + Vite)
The frontend provides the premium interface for users.

```bash
cd url/sniply-react
npm install
npm run dev
```
- **Port**: `5173`
- **URL**: `http://localhost:5173/`

---

## 📸 UI Showcase

- **Modern Glassmorphism**: Cards feature backdrop-blur effects for a premium feel.
- **Dynamic Blobs**: Floating background elements create a sense of depth.
- **Pixel-Perfect**: Responsive design that looks great on all devices.

---

## 📝 Recent Improvements
- ✅ **Fixed Long URL Bug**: Increased database column length to 2000 characters to prevent 500 errors on complex links.
- ✅ **Home Page Added**: Backend root URL now shows a "Service Running" message instead of a 404 Whitelabel page.
- ✅ **Font Optimization**: Integrated *Syne* and *Inter* Google Fonts for a professional aesthetic.

---

## 📄 License
Designed and Developed for Portfolio Showcase.
