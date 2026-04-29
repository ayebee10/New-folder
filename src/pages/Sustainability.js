import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { motion } from 'framer-motion';
import { Leaf, Droplets, Wind, Recycle, Zap, Globe } from 'lucide-react';
const initiatives = [
    {
        icon: Leaf,
        title: 'Carbon Neutral Operations',
        description: 'All facilities powered by 100% renewable energy sources',
    },
    {
        icon: Droplets,
        title: 'Water Conservation',
        description: 'Advanced recycling reduces water usage by 80%',
    },
    {
        icon: Wind,
        title: 'Renewable Energy',
        description: 'Solar and wind power our entire production chain',
    },
    {
        icon: Recycle,
        title: 'Zero Waste',
        description: 'All byproducts are recycled or repurposed',
    },
    {
        icon: Zap,
        title: 'Clean Emissions',
        description: 'Production releases significantly lower CO2',
    },
    {
        icon: Globe,
        title: 'Global Standards',
        description: 'Compliance with international sustainability benchmarks',
    },
];
export default function Sustainability() {
    return (_jsxs("main", { className: "w-full", children: [_jsx("section", { className: "relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-hero pt-20", children: _jsx("div", { className: "max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10", children: _jsxs(motion.div, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8 }, children: [_jsxs("h1", { className: "text-5xl sm:text-6xl lg:text-7xl font-bold font-space text-dark-900 mb-6", children: ["Our ", _jsx("span", { className: "text-gradient", children: "Sustainability" }), " Commitment"] }), _jsx("p", { className: "text-xl text-dark-600 max-w-2xl mx-auto mb-10", children: "Leading the charge toward a sustainable future through innovative green practices and environmental stewardship." })] }) }) }), _jsx("section", { className: "py-24 bg-white", children: _jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [_jsx(motion.div, { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, transition: { duration: 0.6 }, viewport: { once: true }, className: "text-center mb-16", children: _jsxs("h2", { className: "text-4xl font-bold font-space text-dark-900 mb-4", children: ["Environmental ", _jsx("span", { className: "text-gradient", children: "Initiatives" })] }) }), _jsx("div", { className: "grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16", children: initiatives.map((initiative, idx) => {
                                const Icon = initiative.icon;
                                return (_jsxs(motion.div, { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay: idx * 0.1 }, viewport: { once: true }, className: "bg-gradient-to-br from-accent-50 to-white border border-accent-200 rounded-2xl p-8 hover:shadow-lg transition-all", children: [_jsx(Icon, { className: "w-10 h-10 text-accent-600 mb-4" }), _jsx("h3", { className: "text-xl font-bold text-dark-900 mb-3", children: initiative.title }), _jsx("p", { className: "text-dark-600", children: initiative.description })] }, idx));
                            }) }), _jsxs(motion.div, { initial: { opacity: 0, y: 40 }, whileInView: { opacity: 1, y: 0 }, transition: { duration: 0.8 }, viewport: { once: true }, className: "bg-dark-900 text-white rounded-2xl p-12 text-center", children: [_jsx("h3", { className: "text-3xl font-bold mb-8", children: "Our Environmental Impact" }), _jsx("div", { className: "grid md:grid-cols-4 gap-8", children: [
                                        { number: '500K', label: 'Tons CO2 Avoided' },
                                        { number: '100M', label: 'Liters Produced' },
                                        { number: '80%', label: 'Water Saved' },
                                        { number: '95%', label: 'Waste Recycled' },
                                    ].map((stat, idx) => (_jsxs("div", { children: [_jsx("div", { className: "text-4xl font-bold text-accent-400 mb-2", children: stat.number }), _jsx("p", { className: "text-dark-400", children: stat.label })] }, idx))) })] })] }) })] }));
}
