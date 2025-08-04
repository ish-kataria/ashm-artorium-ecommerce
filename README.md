# 🎨 Ashm ARTorium - Complete Ecommerce Platform

A modern, full-featured ecommerce platform for art sales, class bookings, and studio management built with Next.js 15 and TypeScript.

## ✨ Key Features

### 🛍️ **Complete Ecommerce Platform**
- **Product Catalog**: Browse and purchase original artwork
- **Shopping Cart**: Add, remove, and manage items
- **Secure Checkout**: Integration with Stripe and PayPal
- **Order Management**: Track orders and purchase history
- **Responsive Design**: Optimized for desktop, tablet, and mobile

### 🎓 **Class Booking System**
- **Interactive Calendar**: View and book available class slots
- **Multiple Class Types**:
  - Sip & Paint sessions
  - Birthday parties
  - Private lessons
  - Group workshops
- **Real-time Availability**: Live booking system with instant confirmation

### 👤 **User Authentication & Accounts**
- **Secure Registration/Login**: User account management
- **Role-based Access**: Customer and admin permissions
- **Account Dashboard**: View orders, bookings, and profile information
- **Order History**: Complete purchase and booking tracking

### 🔧 **Admin Dashboard & Business Management**
- **Comprehensive Analytics**: Sales metrics, booking statistics, revenue tracking
- **Inventory Management**: Product catalog administration
- **Booking Management**: Class schedule and customer booking oversight
- **User Management**: Customer account administration
- **Revenue Tracking**: Detailed financial reporting
- **Real-time Updates**: Live data synchronization

### 🎨 **Studio Features**
- **Artist Story**: Learn about the artist and studio philosophy
- **Studio Tour**: Virtual walkthrough of the creative space
- **Gallery Showcase**: Featured artwork and portfolio display
- **Contact System**: Multi-channel communication options

## 🚀 Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS + Shadcn/ui components
- **Forms**: React Hook Form with Zod validation
- **Payments**: Stripe & PayPal integration
- **State Management**: React Context API
- **Icons**: Lucide React
- **Date Handling**: date-fns
- **Build Tool**: Turbopack for fast development

## 📦 Quick Start

### Prerequisites
- Node.js 18+ or Bun
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/ashm-artorium-ecommerce.git
   cd ashm-artorium-ecommerce
   ```

2. **Install dependencies**
   ```bash
   bun install
   # or
   npm install
   ```

3. **Environment setup**
   ```bash
   cp .env.example .env.local
   ```

   Configure your environment variables:
   ```env
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
   STRIPE_SECRET_KEY=your_stripe_secret_key
   NEXT_PUBLIC_PAYPAL_CLIENT_ID=your_paypal_client_id
   ```

4. **Run development server**
   ```bash
   bun dev
   # or
   npm run dev
   ```

5. **Open in browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🏗️ Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── (auth)/            # Authentication routes
│   ├── admin/             # Admin dashboard
│   ├── shop/              # Product catalog
│   ├── classes/           # Class listings
│   ├── bookings/          # Booking management
│   ├── cart/              # Shopping cart
│   ├── checkout/          # Checkout process
│   └── account/           # User dashboard
├── components/            # Reusable UI components
│   ├── ui/               # Shadcn/ui base components
│   ├── AdminDashboard.tsx # Admin panel
│   ├── Navigation.tsx     # Site navigation
│   ├── BookingCalendar.tsx # Class booking
│   └── ...
├── contexts/             # React Context providers
├── lib/                 # Utility functions
└── services/           # API and business logic
```

## 🎯 Core Pages & Features

### Customer-Facing
- **Home** (`/`) - Hero section, featured artwork, call-to-actions
- **Shop** (`/shop`) - Product catalog with filtering and search
- **Classes** (`/classes`) - Available class types and schedules
- **Bookings** (`/bookings`) - Interactive booking calendar
- **About** (`/about`) - Artist story and studio information
- **Contact** (`/contact`) - Multiple contact methods and FAQ
- **Cart & Checkout** (`/cart`, `/checkout`) - Shopping and payment flow

### Account Management
- **Login/Register** (`/login`, `/register`) - User authentication
- **Account Dashboard** (`/account`) - Order history and profile management

### Admin Panel
- **Admin Dashboard** (`/admin`) - Complete business management interface
  - Sales analytics and revenue tracking
  - Product and inventory management
  - Booking and class administration
  - Customer management
  - Real-time business metrics

## 💳 Payment Integration

- **Stripe**: Credit card processing with secure tokenization
- **PayPal**: Alternative payment method for broader accessibility
- **Demo Mode**: Safe testing environment with test payment methods

## 🎨 Design Features

- **Responsive Design**: Mobile-first approach with desktop optimization
- **Accessibility**: WCAG compliant with keyboard navigation support
- **Modern UI**: Clean, artistic design reflecting the studio brand
- **Fast Loading**: Optimized images and code splitting
- **SEO Optimized**: Meta tags and structured data

## 🔧 Admin Capabilities

The admin dashboard provides comprehensive business management:

- **📊 Analytics**: Revenue trends, popular products, booking patterns
- **📦 Inventory**: Add/edit products, manage stock, pricing updates
- **📅 Scheduling**: Class management, availability settings
- **👥 Customers**: User management and order history
- **💰 Financials**: Payment tracking and revenue reporting

## 🚀 Deployment

### Static Export (Recommended)
```bash
bun run build:static
```

### Vercel Deployment
1. Connect your GitHub repository to Vercel
2. Configure build settings:
   - Build Command: `bun run build`
   - Output Directory: `out`
3. Add environment variables
4. Deploy

### Netlify Deployment
1. Connect your GitHub repository to Netlify
2. Configure build settings:
   - Build Command: `bun run build:static`
   - Publish Directory: `out`
3. Add environment variables
4. Deploy

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- UI components by [Shadcn/ui](https://ui.shadcn.com/)
- Icons by [Lucide](https://lucide.dev/)
- Styling with [Tailwind CSS](https://tailwindcss.com/)

---

**🎨 Ready to showcase your art and grow your creative business!**
