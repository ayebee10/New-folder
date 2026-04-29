import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
const testimonials = [
    {
        name: 'Rajesh Kumar',
        role: 'CEO, India Energy Corp',
        content: 'Ganar\'s biofuel quality and consistency have revolutionized our operations. Exceptional service!',
        rating: 5,
        img: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rajesh',
    },
    {
        name: 'Priya Sharma',
        role: 'Sustainability Director, GreenTech Ltd',
        content: 'The most innovative biofuel solution we\'ve encountered. Outstanding commitment to sustainability.',
        rating: 5,
        img: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Priya',
    },
    {
        name: 'Arjun Patel',
        role: 'Operations Manager, Fleet Solutions',
        content: 'Reliable, efficient, and environmentally responsible. Ganar is our trusted partner for the long term.',
        rating: 5,
        img: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Arjun',
    },
    {
        name: 'Neha Gupta',
        role: 'Founder, EcoStart Ventures',
        content: 'Working with Ganar has been transformative. Their technology is truly game-changing.',
        rating: 5,
        img: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Neha',
    },
];
export default function Testimonials() {
    return (_jsxs("section", { className: "relative py-24 overflow-hidden bg-white", children: [_jsxs("div", { className: "absolute inset-0 overflow-hidden", children: [_jsx("div", { className: "absolute top-1/2 left-0 w-96 h-96 bg-accent-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 -translate-x-1/2" }), _jsx("div", { className: "absolute top-1/4 right-0 w-96 h-96 bg-accent-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20" })] }), _jsxs("div", { className: "relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [_jsxs(motion.div, { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, transition: { duration: 0.6 }, viewport: { once: true }, className: "text-center mb-20", children: [_jsxs("h2", { className: "text-4xl sm:text-5xl font-bold font-space text-dark-900 mb-4", children: ["Trusted by Industry", _jsx("span", { className: "text-gradient", children: " Leaders" })] }), _jsx("p", { className: "text-lg text-dark-600 max-w-2xl mx-auto", children: "Hear what our clients say about partnering with Ganar Biofuel" })] }), _jsx("div", { className: "grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12", children: testimonials.map((testimonial, idx) => (_jsx(motion.div, { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay: idx * 0.1 }, viewport: { once: true }, className: "group", children: _jsxs("div", { className: "relative bg-white border border-dark-200 rounded-2xl p-8 h-full hover:shadow-xl hover:border-accent-300 transition-all hover:-translate-y-2", children: [_jsx("div", { className: "absolute top-4 right-4 opacity-10 group-hover:opacity-20 transition-opacity", children: _jsx(Quote, { className: "w-12 h-12 text-accent-600" }) }), _jsx("div", { className: "flex gap-1 mb-4", children: [...Array(testimonial.rating)].map((_, i) => (_jsx(Star, { className: "w-4 h-4 fill-accent-600 text-accent-600" }, i))) }), _jsxs("p", { className: "text-dark-700 mb-6 leading-relaxed italic", children: ["\"", testimonial.content, "\""] }), _jsxs("div", { className: "flex items-center gap-4 pt-6 border-t border-dark-100", children: [_jsx("img", { src: testimonial.img, alt: testimonial.name, className: "w-12 h-12 rounded-full bg-dark-100" }), _jsxs("div", { children: [_jsx("h4", { className: "font-semibold text-dark-900 text-sm", children: testimonial.name }), _jsx("p", { className: "text-dark-600 text-xs", children: testimonial.role })] })] })] }) }, idx))) }), _jsx(motion.div, { initial: { opacity: 0, y: 40 }, whileInView: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay: 0.4 }, viewport: { once: true }, className: "grid md:grid-cols-4 gap-8 text-center pt-12 border-t border-dark-200", children: [
                            { number: '500+', label: 'Happy Clients' },
                            { number: '98%', label: 'Satisfaction Rate' },
                            { number: '15+', label: 'Years Experience' },
                            { number: '5', label: 'Star Average' },
                        ].map((stat, idx) => (_jsxs("div", { children: [_jsx("div", { className: "text-4xl font-bold text-accent-600 mb-2", children: stat.number }), _jsx("p", { className: "text-dark-600", children: stat.label })] }, idx))) })] })] }));
}
