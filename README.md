# E-Commerce Client Workspace (Front-End)

Welcome to the frontend application of our Full-Stack E-Commerce platform. This client is built using React, Vite, and Ant Design components. It features a responsive layout with custom-tailored mobile viewports and a sticky navigation structure.

---

## 🚀 Key Features

* **Dynamic Product Search & Filtering:** The Topbar search bar allows users to filter products by query terms and category selectors. Filters sync seamlessly with URL query parameters (`/products?search=QueryText&category=SelectedCategory`) and support active tags clearing.
* **Persistent Cart Operations:** Full integration with browser `localStorage` to save, update quantities, and remove cart items synchronously.
* **Reactive Action Badges:** The cart icon in both desktop and mobile viewports renders a real-time red notification badge displaying the active number of cart items.
* **Sticky Navigation Layout:** The Topbar is pinned sticky to the top of the viewport during page scroll, while the sub-Navbar scrolls naturally with the page content to maximize screen efficiency.
* **Role-Based Workspace (Dashboards):** 
  * **Admin:** Welcomes the administrator and displays a direct shortcut to **Add Product**.
  * **User:** Welcomes the regular customer and displays a direct shortcut to **Go to Products Page**.
* **Pixel-Perfect Heights:** Related products list displays cards with standardized image heights to enforce uniform layouts on all screens.

---

## 🛠️ Tech Stack & Utilities

1. **Framework:** React v18 (SPA structure)
2. **Build Tool:** Vite
3. **Styling:** Vanilla CSS & TailwindCSS classes for flexible styling
4. **UI Toolkit:** Ant Design (Antd) components (for Input, Select, Breadcrumb, Button, Tag, etc.)
5. **Routing:** React Router DOM v6
6. **Linter:** Oxlint for rapid syntax checks

---

## ⚙️ Setup & Installation

### 1. Prerequisites
Make sure you have [Node.js](https://nodejs.org/) (v16+) installed.

### 2. Install Dependencies
Run the following command in the `Client` directory:
```bash
npm install
```

### 3. Environment Variables
Create a `.env` file in the `Client` directory and define your backend API endpoint:
```env
VITE_BACKEND_URL=http://localhost:5000
```

### 4. Development Server
Run the local Vite development server:
```bash
npm run dev
```

### 5. Build for Production
To bundle the frontend assets for production deployment:
```bash
npm run build
```

### 6. Linting Checks
To run the Oxlint syntax validation check:
```bash
npm run lint
```
