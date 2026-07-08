<p align='center'>
<img src="./frontend/public/biglogo.png" width="200"/>
</p>

# FlowPos - Smart POS & Inventory Management System

FlowPos is a full-stack Point of Sale (POS) and inventory management solution built for retail shops, grocery stores, and small to medium-sized businesses. The system is designed to streamline sales, inventory tracking, customer management, and reporting through a single, modern platform powered by the MERN stack.

---

## Introduction

FlowPos helps businesses manage daily operations efficiently by combining a fast checkout system, real-time inventory tracking, customer records, and insightful analytics. The application emphasizes usability, performance, and security, making it suitable for both single-store and growing business environments.

---

## Technology Stack

### Frontend Technologies

<p align="left">
  <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/react/react-original.svg" width="40"/>
  <img src="https://vitejs.dev/logo.svg" width="40"/>
  <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/redux/redux-original.svg" width="40"/>
  <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/javascript/javascript-original.svg" width="40"/>
  <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/html5/html5-original.svg" width="40"/>
  <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/css3/css3-original.svg" width="40"/>
  <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/tailwindcss/tailwindcss-original.svg" width="40"/>
</p>

- **React 19** – Component-based UI development
- **Vite** – Fast development server and build tool
- **Redux Toolkit** – Predictable state management
- **React Router v7** – Client-side routing
- **Tailwind CSS v4** – Utility-first responsive styling
- **Recharts** – Interactive data visualizations
- **Axios** – API communication

---

### Backend Technologies

<p align="left">
  <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/nodejs/nodejs-original.svg" width="40"/>
  <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/express/express-original.svg" width="40"/>
  <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/mongodb/mongodb-original.svg" width="40"/>
  <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/javascript/javascript-original.svg" width="40"/>
</p>

- **Node.js** – Server-side runtime
- **Express.js v5** – REST API framework
- **MongoDB** – NoSQL database
- **Mongoose** – Object Data Modeling (ODM)
- **JWT** – Secure authentication tokens
- **bcryptjs** – Password encryption
- **PDFKit** – Invoice PDF generation
- **Nodemailer** – Email services
- **Morgan** – HTTP request logging
- **CORS** – Secure cross-origin handling

---

## Features

### Authentication & Authorization

- Secure user registration and login with JWT authentication
- Role-based access control (Owner, Admin)
- Protected routes and API endpoints
- Password encryption with bcrypt

### Inventory Management

- Add, edit, and delete inventory items
- Track stock quantities in real-time
- Low stock alerts and notifications
- SKU and category management
- Cost price and selling price tracking
- Multiple unit types (kg, litre, pcs, etc.)
- Profit margin calculations

### Customer Management

- Comprehensive customer database
- Customer profile with contact details
- Transaction history tracking
- Search and filter capabilities

### Point of Sale (POS)

- Intuitive, fast checkout interface
- Multiple payment methods (Cash, UPI, Card, Credit)
- Discount application
- Real-time inventory updates
- Invoice generation with PDF export
- Print-ready invoice format

### Reports & Analytics

- Sales reports with date range filtering
- Revenue and profit tracking
- Top-selling products analysis
- Interactive charts and visualizations (Recharts)
- Export capabilities

### Invoice Management

- Automatic invoice number generation
- Detailed invoice view
- Payment status tracking (Paid, Unpaid, Partial)
- Invoice history
- PDF generation for printing/sharing
- Email invoice capability

## Project Structure

