import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import { Button } from '@/components/ui/Button';
export default function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        company: '',
        message: '',
    });
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };
    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Form submitted:', formData);
        setFormData({ name: '', email: '', company: '', message: '' });
    };
    const contactInfo = [
        {
            icon: Mail,
            label: 'Email',
            value: 'hello@ganarbiofuel.com',
            href: 'mailto:hello@ganarbiofuel.com',
        },
        {
            icon: Phone,
            label: 'Phone',
            value: '+91 98765 43210',
            href: 'tel:+919876543210',
        },
        {
            icon: MapPin,
            label: 'Location',
            value: 'Bangalore, India',
            href: '#',
        },
        {
            icon: Clock,
            label: 'Hours',
            value: '9 AM - 6 PM IST',
            href: '#',
        },
    ];
    return (_jsxs("main", { className: "w-full", children: [_jsx("section", { className: "relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-hero pt-20", children: _jsx("div", { className: "max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10", children: _jsxs(motion.div, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8 }, children: [_jsxs("h1", { className: "text-5xl sm:text-6xl lg:text-7xl font-bold font-space text-dark-900 mb-6", children: ["Get in ", _jsx("span", { className: "text-gradient", children: "Touch" })] }), _jsx("p", { className: "text-xl text-dark-600 max-w-2xl mx-auto mb-10", children: "Have questions? Our team is here to help you find the perfect biofuel solution." })] }) }) }), _jsx("section", { className: "py-24 bg-white", children: _jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: _jsxs("div", { className: "grid lg:grid-cols-2 gap-16", children: [_jsxs(motion.div, { initial: { opacity: 0, x: -40 }, whileInView: { opacity: 1, x: 0 }, transition: { duration: 0.8 }, viewport: { once: true }, children: [_jsx("h2", { className: "text-3xl font-bold text-dark-900 mb-8", children: "Send us a Message" }), _jsxs("form", { onSubmit: handleSubmit, className: "space-y-6", children: [_jsxs("div", { children: [_jsx("label", { className: "block text-sm font-semibold text-dark-900 mb-2", children: "Full Name" }), _jsx("input", { type: "text", name: "name", value: formData.name, onChange: handleChange, className: "w-full px-4 py-3 border border-dark-300 rounded-lg focus:outline-none focus:border-accent-600 transition-colors", placeholder: "Your name", required: true })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-sm font-semibold text-dark-900 mb-2", children: "Email" }), _jsx("input", { type: "email", name: "email", value: formData.email, onChange: handleChange, className: "w-full px-4 py-3 border border-dark-300 rounded-lg focus:outline-none focus:border-accent-600 transition-colors", placeholder: "your@email.com", required: true })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-sm font-semibold text-dark-900 mb-2", children: "Company" }), _jsx("input", { type: "text", name: "company", value: formData.company, onChange: handleChange, className: "w-full px-4 py-3 border border-dark-300 rounded-lg focus:outline-none focus:border-accent-600 transition-colors", placeholder: "Your company" })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-sm font-semibold text-dark-900 mb-2", children: "Message" }), _jsx("textarea", { name: "message", value: formData.message, onChange: handleChange, className: "w-full px-4 py-3 border border-dark-300 rounded-lg focus:outline-none focus:border-accent-600 transition-colors resize-none h-32", placeholder: "Tell us about your inquiry...", required: true })] }), _jsx(Button, { type: "submit", variant: "glow", size: "lg", className: "w-full", children: "Send Message" })] })] }), _jsxs(motion.div, { initial: { opacity: 0, x: 40 }, whileInView: { opacity: 1, x: 0 }, transition: { duration: 0.8 }, viewport: { once: true }, className: "space-y-8", children: [_jsxs("div", { children: [_jsx("h2", { className: "text-3xl font-bold text-dark-900 mb-8", children: "Contact Information" }), _jsx("p", { className: "text-dark-600 leading-relaxed mb-8", children: "Reach out to our team and we'll get back to you within 24 hours. We're here to discuss your sustainability goals and find the perfect biofuel solution for your needs." })] }), _jsx("div", { className: "space-y-6", children: contactInfo.map((info, idx) => {
                                            const Icon = info.icon;
                                            return (_jsxs(motion.a, { href: info.href, initial: { opacity: 0, y: 10 }, whileInView: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay: idx * 0.1 }, viewport: { once: true }, className: "flex items-start gap-4 p-6 bg-dark-50 rounded-lg hover:bg-accent-50 transition-colors group", children: [_jsx("div", { className: "w-12 h-12 bg-accent-100 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-accent-200 transition-colors", children: _jsx(Icon, { className: "w-6 h-6 text-accent-600" }) }), _jsxs("div", { children: [_jsx("h4", { className: "font-semibold text-dark-900", children: info.label }), _jsx("p", { className: "text-dark-600 group-hover:text-accent-600 transition-colors", children: info.value })] })] }, idx));
                                        }) }), _jsx(motion.div, { initial: { opacity: 0 }, whileInView: { opacity: 1 }, transition: { duration: 0.8, delay: 0.4 }, viewport: { once: true }, className: "w-full h-64 bg-dark-200 rounded-lg flex items-center justify-center overflow-hidden group", children: _jsx("div", { className: "w-full h-full bg-gradient-to-br from-accent-600/20 to-accent-400/10 flex items-center justify-center", children: _jsx(MapPin, { className: "w-12 h-12 text-accent-600/30" }) }) })] })] }) }) })] }));
}
