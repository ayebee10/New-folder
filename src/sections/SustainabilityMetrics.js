import { jsxs as _jsxs, jsx as _jsx } from "react/jsx-runtime";
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Leaf, Droplets, ZapOff } from 'lucide-react';
const Counter = ({ end, label, suffix = '' }) => {
    const [count, setCount] = useState(0);
    useEffect(() => {
        let startTime;
        const animate = (timestamp) => {
            if (!startTime)
                startTime = timestamp;
            const progress = (timestamp - startTime) / 2000;
            if (progress < 1) {
                setCount(Math.floor(end * progress));
                requestAnimationFrame(animate);
            }
            else {
                setCount(end);
            }
        };
        requestAnimationFrame(animate);
    }, [end]);
    return (_jsxs("div", { className: "text-center", children: [_jsxs("div", { className: "text-5xl sm:text-6xl font-bold text-accent-600 mb-2", children: [count, suffix] }), _jsx("p", { className: "text-dark-600", children: label })] }));
};
const metrics = [
    { end: 500, label: 'Tons Processed Annually', suffix: '+' },
    { end: 10, label: 'Million Liters Capacity', suffix: '+' },
    { end: 95, label: 'Carbon Reduction %', suffix: '' },
    { end: 150, label: 'Active Clients', suffix: '+' },
];
export default function SustainabilityMetrics() {
    return (_jsxs("section", { className: "relative py-24 overflow-hidden bg-white", children: [_jsx("div", { className: "absolute left-0 bottom-0 w-96 h-96 bg-accent-100 rounded-full filter blur-3xl opacity-30 -translate-x-1/2 translate-y-1/2" }), _jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10", children: [_jsxs(motion.div, { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, transition: { duration: 0.6 }, viewport: { once: true }, className: "text-center mb-20", children: [_jsxs("h2", { className: "text-4xl sm:text-5xl font-bold font-space text-dark-900 mb-4", children: ["Our Impact on", ' ', _jsx("span", { className: "text-gradient", children: "Sustainability" })] }), _jsx("p", { className: "text-lg text-dark-600 max-w-2xl mx-auto", children: "Real numbers from our commitment to a cleaner, greener planet." })] }), _jsx(motion.div, { className: "grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20", initial: { opacity: 0 }, whileInView: { opacity: 1 }, transition: { staggerChildren: 0.15 }, viewport: { once: true }, children: metrics.map((metric, idx) => (_jsx(motion.div, { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, transition: { duration: 0.6 }, viewport: { once: true }, className: "p-8 bg-gradient-to-br from-accent-50 to-white border border-accent-200 rounded-2xl hover:shadow-xl transition-shadow", children: _jsx(Counter, { end: metric.end, label: metric.label, suffix: metric.suffix }) }, idx))) }), _jsxs(motion.div, { initial: { opacity: 0, y: 40 }, whileInView: { opacity: 1, y: 0 }, transition: { duration: 0.8 }, viewport: { once: true }, className: "grid md:grid-cols-2 gap-12 items-center", children: [_jsxs("div", { className: "space-y-8", children: [_jsx("div", { children: _jsx("h3", { className: "text-3xl font-bold text-dark-900 mb-6", children: "Environmental Benefits" }) }), [
                                        {
                                            icon: Leaf,
                                            title: 'Carbon Neutral Production',
                                            description: 'Our facilities operate with zero net carbon emissions',
                                        },
                                        {
                                            icon: Droplets,
                                            title: 'Water Conservation',
                                            description: 'Advanced recycling reduces water usage by 80%',
                                        },
                                        {
                                            icon: ZapOff,
                                            title: 'Renewable Energy',
                                            description: '100% powered by renewable energy sources',
                                        },
                                        {
                                            icon: TrendingUp,
                                            title: 'Continuous Innovation',
                                            description: 'Investment in green technology R&D',
                                        },
                                    ].map((benefit, idx) => {
                                        const Icon = benefit.icon;
                                        return (_jsxs(motion.div, { initial: { opacity: 0, x: -20 }, whileInView: { opacity: 1, x: 0 }, transition: { duration: 0.6, delay: idx * 0.1 }, viewport: { once: true }, className: "flex gap-4", children: [_jsx("div", { className: "w-12 h-12 bg-accent-100 rounded-lg flex items-center justify-center flex-shrink-0", children: _jsx(Icon, { className: "w-6 h-6 text-accent-600" }) }), _jsxs("div", { children: [_jsx("h4", { className: "font-semibold text-dark-900 mb-1", children: benefit.title }), _jsx("p", { className: "text-dark-600 text-sm", children: benefit.description })] })] }, idx));
                                    })] }), _jsx(motion.div, { initial: { opacity: 0, scale: 0.9 }, whileInView: { opacity: 1, scale: 1 }, transition: { duration: 0.8, delay: 0.2 }, viewport: { once: true }, className: "relative", children: _jsx("div", { className: "bg-gradient-to-br from-dark-900 to-dark-800 border border-dark-700 rounded-3xl p-8 h-96 flex items-center justify-center", children: _jsxs("div", { className: "text-center", children: [_jsx("div", { className: "w-32 h-32 bg-gradient-to-br from-accent-600 to-accent-400 rounded-full flex items-center justify-center mx-auto mb-6 shadow-2xl shadow-accent-600/30", children: _jsxs("div", { className: "text-white text-center", children: [_jsx("div", { className: "text-3xl font-bold", children: "95%" }), _jsx("div", { className: "text-xs", children: "Carbon Cut" })] }) }), _jsx("p", { className: "text-white font-semibold text-lg", children: "Ganar Sustainability Score" }), _jsx("p", { className: "text-dark-400 text-sm mt-2", children: "Rated among top 5% green energy companies globally" })] }) }) })] })] })] }));
}
