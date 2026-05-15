# JDS - Web Application Documentation

## Overview

**JDS** is a modern, full-featured nationwide parcel delivery web application built with React, Vite, and Tailwind CSS. It provides a complete delivery management system with real-time tracking, OTP verification, direct chat between customers and riders, and an intuitive user interface.

---

## Table of Contents

1. [Project Information](#project-information)
2. [Technology Stack](#technology-stack)
3. [Project Structure](#project-structure)
4. [Features](#features)
5. [Architecture](#architecture)
6. [Pages & Routes](#pages--routes)
7. [Context Providers](#context-providers)
8. [Components](#components)
9. [Configuration](#configuration)
10. [Getting Started](#getting-started)
11. [Scripts](#scripts)

---

## Project Information

| Property | Value |
|----------|-------|
| **Name** | delivery-nationwide |
| **Display Name** | JDS |
| **Version** | 1.0.0 |
| **Description** | Nationwide Parcel Delivery Service |
| **License** | ISC |

---

## Technology Stack

### Core Framework
- **React** ^19.2.6 - UI library with hooks and context API
- **React DOM** ^19.2.6 - DOM rendering
- **Vite** ^8.0.11 - Build tool and development server

### Routing & Navigation
- **React Router DOM** ^7.15.0 - Client-side routing

### Styling
- **Tailwind CSS** ^3.4.19 - Utility-first CSS framework
- **PostCSS** ^8.5.14 - CSS processing
- **Autoprefixer** ^10.5.0 - CSS vendor prefixing

### Maps & Location
- **Leaflet** ^1.9.4 - Open-source JavaScript library for mobile-friendly interactive maps
- **React Leaflet** ^5.0.0 - React components for Leaflet maps

### Icons
- **Lucide React** ^1.14.0 - Beautiful & consistent icon library

### Real-time Communication
- **Socket.io Client** ^4.8.3 - Real-time bidirectional event-based communication

### Fonts
- **Inter** (Google Fonts) - Modern, highly legible sans-serif typeface

---

## Project Structure

```
delivery-nationwide/
├── index.html              # Entry HTML file
├── package.json            # Dependencies and scripts
├── vite.config.js          # Vite configuration
├── tailwind.config.js      # Tailwind CSS configuration
├── postcss.config.mjs      # PostCSS configuration
├── public/                 # Static assets
├── src/
│   ├── main.jsx            # Application entry point
│   ├── App.jsx             # Root component with routing
│   ├── index.css           # Global styles and Tailwind directives
│   ├── assets/             # Images and static resources
│   ├── components/         # Reusable UI components
│   │   └── Layout.jsx      # Main app layout with sidebar navigation
│   ├── context/            # React Context providers
│   │   ├── AuthContext.jsx # Authentication state management
│   │   ├── OrderContext.jsx # Order management and operations
│   │   └── ChatContext.jsx # Chat/messaging state management
│   ├── pages/              # Route-level page components
│   │   ├── Landing.jsx     # Marketing landing page
│   │   ├── Login.jsx       # User login page
│   │   ├── SignUp.jsx      # User registration page
│   │   ├── Dashboard.jsx   # User dashboard with stats
│   │   ├── TrackOrder.jsx  # Order tracking with map
│   │   ├── CreateOrder.jsx # Create new delivery order
│   │   ├── Chat.jsx        # Messaging interface
│   │   ├── Profile.jsx     # User profile management
│   │   ├── Vendors.jsx     # Vendor/partner directory
│   │   └── VerifyDelivery.jsx # OTP verification page
│   ├── hooks/              # Custom React hooks
│   └── utils/              # Utility functions
└── node_modules/           # Dependencies
```

---

## Features

### 1. Secure OTP Verification
- 6-digit OTP system for secure package handover
- Customer and rider both have matching codes
- Prevents fraudulent deliveries

### 2. Live Location Tracking
- Real-time GPS tracking using Leaflet maps
- Visual tracking history with status updates
- Interactive map interface

### 3. Direct Communication
- Built-in chat system between customers and riders
- Real-time messaging via Socket.io
- Message history and unread indicators

### 4. Order Management
- Create new delivery orders with multi-step form
- View order history and status
- Track orders in real-time

### 5. User Roles
- **Customer** - Place orders, track deliveries, chat with riders
- **Rider** - Accept deliveries, update status, communicate with customers
- **Vendor** - Manage bulk deliveries, API integration ready

### 6. Dashboard Analytics
- Order statistics (Total, In Transit, Delivered)
- Activity trends
- Quick action buttons

### 7. Responsive Design
- Mobile-first approach
- Collapsible sidebar for desktop
- Mobile navigation with hamburger menu
- Touch-friendly FAB for mobile actions

---

## Architecture

### State Management
The application uses React Context API for global state management:

1. **AuthContext** - Manages user authentication, login/signup/logout
2. **OrderContext** - Handles order CRUD operations and tracking
3. **ChatContext** - Manages conversations and messaging

### Routing Structure
```
/                    → Landing (Marketing page)
/login               → Login
/signup              → SignUp
/app                 → Layout (Protected routes wrapper)
  /app/dashboard     → Dashboard
  /app/track         → TrackOrder
  /app/vendors       → Vendors
  /app/chat          → Chat
  /app/profile       → Profile
  /app/create-order  → CreateOrder
  /app/verify/:id    → VerifyDelivery
```

### Data Flow
1. User authentication stored in localStorage
2. Mock data for orders and chats (ready for API integration)
3. Context providers wrap the entire app for global access
4. Real-time updates simulated (ready for WebSocket integration)

---

## Pages & Routes

### Public Routes

| Route | Component | Description |
|-------|-----------|-------------|
| `/` | `Landing` | Marketing page with features, testimonials, stats |
| `/login` | `Login` | User authentication |
| `/signup` | `SignUp` | User registration with role selection |

### Protected Routes (under `/app`)

| Route | Component | Description |
|-------|-----------|-------------|
| `/app/dashboard` | `Dashboard` | Overview with stats and recent orders |
| `/app/track` | `TrackOrder` | Order tracking with map visualization |
| `/app/vendors` | `Vendors` | Vendor directory and partners |
| `/app/chat` | `Chat` | Messaging interface with riders |
| `/app/profile` | `Profile` | User profile management |
| `/app/create-order` | `CreateOrder` | 4-step order creation wizard |
| `/app/verify/:orderId` | `VerifyDelivery` | OTP verification page |

---

## Context Providers

### AuthContext (`/src/context/AuthContext.jsx`)
Manages user authentication state.

**State:**
- `user` - Current user object
- `loading` - Auth initialization state

**Methods:**
- `login(email, password, userType)` - Authenticate user
- `signup(name, email, password, phone, userType)` - Register new user
- `logout()` - Clear session
- `updateProfile(updates)` - Modify user data

**User Types:**
- `customer` - Regular users placing orders
- `rider` - Delivery agents
- `vendor` - Business partners

### OrderContext (`/src/context/OrderContext.jsx`)
Manages delivery orders and tracking.

**State:**
- `orders` - Array of all orders
- `activeOrder` - Currently selected order

**Methods:**
- `createOrder(orderData)` - Create new delivery order
- `updateOrderStatus(orderId, status, location)` - Update order progress
- `verifyOTP(orderId, otp)` - Verify delivery with OTP
- `getOrderById(orderId)` - Retrieve specific order

**Order Statuses:**
- `pending` - Order placed, awaiting pickup
- `picked_up` - Rider collected package
- `in_transit` - Package en route
- `delivered` - Successfully delivered
- `cancelled` - Order cancelled

### ChatContext (`/src/context/ChatContext.jsx`)
Manages conversations between users and riders.

**State:**
- `chats` - Array of all conversations
- `activeChat` - Currently open chat

**Methods:**
- `sendMessage(chatId, text, sender)` - Send new message
- `markAsRead(chatId)` - Mark messages as read
- `getChatByOrder(orderId)` - Get chat for specific order
- `createChat(orderId, participant)` - Start new conversation

---

## Components

### Layout (`/src/components/Layout.jsx`)
Main application layout with navigation.

**Features:**
- Fixed sidebar navigation (desktop)
- Collapsible mobile header
- Active route highlighting
- Logout functionality
- Welcome message with user name
- Floating Action Button (mobile)

**Navigation Items:**
- Dashboard (Home icon)
- Track (Map icon)
- Vendors (Store icon)
- Chat (MessageCircle icon)
- Profile (User icon)

---

## Configuration

### Tailwind Config (`tailwind.config.js`)

**Custom Colors:**
```javascript
primary: { 50-900 } // Red color palette
brand: {
  red: '#DC2626',
  dark: '#1F2937',
  light: '#F9FAFB'
}
```

**Custom Fonts:**
- Inter (primary sans-serif)

**Custom Animations:**
- `pulse-slow` - 3s pulse animation
- `bounce-slow` - 2s bounce animation

### Vite Config (`vite.config.js`)
- React plugin enabled
- Optimized build settings

---

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation
```bash
# Clone the repository
git clone <repository-url>

# Navigate to project
cd delivery-nationwide

# Install dependencies
npm install

# Start development server
npm run dev
```

### Development
The app will be available at `http://localhost:5173`

---

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm test` | Run tests (placeholder) |

---

## Key Features Implementation

### 1. Landing Page
- Hero section with CTA buttons
- Feature grid with 6 key features
- Statistics section (50K+ deliveries, 36 states, 4.8 rating, 99% success)
- Testimonials from satisfied customers
- Responsive footer with contact info

### 2. Dashboard
- 4 stat cards with trend indicators
- Quick action buttons
- Recent orders list with status badges
- Responsive grid layout

### 3. Create Order (4-Step Wizard)
- Step 1: Pickup & Delivery locations
- Step 2: Package details (weight, category)
- Step 3: Recipient information
- Step 4: Confirmation with price

### 4. Order Tracking
- Interactive Leaflet map
- Real-time location updates
- Tracking history timeline
- Status indicators with icons

### 5. Chat System
- Conversation list with unread counts
- Message bubbles (user/rider styling)
- Timestamp display
- Read receipts

### 6. OTP Verification
- 6-digit input fields
- Visual feedback
- Success/error states
- Automatic validation

---

## Design System

### Colors
- **Primary:** Red (#DC2626) - Brand color, CTAs
- **Secondary:** Gray palette - Text, borders, backgrounds
- **Success:** Green - Delivered status, positive actions
- **Warning:** Yellow - Pending status
- **Info:** Blue - In-transit status

### Typography
- **Font Family:** Inter
- **Weights:** 300, 400, 500, 600, 700, 800

### Spacing
- Consistent use of Tailwind spacing scale
- Responsive padding (p-4 mobile, p-8 desktop)
- Max-width containers (max-w-7xl)

### Components Style
- Rounded corners (rounded-xl, rounded-2xl)
- Shadow effects (shadow-sm, shadow-lg)
- Gradient backgrounds for CTAs
- Hover states with transitions

---

## Future Enhancements

1. **Backend Integration**
   - REST API connection
   - Database persistence
   - Authentication with JWT

2. **Real-time Features**
   - Live WebSocket integration
   - Push notifications
   - Live location streaming

3. **Mobile App**
   - React Native version
   - Native map integration
   - Push notifications

4. **Payment Integration**
   - Paystack/Flutterwave
   - Wallet system
   - COD (Cash on Delivery)

5. **Advanced Features**
   - Route optimization
   - AI-powered ETA prediction
   - Multi-stop deliveries
   - Bulk order import

---

## Mock Data

The application uses mock data for demonstration:

### Sample Orders
- ORD-001: Delivered (Electronics Package)
- ORD-002: In Transit (Fashion Items)
- ORD-003: Pending (Documents)

### Sample Chats
- Chat with Chidi Okafor (ORD-002 rider)
- Chat with Ahmed Musa (ORD-001 rider)

---

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

---

## License

ISC License

---

## Contact

For support or inquiries, contact the development team.

---

*Generated: May 2026*
