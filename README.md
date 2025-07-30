# 🛒 Genz-Wardrobe — Full-Stack E-Commerce Platform

A modern, fully responsive e-commerce application built with **React**, integrated with **Firebase**, **Razorpay**, **Ollama AI**, and various advanced features including **voice search**, **role-based admin panel**, **real-time subscription management**, and more.

---

## 🚀 Features

### 👤 User Functionality
- 🔐 **Login & Register**: Firebase Authentication with email-password flow
- 🛍️ **Product Display**: Product catalog fetched from **FakeStore API**
- 🎙️ **Voice Search**: Search products via voice commands
- 🎥 **Animations**: Enhanced user experience with **Framer Motion**
- 🧠 **AI Chatbot**: Integrated **Ollama (LLaMA3)** powered shopping assistant
- 🧾 **Offers & Coupons**: Avail exclusive product discounts
- 🚚 **Fastest Delivery**: Display estimated fastest delivery per product
- 🧪 **Advanced Filtering**: Dynamic product filters (price, category, availability, etc.)
- 🛒 **Cart & Checkout**: Seamless add to cart, order placement
- 💳 **Payment Gateway**: Razorpay integration for real-time payments
- 🔳 **QR Payment**: Supports QR-based payment (via `react-qr-code`)
- ✉️ **Contact Us**: Email queries using **Email.js**
- 📦 **Free Delivery**: Option based on user plan or offers
- ❌ **Page Not Found / Empty Cart Pages** for smooth UX

---

### 🛠️ Admin Dashboard
- 🔑 **Access Control (ACL)**: Role-based access (admin/user)
- 📦 **Inventory Management**:
  - Track units in stock
  - Monitor how many units sold in the past month
- ➕ **Add/Edit/Delete Products**
- 🏷️ **Manage Offers & Coupons**
- 📊 **Real-time Subscription Plans**: View & upgrade plans (Basic, Standard, Prime)

---

## 💡 Subscription System
- 🪙 **Plans**: Basic | Standard | Prime
- 🔁 **Real-Time Updates**: Users can subscribe or upgrade dynamically
- 🎁 **Plan Benefits**: Discounts, free delivery, exclusive offers

---

## 📦 Tech Stack

| Technology     | Purpose                        |
|----------------|--------------------------------|
| React          | Frontend UI                    |
| Firebase       | Auth, Firestore DB, Hosting    |
| FakeStore API  | Product data                   |
| Razorpay       | Online payment integration     |
| Framer Motion  | UI animations                  |
| Email.js       | Contact form email integration |
| Ollama (LLaMA3)| AI shopping assistant          |
| Tailwind CSS   | Styling                        |
| React QR Code  | QR-based payment support       |
| React Router   | Routing                        |
| React Context  | Global state management        |

---

## 📁 Folder Overview
src/
├── components/
│ ├── Navbar.jsx
│ ├── Footer.jsx
│ ├── ProductCard.jsx
│ ├── VoiceSearch.jsx
│ ├── Offers.jsx
│ └── ChatBot.jsx
├── pages/
│ ├── Home.jsx
│ ├── Login.jsx
│ ├── Signup.jsx
│ ├── Checkout.jsx
│ ├── AdminDashboard.jsx
│ ├── PageNotFound.jsx
│ └── CartEmpty.jsx
├── context/
│ ├── AuthContext.jsx
│ └── SubscriptionContext.jsx
├── firebase/
│ └── config.js
└── App.jsx


---

## 🔐 Role-Based Access Control (ACL)

- 🔓 **User**:
  - View products
  - Use voice search, chatbot
  - Manage cart, place orders
  - Access offers and contact form

- 🔒 **Admin**:
  - Add/edit/delete products
  - Manage inventory, view sales
  - Create/manage coupons
  - Access analytics & subscription data

---

## 📌 Notes

- Ensure your Firebase Firestore rules are updated for secure role-based access.
- Store user roles (`admin`/`user`) in Firestore and validate them during login.
- Keep your Firebase config and Razorpay keys secure (use `.env`).

---

## 📤 Deployment

- Hosted on **Netlify**
- Optimized for both desktop and mobile screens

---

## 🤝 Contact

Built by **[Sahil Bijlani]**  
📧 Email: bijlanisahil511@gmail.com  
🔗 [LinkedIn](https://www.linkedin.com/in/sahil-bijlani-3802a920a/) | [GitLab](https://gitlab.com/sahil-bijlani)

---


