import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Droplets, Zap, Sprout, Trash2 } from 'lucide-react';
const features = [
    {
        icon: Trash2,
        title: 'Responsible Waste Management',
        description: 'Converting biomass and waste into valuable clean energy resources.',
        color: 'from-accent-500 to-accent-400',
    },
    {
        icon: Droplets,
        title: 'Reduced Greenhouse Emissions',
        description: 'Significantly lower CO₂ emissions compared to traditional fossil fuels.',
        color: 'from-blue-500 to-blue-400',
    },
    {
        icon: Zap,
        title: 'Pollution Control',
        description: 'Supporting Swachh Bharat initiative for cleaner cities.',
        color: 'from-yellow-500 to-yellow-400',
    },
    {
        icon: Sprout,
        title: 'Rural Empowerment',
        description: 'Providing additional income opportunities for farmers.',
        color: 'from-green-500 to-green-400',
    },
];
export default function BiofuelShowcase() {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start end', 'end start'],
    });
    const opacity = useTransform(scrollYProgress, [0, 0.5], [0, 1]);
    const y = useTransform(scrollYProgress, [0, 0.5], [50, 0]);
    return (_jsx("section", { className: "relative py-24 overflow-hidden bg-white", ref: containerRef, children: _jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [_jsxs(motion.div, { style: { opacity, y }, className: "text-center mb-20", children: [_jsxs("h2", { className: "text-4xl sm:text-5xl font-bold font-space text-dark-900 mb-4", children: ["What is Compressed Bio Gas ", _jsx("span", { className: "text-gradient", children: "(CBG)?" })] }), _jsx("p", { className: "text-lg text-dark-600 max-w-3xl mx-auto mb-6", children: _jsx("strong", { children: "Clean. Green. Renewable." }) }), _jsx("p", { className: "text-base text-dark-600 max-w-3xl mx-auto", children: "Bio-CNG (Compressed Bio Gas) is a purified and upgraded form of biogas with over 97% methane content, making it similar to conventional natural gas. It is produced through anaerobic decomposition of agricultural residues, cattle dung, municipal solid waste, and sewage. Once purified and compressed, Bio-CNG becomes a renewable automotive fuel that reduces carbon emissions and supports a cleaner environment." })] }), _jsx("div", { className: "grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20", children: features.map((feature, idx) => {
                        const Icon = feature.icon;
                        return (_jsxs(motion.div, { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay: idx * 0.1 }, viewport: { once: true }, className: "group relative", children: [_jsx("div", { className: "absolute inset-0 bg-gradient-to-r from-accent-500/10 to-accent-400/10 rounded-2xl transform scale-0 group-hover:scale-100 transition-transform duration-500 origin-center" }), _jsxs("div", { className: "relative bg-white border border-dark-200 rounded-2xl p-8 hover:shadow-2xl hover:border-accent-200 transition-all duration-300", children: [_jsx("div", { className: `w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} mb-6 flex items-center justify-center`, children: _jsx(Icon, { className: "w-7 h-7 text-white" }) }), _jsx("h3", { className: "text-xl font-bold text-dark-900 mb-3", children: feature.title }), _jsx("p", { className: "text-dark-600 leading-relaxed", children: feature.description })] })] }, idx));
                    }) }), _jsxs("div", { className: "relative", children: [_jsx("div", { className: "h-1 bg-gradient-to-r from-accent-600 via-accent-500 to-transparent rounded-full mb-12" }), _jsxs(motion.div, { style: { opacity: useTransform(scrollYProgress, [0.3, 0.8], [0, 1]) }, className: "text-center", children: [_jsx("h3", { className: "text-2xl font-bold text-dark-900 mb-4", children: "Benefits of Compressed Bio Gas" }), _jsx("p", { className: "text-lg text-dark-600 max-w-3xl mx-auto italic font-semibold text-accent-600", children: "\"Turning today's waste into tomorrow's energy.\"" })] })] }), _jsx(motion.div, { initial: { opacity: 0 }, whileInView: { opacity: 1 }, viewport: { once: true }, transition: { duration: 0.8, delay: 0.2 }, className: "mt-16 grid md:grid-cols-3 gap-8", children: [
                        {
                            title: '99.8% Pure',
                            description: 'Industry-leading purity standards',
                        },
                        {
                            title: '50% Emission Cut',
                            description: 'Compared to traditional fuel sources',
                        },
                        {
                            title: '24/7 Support',
                            description: 'Dedicated customer success team',
                        },
                    ].map((item, idx) => (_jsxs("div", { className: "bg-gradient-to-br from-accent-50 to-white border border-accent-200 rounded-xl p-8 text-center hover:shadow-lg transition-shadow", children: [_jsx("h4", { className: "text-2xl font-bold text-accent-700 mb-2", children: item.title }), _jsx("p", { className: "text-dark-600", children: item.description })] }, idx))) })] }) }));
}
