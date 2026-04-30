import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../utils/cn';
import logoImage from '../assets/logo.jpeg';
const navItems = [
    { label: 'Home', href: '/' },
    { label: 'About Ganar', href: '/about' },
    { label: 'Products & Solutions', href: '/products' },
    { label: 'Sustainability', href: '/sustainability' },
    { label: 'Career', href: '/career' },
    { label: 'Contact', href: '/contact' },
];
export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);
    return (_jsxs(_Fragment, { children: [_jsx(motion.nav, { className: cn('fixed top-0 w-full z-40 transition-all duration-300', scrolled
                    ? 'bg-white/90 backdrop-blur-md shadow-lg border-b border-dark-100'
                    : 'bg-white shadow-sm border-b border-dark-100/80'), initial: { y: -100 }, animate: { y: 0 }, transition: { duration: 0.5 }, children: _jsx("div", { className: "relative w-full px-4 sm:px-6 lg:px-8", children: _jsxs("div", { className: "flex h-20 items-center justify-between gap-6", children: [_jsxs(Link, { to: "/", className: "z-10 flex shrink-0 items-center gap-3 group lg:absolute lg:left-8", children: [_jsx("div", { className: "relative rounded-xl bg-white p-1.5 shadow-sm ring-1 ring-dark-100 transition-transform duration-300 group-hover:scale-[1.02]", children: _jsx("img", { src: logoImage, alt: "Ganar logo", className: "h-11 w-11 rounded-lg object-cover" }) }), _jsx("div", { className: "hidden sm:block text-left", children: _jsx("h1", { className: "font-sora text-xl font-semibold leading-none text-dark-900", children: "Ganar Biofuel" }) })] }), _jsx("div", { className: "hidden lg:flex flex-1 items-center justify-center gap-1", children: navItems.map((item) => {
                                    const isActive = location.pathname === item.href;
                                    return (_jsx(Link, { to: item.href, children: _jsxs(motion.div, { className: "relative px-4 py-2 group", whileHover: { y: -2 }, transition: { duration: 0.2 }, children: [_jsx("span", { className: cn('text-sm font-medium transition-colors', isActive
                                                        ? 'text-accent-500'
                                                        : 'text-dark-700 group-hover:text-accent-600'), children: item.label }), isActive && (_jsx(motion.div, { className: "absolute bottom-0 left-4 right-4 h-1 rounded-full bg-gradient-to-r from-accent-600 to-accent-500", layoutId: "navbar-indicator", transition: { type: 'spring', stiffness: 300, damping: 30 } }))] }) }, item.href));
                                }) }), _jsx("button", { onClick: () => setIsOpen(!isOpen), className: "lg:hidden p-2 rounded-lg transition-colors hover:bg-dark-100", "aria-label": "Toggle menu", children: isOpen ? (_jsx(X, { className: "w-5 h-5" })) : (_jsx(Menu, { className: "w-5 h-5" })) })] }) }) }), _jsx(AnimatePresence, { children: isOpen && (_jsx(motion.div, { className: "fixed top-20 left-0 right-0 z-30 lg:hidden border-b shadow-lg bg-white border-dark-100", initial: { opacity: 0, y: -20 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -20 }, transition: { duration: 0.2 }, children: _jsx("div", { className: "px-4 py-4 space-y-2", children: navItems.map((item) => {
                            const isActive = location.pathname === item.href;
                            return (_jsx(Link, { to: item.href, onClick: () => setIsOpen(false), children: _jsx(motion.div, { className: cn('px-4 py-3 rounded-lg transition-colors', isActive
                                        ? 'bg-accent-100 text-accent-700'
                                        : 'text-dark-700 hover:bg-dark-100'), whileHover: { x: 4 }, children: item.label }) }, item.href));
                        }) }) })) }), _jsx("div", { className: "h-20" })] }));
}
