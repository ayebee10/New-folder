# Ganar Biofuel India - Development Guidelines

## Project Overview

This is a premium, futuristic corporate website for Ganar Biofuel India Pvt Ltd - a clean energy company featuring award-winning design and cutting-edge web technologies.

## Technology Stack

- **Framework**: React 18 + TypeScript
- **Build Tool**: Vite 4
- **Styling**: Tailwind CSS 3
- **Animations**: Framer Motion + GSAP
- **3D Graphics**: Three.js + React Three Fiber
- **Routing**: React Router v6
- **UI Components**: Custom shadcn-style components
- **Icons**: Lucide React

## Development Commands

```bash
# Install dependencies
npm install --legacy-peer-deps

# Start development server (http://localhost:5173)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Code Style Guidelines

### Component Structure
- Use functional components with React Hooks
- Implement TypeScript for type safety
- Use Framer Motion for animations
- Follow the established folder structure

### File Naming
- Components: PascalCase (e.g., `Hero.tsx`)
- Utilities: camelCase (e.g., `cn.ts`)
- Pages: PascalCase (e.g., `Home.tsx`)

### Styling
- Use Tailwind CSS utility classes
- Custom colors defined in `tailwind.config.ts`
- Add custom animations to the config
- Maintain design consistency with color scheme

### Animations
- Use Framer Motion for UI animations
- Use GSAP for complex timeline animations
- Ensure animations don't impact performance
- Target 60fps for smooth interactions

## Design System

### Colors
- **Primary Accent**: `#22c55e` (Green - biofuel energy)
- **Dark**: `#1f2937` to `#111827` (Dark grays)
- **Light**: `#ffffff` to `#f9fafb` (Light backgrounds)

### Typography
- **Headlines**: Space Grotesk (bold)
- **Subheadings**: Sora (semibold)
- **Body**: Inter (regular)

### Components
- **Buttons**: Multiple variants (default, outline, ghost, secondary, glow)
- **Cards**: Multiple variants (default, gradient, glass, dark)
- **Badge**: Multiple variants (default, secondary, accent, outline)

## Folder Structure

```
src/
├── components/      # Reusable components
│   ├── ui/         # Base UI components
│   └── Navbar.tsx  # Navigation
├── pages/          # Page components
├── sections/       # Page sections
├── utils/          # Utility functions
├── hooks/          # Custom hooks
├── index.css       # Global styles
└── App.tsx         # Root component
```

## Adding New Pages

1. Create component in `src/pages/`
2. Add route in `App.tsx`
3. Add navigation item in `Navbar.tsx`
4. Import sections as needed

## Adding New Sections

1. Create section in `src/sections/`
2. Import and use in page components
3. Use Framer Motion for animations
4. Keep sections reusable and modular

## Performance Best Practices

- Lazy load sections with Framer Motion's `whileInView`
- Use `viewport={{ once: true }}` for one-time animations
- Minimize external dependencies
- Optimize images and assets
- Use CSS for simple animations before reaching for JS

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- ES2020+ features supported
- Mobile-first responsive design

## Deployment

```bash
# Build production
npm run build

# Output directory
dist/

# Deploy the `dist` folder
```

## Common Tasks

### Update Navbar Navigation
Edit `src/components/Navbar.tsx` - modify `navItems` array

### Add New Product
Edit `src/pages/Products.tsx` - add to `products` array

### Change Brand Colors
Edit `tailwind.config.ts` - modify `accent` color palette

### Add New Testimonial
Edit `src/sections/Testimonials.tsx` - add to `testimonials` array

### Update Footer Links
Edit `src/components/Footer.tsx` - modify `footerSections` and `socialLinks`

## Troubleshooting

### Dependencies Issues
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps
```

### Build Errors
```bash
# Clear Vite cache
rm -rf .vite
npm run build
```

### Type Errors
```bash
# Type check
tsc --noEmit
```

## Resources

- [React Documentation](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion/)
- [Vite Documentation](https://vitejs.dev)
- [Three.js](https://threejs.org/)

## Notes

- All designs follow the premium, futuristic aesthetic
- Maintain consistency with existing components
- Test animations on multiple devices
- Keep bundle size optimized
- Document complex implementations
