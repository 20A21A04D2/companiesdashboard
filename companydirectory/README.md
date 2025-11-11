# 🏢 Companies Directory – Frontend Developer Assessment (Frontlines Media)

A fully responsive **React.js application** that displays a directory of companies with search, filtering, sorting, pagination, and CSV export functionality.  
This project is built as part of the **Frontend Developer Assessment** for **Frontlines Media**.

---

## 🚀 Features

✅ Dynamic Search with debounce (type and filter updates smoothly)  
✅ Filter by **Location** and **Industry**  
✅ Sort by **Name, Industry, Employees, or Founded Year**  
✅ Pagination for better UX (6 companies per page)  
✅ Export filtered company data as `.csv`  
✅ Responsive UI for desktop, tablet, and mobile  
✅ Beautiful design using **Tailwind CSS** and **Lucide React Icons**  

---

## 🧩 Tech Stack

- ⚛️ React.js (Hooks + Functional Components)  
- 🎨 Tailwind CSS (for styling)  
- 🧠 JavaScript (ES6+)  
- 🧰 Vite (for fast development)  
- 🖼 Lucide React (for icons)  

---

## 🛠️ Installation & Setup Guide

Follow these steps to set up and run the project locally 👇

### 1️⃣ Clone the Repository
git clone https://github.com/your-username/companies-directory.git
cd companies-directory

### 2️⃣ Install Dependencies
npm install
### 3️⃣ Run the application
npm run dev
Then open your browser at 👉 http://localhost:5173
### 📁 Folder Structure
📦 companies-directory
├── 📁 src
│   ├── 📁 components
│   │   ├── CompanyCard.jsx
│   │   ├── FilterBar.jsx
│   │   ├── Pagination.jsx
│   │   ├── Loader.jsx
│   │   └── ErrorMessage.jsx
│   ├── 📁 mock
│   │   └── companies.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── tailwind.config.js
├── package.json
└── README.md
### 💡 Key Concepts Used

1. React Hooks: useState, useEffect, useMemo

2. Debounce Implementation for smooth searching

3. Dynamic Filtering by name, location, and industry

4. Sorting Logic for various fields

5. Pagination Logic (client-side)

6. CSV Export using Blob API

7. Conditional Rendering: Loading, Error, Empty States
