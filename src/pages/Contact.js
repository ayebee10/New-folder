import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import AnimatedBackground from '@/components/AnimatedBackground';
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
        { icon: Mail, label: 'Email', value: 'info@ganarindustries.in', href: 'mailto:info@ganarindustries.in' },
        { icon: Phone, label: 'Phone', value: '+91 7209105314', href: 'tel:+917209105314' },
        { icon: MapPin, label: 'Location', value: 'Mumbai, Noida, Patna' },
        { icon: Clock, label: 'Hours', value: '9 AM - 6 PM IST' },
    ];
    return (_jsxs("main", { className: "w-full bg-[#050b08] text-white", children: [_jsxs("section", { className: "relative min-h-[calc(100vh-5rem)] overflow-hidden bg-[#050b08]", children: [_jsx(AnimatedBackground, { intensity: "medium" }), _jsx("div", { className: "absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.14),_transparent_34%),linear-gradient(180deg,_rgba(7,17,13,0.52)_0%,_#050b08_100%)]" }), _jsx("div", { className: "relative z-10 mx-auto flex min-h-[calc(100vh-5rem)] max-w-6xl items-center px-4 py-16 sm:px-6 lg:px-8", children: _jsxs(motion.div, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8 }, className: "max-w-4xl", children: [_jsx("p", { className: "mb-5 text-sm font-semibold uppercase tracking-[0.28em] text-sky-200", children: "Contact" }), _jsxs("h1", { className: "mb-6 font-space text-5xl font-bold leading-[0.95] text-white sm:text-6xl lg:text-7xl", children: ["Start the conversation", _jsx("span", { className: "block bg-gradient-to-r from-sky-300 via-cyan-300 to-blue-400 bg-clip-text text-transparent", children: "with the GANAR team." })] }), _jsx("p", { className: "max-w-3xl text-lg leading-8 text-slate-300 sm:text-xl", children: "Reach out for plant development, partnerships, technology discussions, or project planning support." })] }) })] }), _jsx("section", { className: "bg-[#050b08] py-24", children: _jsx("div", { className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8", children: _jsxs("div", { className: "grid gap-16 lg:grid-cols-2", children: [_jsxs(motion.div, { initial: { opacity: 0, x: -40 }, whileInView: { opacity: 1, x: 0 }, transition: { duration: 0.8 }, viewport: { once: true }, children: [_jsx("h2", { className: "mb-8 text-3xl font-bold text-white", children: "Send us a Message" }), _jsxs("form", { onSubmit: handleSubmit, className: "space-y-6", children: [[
                                                { label: 'Full Name', name: 'name', type: 'text', placeholder: 'Your name' },
                                                { label: 'Email', name: 'email', type: 'email', placeholder: 'your@email.com' },
                                                { label: 'Company', name: 'company', type: 'text', placeholder: 'Your company' },
                                            ].map((field) => (_jsxs("div", { children: [_jsx("label", { className: "mb-2 block text-sm font-semibold text-slate-200", children: field.label }), _jsx("input", { type: field.type, name: field.name, value: formData[field.name], onChange: handleChange, className: "w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-slate-500 focus:border-accent-500 focus:outline-none", placeholder: field.placeholder, required: field.name !== 'company' })] }, field.name))), _jsxs("div", { children: [_jsx("label", { className: "mb-2 block text-sm font-semibold text-slate-200", children: "Message" }), _jsx("textarea", { name: "message", value: formData.message, onChange: handleChange, className: "h-32 w-full resize-none rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-slate-500 focus:border-accent-500 focus:outline-none", placeholder: "Tell us about your inquiry...", required: true })] }), _jsx(Button, { type: "submit", variant: "glow", size: "lg", className: "w-full", children: "Send Message" })] })] }), _jsxs(motion.div, { initial: { opacity: 0, x: 40 }, whileInView: { opacity: 1, x: 0 }, transition: { duration: 0.8 }, viewport: { once: true }, className: "space-y-8", children: [_jsxs("div", { children: [_jsx("h2", { className: "mb-8 text-3xl font-bold text-white", children: "Contact Information" }), _jsx("p", { className: "mb-8 leading-8 text-slate-300", children: "Reach out to our team and we'll get back to you quickly. Head office operations are coordinated from Mumbai, with plant activity centered in Lalitpur, Uttar Pradesh." })] }), _jsx("div", { className: "space-y-6", children: contactInfo.map((info, idx) => {
                                            const Icon = info.icon;
                                            const content = (_jsxs(_Fragment, { children: [_jsx("div", { className: "flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg border border-accent-400/20 bg-accent-500/10", children: _jsx(Icon, { className: "h-6 w-6 text-accent-500" }) }), _jsxs("div", { children: [_jsx("h4", { className: "font-semibold text-white", children: info.label }), _jsx("p", { className: "text-slate-300", children: info.value })] })] }));
                                            return info.href ? (_jsx(motion.a, { href: info.href, initial: { opacity: 0, y: 10 }, whileInView: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay: idx * 0.08 }, viewport: { once: true }, className: "flex items-start gap-4 rounded-xl border border-white/10 bg-white/5 p-6 transition-colors hover:border-accent-400/30", children: content }, idx)) : (_jsx(motion.div, { initial: { opacity: 0, y: 10 }, whileInView: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay: idx * 0.08 }, viewport: { once: true }, className: "flex items-start gap-4 rounded-xl border border-white/10 bg-white/5 p-6", children: content }, idx));
                                        }) }), _jsxs("div", { className: "rounded-xl border border-white/10 bg-gradient-to-br from-sky-500/10 to-indigo-400/10 p-8", children: [_jsx("h3", { className: "mb-4 text-xl font-bold text-white", children: "Office and Plant Presence" }), _jsxs("div", { className: "space-y-3 text-slate-300", children: [_jsxs("p", { children: [_jsx("strong", { className: "text-white", children: "Head office:" }), " Mumbai"] }), _jsxs("p", { children: [_jsx("strong", { className: "text-white", children: "Offices:" }), " Mumbai, Noida, Patna"] }), _jsxs("p", { children: [_jsx("strong", { className: "text-white", children: "Plant location:" }), " Lalitpur, Uttar Pradesh"] }), _jsxs("p", { children: [_jsx("strong", { className: "text-white", children: "Coordinates:" }), " 24\uFFFD37'37.2\"N 78\uFFFD43'40.2\"E"] }), _jsx("div", { className: "mt-6 overflow-hidden rounded-2xl border border-white/10 bg-black/20", children: _jsx("iframe", { title: "Ganar Biofuel Lalitpur plant location map", src: "https://www.google.com/maps?q=24.627,78.727833&z=15&output=embed", className: "h-80 w-full", loading: "lazy", referrerPolicy: "no-referrer-when-downgrade" }) })] })] })] })] }) }) })] }));
}
