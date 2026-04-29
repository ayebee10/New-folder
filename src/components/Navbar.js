import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from './ui/Button';
import { cn } from '../utils/cn';
const navItems = [
    { label: 'Home', href: '/' },
    { label: 'About Ganar', href: '/about' },
    { label: 'Products & Solutions', href: '/products' },
    { label: 'Sustainability', href: '/sustainability' },
    { label: 'Contact', href: '/contact' },
];
export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();
    const isHome = location.pathname === '/';
    const showDarkHomeNav = isHome && !scrolled;
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);
    return (_jsxs(_Fragment, { children: [_jsx(motion.nav, { className: cn('fixed top-0 w-full z-40 transition-all duration-300', showDarkHomeNav
                    ? 'bg-[#07110d]/72 backdrop-blur-xl border-b border-white/10'
                    : scrolled
                        ? 'bg-white/80 backdrop-blur-md shadow-lg border-b border-dark-100'
                        : 'bg-white'), initial: { y: -100 }, animate: { y: 0 }, transition: { duration: 0.5 }, children: _jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: _jsxs("div", { className: "flex items-center justify-between h-20", children: [_jsxs(Link, { to: "/", className: "flex items-center gap-2 group", children: [_jsxs("div", { className: "relative", children: [_jsx("div", { className: "absolute inset-0 bg-gradient-to-r from-accent-500 to-accent-600 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity blur" }), _jsx("div", { className: cn('relative p-2 rounded-lg', showDarkHomeNav ? 'bg-white/10 border border-white/10' : 'bg-white'), children: _jsx("div", { className: "w-6 h-6 bg-gradient-to-br from-accent-600 to-accent-700 rounded-md" }) })] }), _jsxs("div", { className: "hidden sm:block", children: [_jsx("h1", { className: cn('text-sm font-bold tracking-tight', showDarkHomeNav ? 'text-white' : 'text-dark-900'), children: "GANAR" }), _jsx("p", { className: cn('text-xs', showDarkHomeNav ? 'text-slate-300' : 'text-dark-500'), children: "Clean Energy" })] })] }), _jsx("div", { className: "hidden md:flex items-center gap-1", children: navItems.map((item) => {
                                    const isActive = location.pathname === item.href;
                                    return (_jsx(Link, { to: item.href, children: _jsxs(motion.div, { className: "relative px-4 py-2 group", whileHover: { y: -2 }, transition: { duration: 0.2 }, children: [_jsx("span", { className: cn('text-sm font-medium transition-colors', isActive
                                                        ? 'text-accent-500'
                                                        : showDarkHomeNav
                                                            ? 'text-slate-200 group-hover:text-white'
                                                            : 'text-dark-700 group-hover:text-accent-600'), children: item.label }), isActive && (_jsx(motion.div, { className: "absolute bottom-0 left-4 right-4 h-1 bg-gradient-to-r from-accent-600 to-accent-500 rounded-full", layoutId: "navbar-indicator", transition: { type: 'spring', stiffness: 300, damping: 30 } }))] }) }, item.href));
                                }) }), _jsxs("div", { className: "hidden md:flex items-center gap-4", children: [_jsx(Button, { variant: "outline", size: "sm", className: cn(showDarkHomeNav && 'border-white/20 bg-white/5 text-white hover:bg-white/10 hover:text-white'), children: "Sign In" }), _jsx(Button, { variant: "glow", size: "sm", className: cn(showDarkHomeNav && 'bg-emerald-500 hover:bg-emerald-400'), children: "Get Started" })] }), _jsx("button", { onClick: () => setIsOpen(!isOpen), className: cn('md:hidden p-2 rounded-lg transition-colors', showDarkHomeNav ? 'text-white hover:bg-white/10' : 'hover:bg-dark-100'), "aria-label": "Toggle menu", children: isOpen ? (_jsx(X, { className: "w-5 h-5" })) : (_jsx(Menu, { className: "w-5 h-5" })) })] }) }) }), _jsx(AnimatePresence, { children: isOpen && (_jsx(motion.div, { className: cn('fixed top-20 left-0 right-0 z-30 md:hidden border-b shadow-lg', showDarkHomeNav
                        ? 'bg-[#07110d]/95 border-white/10 backdrop-blur-xl'
                        : 'bg-white border-dark-100'), initial: { opacity: 0, y: -20 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -20 }, transition: { duration: 0.2 }, children: _jsxs("div", { className: "px-4 py-4 space-y-2", children: [navItems.map((item) => {
                                const isActive = location.pathname === item.href;
                                return (_jsx(Link, { to: item.href, onClick: () => setIsOpen(false), children: _jsx(motion.div, { className: cn('px-4 py-3 rounded-lg transition-colors', isActive
                                            ? showDarkHomeNav
                                                ? 'bg-emerald-400/12 text-emerald-200'
                                                : 'bg-accent-100 text-accent-700'
                                            : showDarkHomeNav
                                                ? 'text-slate-100 hover:bg-white/10'
                                                : 'text-dark-700 hover:bg-dark-100'), whileHover: { x: 4 }, children: item.label }) }, item.href));
                            }), _jsxs("div", { className: cn('pt-2 space-y-2 border-t', showDarkHomeNav ? 'border-white/10' : 'border-dark-200'), children: [_jsx(Button, { variant: "outline", size: "sm", className: cn('w-full', showDarkHomeNav && 'border-white/20 bg-white/5 text-white hover:bg-white/10 hover:text-white'), children: "Sign In" }), _jsx(Button, { variant: "glow", size: "sm", className: cn('w-full', showDarkHomeNav && 'bg-emerald-500 hover:bg-emerald-400'), children: "Get Started" })] })] }) })) }), _jsx("div", { className: "h-20" })] }));
}
