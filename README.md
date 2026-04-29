# Ganar Biofuel India - Premium Website

A futuristic, award-winning corporate website for Ganar Biofuel India Pvt Ltd built with cutting-edge web technologies.

## 🚀 Features

- **Ultra-Premium Design**: Futuristic, minimalist aesthetic inspired by Tesla, Apple, Rivian, and SpaceX
- **Interactive 3D Graphics**: Three.js WebGL scenes with React Three Fiber
- **Smooth Animations**: Framer Motion + GSAP for fluid, premium micro-interactions
- **Responsive Design**: Fully responsive across all devices
- **Modern Stack**: React 18, Vite, Tailwind CSS, TypeScript
- **Component Library**: Custom shadcn-style UI components
- **Performance Optimized**: Fast load times and smooth 60fps animations

## 📋 Pages

- **Home**: Hero section with interactive 3D, biofuel showcase, solutions cards, technology section, sustainability metrics, timeline, testimonials, and CTA
- **About**: Company mission, vision, values, and leadership team
- **Products & Solutions**: Comprehensive product catalog with specifications
- **Sustainability**: Environmental initiatives and impact metrics
- **Contact**: Contact form and company information

## 🛠️ Tech Stack

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS + Custom CSS
- **Animations**: Framer Motion + GSAP
- **3D Graphics**: Three.js + React Three Fiber
- **Routing**: React Router v6
- **Icons**: Lucide React
- **UI Components**: Custom shadcn-style components

## 📦 Installation

```bash
# Install dependencies
npm install --legacy-peer-deps

# Start development server
npm run dev

# Build for production
npm build

# Preview production build
npm run preview
```

## 🎨 Design System

- **Color Scheme**: White/Light luxury with vibrant green accents (#22c55e)
- **Typography**: Space Grotesk, Sora, Inter
- **Components**: Bento grids, glassmorphism, gradient accents
- **Interactions**: Magnetic buttons, scroll-triggered reveals, hover states

## 📁 Project Structure

```
src/
├── components/         # Reusable UI components
│   ├── ui/              # Shadcn-style components (Button, Card, Badge)
│   ├── Navbar.tsx       # Sticky navigation with animations
│   ├── Footer.tsx       # Premium footer with links
│   └── LoadingAnimation.tsx # Custom loading screen
├── pages/              # Page components
│   ├── Home.tsx        # Main landing page
│   ├── About.tsx       # About page
│   ├── Products.tsx    # Products showcase
│   ├── Sustainability.tsx # Environmental initiatives
│   └── Contact.tsx     # Contact form
├── sections/           # Reusable page sections
│   ├── Hero.tsx        # Interactive hero with particles
│   ├── BiofuelShowcase.tsx # Product showcase
│   ├── SolutionsCards.tsx # Solutions grid
│   ├── TechnologySection.tsx # Tech features
│   ├── SustainabilityMetrics.tsx # Impact dashboard
│   ├── Timeline.tsx    # Company journey
│   ├── Testimonials.tsx # Client testimonials
│   └── CTASection.tsx  # Call-to-action
├── utils/              # Utility functions
│   └── cn.ts          # Tailwind className merger
├── hooks/              # Custom React hooks
└── App.tsx            # Main app component
```

## 🎯 Key Features

### Hero Section
- Interactive particle network background
- Motion-sensitive gradient elements
- Animated headline and CTA buttons
- Scroll indicator animation

### Sections
- **Biofuel Showcase**: Feature cards with scroll animations
- **Solutions Cards**: Bento grid layout with hover effects
- **Technology**: Dark-themed tech features with glow effects
- **Sustainability**: Animated counters and impact metrics
- **Timeline**: Company journey with animated milestones
- **Testimonials**: Client reviews with star ratings
- **CTA Section**: Premium call-to-action with gradient backgrounds

### Navigation
- Sticky navbar with blur effect on scroll
- Active tab indicator with smooth animation
- Mobile hamburger menu with slide animations
- Responsive mega menus

## 🎬 Animations

- Smooth page transitions with Framer Motion
- Staggered element animations
- Scroll-triggered reveals
- Hover micro-interactions
- Floating and rotating elements
- Gradient morphing effects

## 📱 Responsive Design

- Mobile-first approach
- Breakpoints: sm, md, lg
- Touch-friendly interactive elements
- Optimized for all screen sizes

## 🚀 Performance

- Code splitting with dynamic imports
- Lazy loading for sections
- Optimized images and assets
- Minimal external dependencies
- Fast Vite build times

## 🔧 Development

```bash
# Start dev server (hot reload)
npm run dev

# Type check
tsc --noEmit

# Build production bundle
npm run build
```

## 📄 License

© 2024 Ganar Biofuel India Pvt Ltd. All rights reserved.

---

**Made with ❤️ for a sustainable future**