```
FlowPOS/
├── backend/
│   ├── config/
│   │   └── db.js                 # Database connection
│   ├── controllers/
│   │   ├── authController.js     # Authentication logic
│   │   ├── customerController.js # Customer operations
│   │   ├── inventoryController.js# Inventory operations
│   │   ├── posController.js      # POS/Invoice operations
│   │   └── reportController.js   # Analytics & reports
│   ├── middlewares/
│   │   └── authMiddleware.js     # JWT verification
│   ├── models/
│   │   ├── User.js               # User schema
│   │   ├── Item.js               # Inventory item schema
│   │   ├── Customer.js           # Customer schema
│   │   ├── Invoice.js            # Invoice schema
│   │   ├── Transaction.js        # Transaction schema
│   │   └── Notification.js       # Notification schema
│   ├── routes/
│   │   ├── authRoutes.js         # Auth endpoints
│   │   ├── customerRoutes.js     # Customer endpoints
│   │   ├── inventoryRoutes.js    # Inventory endpoints
│   │   ├── posRoutes.js          # POS endpoints
│   │   └── reportRoutes.js       # Report endpoints
│   ├── utils/                    # Helper functions
│   ├── invoices/                 # Generated PDF invoices
│   ├── .env                      # Environment variables
│   ├── server.js                 # Entry point
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Layout.jsx        # Main layout wrapper
    │   │   └── Sidebar.jsx       # Navigation sidebar
    │   ├── pages/
    │   │   ├── Login.jsx         # Login page
    │   │   ├── Register.jsx      # Registration page
    │   │   ├── Dashboard.jsx     # Analytics dashboard
    │   │   ├── POS.jsx           # Point of Sale interface
    │   │   ├── Inventory.jsx     # Inventory list
    │   │   ├── AddItem.jsx       # Add new item
    │   │   ├── EditItem.jsx      # Edit item
    │   │   ├── Customers.jsx     # Customer list
    │   │   ├── AddCustomer.jsx   # Add new customer
    │   │   ├── EditCustomer.jsx  # Edit customer
    │   │   ├── CustomerDetail.jsx# Customer details
    │   │   ├── Invoice.jsx       # Invoice list
    │   │   ├── InvoiceDetail.jsx # Invoice details
    │   │   └── Reports.jsx       # Reports & analytics
    │   ├── redux/
    │   │   ├── store.js          # Redux store
    │   │   └── slices/
    │   │       ├── authSlice.js  # Auth state
    │   │       ├── inventorySlice.js
    │   │       ├── customerSlice.js
    │   │       ├── posSlice.js
    │   │       └── reportsSlice.js
    │   ├── services/
    │   │   └── api.js            # API configuration
    │   ├── App.jsx               # Main app component
    │   ├── main.jsx              # Entry point
    │   └── index.css             # Global styles
    ├── index.html
    ├── vite.config.js
    └── package.json
```

## Getting Started

### Prerequisites

- **Node.js** (v18 or higher)
- **MongoDB** (v6 or higher) - Local or Atlas
- **npm** or **yarn**

## API Endpoints

### Authentication

| Method | Endpoint             | Description       | Auth Required |
| ------ | -------------------- | ----------------- | ------------- |
| POST   | `/api/auth/register` | Register new user | No            |
| POST   | `/api/auth/login`    | Login user        | No            |
| GET    | `/api/auth/profile`  | Get user profile  | Yes           |

### Inventory

| Method | Endpoint                   | Description         | Auth Required |
| ------ | -------------------------- | ------------------- | ------------- |
| POST   | `/api/inventory`           | Add new item        | Yes           |
| GET    | `/api/inventory`           | Get all items       | Yes           |
| GET    | `/api/inventory/low-stock` | Get low stock items | Yes           |
| GET    | `/api/inventory/:id`       | Get single item     | Yes           |
| PUT    | `/api/inventory/:id`       | Update item         | Yes           |
| DELETE | `/api/inventory/:id`       | Delete item         | Yes           |

### Customers

| Method | Endpoint                          | Description               | Auth Required |
| ------ | --------------------------------- | ------------------------- | ------------- |
| POST   | `/api/customers`                  | Add new customer          | Yes           |
| GET    | `/api/customers`                  | Get all customers         | Yes           |
| GET    | `/api/customers/:id`              | Get customer details      | Yes           |
| PUT    | `/api/customers/:id`              | Update customer           | Yes           |
| DELETE | `/api/customers/:id`              | Delete customer           | Yes           |
| GET    | `/api/customers/:id/transactions` | Get customer transactions | Yes           |

### POS / Invoices

| Method | Endpoint               | Description         | Auth Required |
| ------ | ---------------------- | ------------------- | ------------- |
| POST   | `/api/pos/invoice`     | Create new invoice  | Yes           |
| GET    | `/api/pos/invoices`    | Get all invoices    | Yes           |
| GET    | `/api/pos/invoice/:id` | Get invoice details | Yes           |
| DELETE | `/api/pos/invoice/:id` | Delete invoice      | Yes           |

### Reports

| Method | Endpoint               | Description           | Auth Required |
| ------ | ---------------------- | --------------------- | ------------- |
| GET    | `/api/reports/sales`   | Get sales reports     | Yes           |
| GET    | `/api/reports/revenue` | Get revenue analytics | Yes           |

## Key Features Explained

### Dashboard

- Real-time business metrics
- Sales overview with charts
- Low stock alerts
- Recent transactions
- Quick action buttons

### POS System

- Fast product search and selection
- Cart management with quantity adjustments
- Multiple payment method support
- Automatic inventory deduction
- Instant invoice generation
- Customer selection for credit tracking

### Inventory Management

- Bulk import/export capabilities
- Category-wise organization
- Stock level monitoring
- Profit margin tracking
- Search and filter options

### Customer Management

- Complete customer profiles
- Purchase history
- Outstanding dues tracking
- Contact management
- Customer analytics

## Security Features

- JWT-based authentication
- Password hashing with bcrypt
- Protected API routes
- CORS configuration
- Input validation and sanitization
- MongoDB injection prevention
- XSS protection

**Made with ❤️ by Praveen KR**
