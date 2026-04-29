import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
const timelineEvents = [
    {
        year: '2015',
        title: 'Ganar Founded',
        description: 'Vision to revolutionize India\'s energy landscape with sustainable biofuel solutions',
    },
    {
        year: '2017',
        title: 'First Production Facility',
        description: 'Commissioned state-of-the-art manufacturing plant with 2M liters capacity',
    },
    {
        year: '2019',
        title: 'ISO Certification',
        description: 'Achieved ISO 9001 and environmental compliance certifications',
    },
    {
        year: '2021',
        title: 'Expansion Phase',
        description: 'Expanded operations to 5 more states with 10M total capacity',
    },
    {
        year: '2023',
        title: 'Global Recognition',
        description: 'Won Global Green Energy Award for innovation and sustainability',
    },
    {
        year: '2024',
        title: 'Next Generation Tech',
        description: 'Launched AI-powered optimization for 40% efficiency boost',
    },
];
export default function Timeline() {
    return (_jsxs("section", { className: "relative py-24 overflow-hidden bg-gradient-to-b from-dark-50 to-white", children: [_jsx("div", { className: "absolute top-1/2 right-0 w-96 h-96 bg-accent-200 rounded-full filter blur-3xl opacity-20 -translate-y-1/2" }), _jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10", children: [_jsxs(motion.div, { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, transition: { duration: 0.6 }, viewport: { once: true }, className: "text-center mb-20", children: [_jsxs("h2", { className: "text-4xl sm:text-5xl font-bold font-space text-dark-900 mb-4", children: ["Our ", _jsx("span", { className: "text-gradient", children: "Journey" })] }), _jsx("p", { className: "text-lg text-dark-600 max-w-2xl mx-auto", children: "From ambitious startup to India's leading biofuel innovator" })] }), _jsxs("div", { className: "relative", children: [_jsx("div", { className: "absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-accent-600 via-accent-500 to-accent-400 transform -translate-x-1/2 hidden md:block" }), _jsx("div", { className: "space-y-12 md:space-y-16", children: timelineEvents.map((event, idx) => (_jsxs(motion.div, { initial: { opacity: 0, x: idx % 2 === 0 ? -50 : 50 }, whileInView: { opacity: 1, x: 0 }, transition: { duration: 0.6 }, viewport: { once: true }, className: `md:flex items-center ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`, children: [_jsx("div", { className: `md:w-5/12 ${idx % 2 === 0 ? 'md:text-right' : ''}`, children: _jsxs("div", { className: "bg-white border border-dark-200 rounded-2xl p-8 hover:shadow-xl hover:border-accent-300 transition-all", children: [_jsx("span", { className: "inline-block text-accent-600 font-bold text-lg mb-2", children: event.year }), _jsx("h3", { className: "text-2xl font-bold text-dark-900 mb-3", children: event.title }), _jsx("p", { className: "text-dark-600 leading-relaxed", children: event.description })] }) }), _jsx("div", { className: "md:w-2/12 flex justify-center my-8 md:my-0", children: _jsx(motion.div, { whileInView: { scale: [1, 1.2, 1] }, transition: { duration: 0.6 }, viewport: { once: true }, className: "w-6 h-6 bg-accent-600 rounded-full border-4 border-white shadow-lg flex items-center justify-center", children: _jsx("div", { className: "w-3 h-3 bg-accent-400 rounded-full" }) }) }), _jsx("div", { className: "hidden md:block md:w-5/12" })] }, idx))) })] }), _jsxs(motion.div, { initial: { opacity: 0, y: 40 }, whileInView: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay: 0.3 }, viewport: { once: true }, className: "mt-20 text-center", children: [_jsxs("div", { className: "inline-flex items-center gap-3 px-6 py-3 bg-accent-100 border border-accent-200 rounded-full", children: [_jsx(ChevronRight, { className: "w-5 h-5 text-accent-600" }), _jsx("span", { className: "font-semibold text-accent-700", children: "What's Next?" })] }), _jsx("h3", { className: "text-3xl font-bold text-dark-900 mt-6 mb-4", children: "Building the Future of Energy" }), _jsx("p", { className: "text-lg text-dark-600 max-w-2xl mx-auto", children: "By 2030, we aim to be the global leader in sustainable biofuel production with operations in 50+ countries." })] })] })] }));
}
