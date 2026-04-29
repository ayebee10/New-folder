import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { motion } from 'framer-motion';
import { Leaf, Mail, Phone, MapPin, Github, Linkedin, Twitter } from 'lucide-react';
import { Link } from 'react-router-dom';
const footerSections = [
    {
        title: 'Product',
        links: [
            { label: 'Features', href: '#' },
            { label: 'Pricing', href: '#' },
            { label: 'Security', href: '#' },
            { label: 'Team', href: '#' },
        ],
    },
    {
        title: 'Company',
        links: [
            { label: 'About', href: '/about' },
            { label: 'Blog', href: '#' },
            { label: 'Careers', href: '#' },
            { label: 'Press', href: '#' },
        ],
    },
    {
        title: 'Resources',
        links: [
            { label: 'Documentation', href: '#' },
            { label: 'Help Center', href: '#' },
            { label: 'API', href: '#' },
            { label: 'Community', href: '#' },
        ],
    },
    {
        title: 'Legal',
        links: [
            { label: 'Privacy', href: '#' },
            { label: 'Terms', href: '#' },
            { label: 'Cookies', href: '#' },
            { label: 'License', href: '#' },
        ],
    },
];
const socialLinks = [
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Github, href: '#', label: 'GitHub' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
];
export default function Footer() {
    return (_jsxs("footer", { className: "bg-dark-900 text-white relative overflow-hidden", children: [_jsx("div", { className: "absolute top-0 left-0 w-96 h-96 bg-accent-600 rounded-full mix-blend-multiply filter blur-3xl opacity-10 -translate-x-1/2 -translate-y-1/2" }), _jsx("div", { className: "absolute bottom-0 right-0 w-96 h-96 bg-accent-400 rounded-full mix-blend-multiply filter blur-3xl opacity-10" }), _jsx("div", { className: "relative", children: _jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16", children: [_jsxs("div", { className: "grid md:grid-cols-5 gap-12 mb-16", children: [_jsxs(motion.div, { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, transition: { duration: 0.6 }, className: "col-span-1", children: [_jsxs(Link, { to: "/", className: "flex items-center gap-2 mb-6", children: [_jsx("div", { className: "w-10 h-10 bg-gradient-to-br from-accent-500 to-accent-600 rounded-lg flex items-center justify-center", children: _jsx(Leaf, { className: "w-6 h-6 text-white" }) }), _jsx("h3", { className: "font-bold text-lg", children: "GANAR" })] }), _jsx("p", { className: "text-dark-400 text-sm mb-6 leading-relaxed", children: "Fueling India's sustainable future with premium clean energy solutions powered by innovative biofuel technology." }), _jsx("div", { className: "flex gap-4", children: socialLinks.map(({ icon: Icon, href, label }) => (_jsx(motion.a, { href: href, whileHover: { scale: 1.2, rotate: 360 }, className: "w-10 h-10 bg-dark-800 rounded-lg flex items-center justify-center hover:bg-accent-600 transition-colors", title: label, children: _jsx(Icon, { className: "w-5 h-5" }) }, label))) })] }), footerSections.map((section, idx) => (_jsxs(motion.div, { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay: idx * 0.1 }, children: [_jsx("h4", { className: "font-semibold text-sm uppercase tracking-wider mb-4 text-accent-400", children: section.title }), _jsx("ul", { className: "space-y-3", children: section.links.map((link) => (_jsx("li", { children: _jsx("a", { href: link.href, className: "text-dark-400 hover:text-accent-400 transition-colors text-sm", children: link.label }) }, link.label))) })] }, section.title)))] }), _jsx("div", { className: "border-t border-dark-700 pt-12 mb-12", children: _jsxs("div", { className: "grid md:grid-cols-3 gap-8 mb-12", children: [_jsxs(motion.div, { initial: { opacity: 0, x: -20 }, whileInView: { opacity: 1, x: 0 }, transition: { duration: 0.6 }, className: "flex gap-4", children: [_jsx("div", { className: "w-12 h-12 bg-dark-800 rounded-lg flex items-center justify-center flex-shrink-0", children: _jsx(Mail, { className: "w-5 h-5 text-accent-500" }) }), _jsxs("div", { children: [_jsx("h5", { className: "font-semibold text-sm mb-1", children: "Email" }), _jsx("a", { href: "mailto:hello@ganarbiofuel.com", className: "text-dark-400 hover:text-accent-400 text-sm", children: "hello@ganarbiofuel.com" })] })] }), _jsxs(motion.div, { initial: { opacity: 0, x: 0 }, whileInView: { opacity: 1, x: 0 }, transition: { duration: 0.6, delay: 0.1 }, className: "flex gap-4", children: [_jsx("div", { className: "w-12 h-12 bg-dark-800 rounded-lg flex items-center justify-center flex-shrink-0", children: _jsx(Phone, { className: "w-5 h-5 text-accent-500" }) }), _jsxs("div", { children: [_jsx("h5", { className: "font-semibold text-sm mb-1", children: "Phone" }), _jsx("a", { href: "tel:+919876543210", className: "text-dark-400 hover:text-accent-400 text-sm", children: "+91 98765 43210" })] })] }), _jsxs(motion.div, { initial: { opacity: 0, x: 20 }, whileInView: { opacity: 1, x: 0 }, transition: { duration: 0.6, delay: 0.2 }, className: "flex gap-4", children: [_jsx("div", { className: "w-12 h-12 bg-dark-800 rounded-lg flex items-center justify-center flex-shrink-0", children: _jsx(MapPin, { className: "w-5 h-5 text-accent-500" }) }), _jsxs("div", { children: [_jsx("h5", { className: "font-semibold text-sm mb-1", children: "Location" }), _jsx("p", { className: "text-dark-400 text-sm", children: "Bangalore, India" })] })] })] }) }), _jsx("div", { className: "border-t border-dark-700 pt-8", children: _jsxs(motion.div, { initial: { opacity: 0 }, whileInView: { opacity: 1 }, transition: { duration: 0.6, delay: 0.3 }, className: "flex flex-col sm:flex-row items-center justify-between gap-4", children: [_jsx("p", { className: "text-dark-400 text-sm", children: "\u00A9 2024 Ganar Biofuel India Pvt Ltd. All rights reserved." }), _jsxs("div", { className: "flex gap-6 text-sm", children: [_jsx("a", { href: "#", className: "text-dark-400 hover:text-accent-400 transition-colors", children: "Privacy Policy" }), _jsx("a", { href: "#", className: "text-dark-400 hover:text-accent-400 transition-colors", children: "Terms of Service" }), _jsx("a", { href: "#", className: "text-dark-400 hover:text-accent-400 transition-colors", children: "Cookie Settings" })] })] }) })] }) })] }));
}
