import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { motion } from 'framer-motion';
import { Layers, Cpu, Gauge, Shield, Zap, BarChart3 } from 'lucide-react';
const techFeatures = [
    {
        icon: Layers,
        title: 'Multi-Layer Filtration',
        description: 'Advanced purification system ensuring 99.8% quality',
    },
    {
        icon: Cpu,
        title: 'AI-Powered Optimization',
        description: 'Machine learning algorithms for process efficiency',
    },
    {
        icon: Gauge,
        title: 'Real-time Monitoring',
        description: 'IoT sensors tracking every production metric',
    },
    {
        icon: Shield,
        title: 'Quality Assurance',
        description: 'ISO certified processes and strict standards',
    },
    {
        icon: Zap,
        title: 'Energy Efficient',
        description: 'Low carbon footprint production methods',
    },
    {
        icon: BarChart3,
        title: 'Analytics Dashboard',
        description: 'Comprehensive insights and reporting tools',
    },
];
export default function TechnologySection() {
    return (_jsxs("section", { className: "relative py-24 overflow-hidden bg-dark-900 text-white", children: [_jsxs("div", { className: "absolute inset-0 overflow-hidden", children: [_jsx("div", { className: "absolute top-1/4 right-0 w-96 h-96 bg-accent-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20" }), _jsx("div", { className: "absolute bottom-0 left-0 w-96 h-96 bg-accent-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10" })] }), _jsxs("div", { className: "relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [_jsxs(motion.div, { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, transition: { duration: 0.6 }, viewport: { once: true }, className: "text-center mb-20", children: [_jsx("h2", { className: "text-4xl sm:text-5xl font-bold font-space mb-4", children: "Next-Gen Technology" }), _jsx("p", { className: "text-lg text-dark-400 max-w-2xl mx-auto", children: "Ganar leverages cutting-edge technology to deliver the world's most advanced biofuel production systems." })] }), _jsx("div", { className: "grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20", children: techFeatures.map((feature, idx) => {
                            const Icon = feature.icon;
                            return (_jsxs(motion.div, { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay: idx * 0.1 }, viewport: { once: true }, className: "group relative", children: [_jsx("div", { className: "absolute inset-0 bg-gradient-to-r from-accent-600/20 to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur" }), _jsxs("div", { className: "relative bg-dark-800 border border-dark-700 rounded-xl p-8 hover:border-accent-500 transition-all duration-300 hover:shadow-xl hover:shadow-accent-600/20", children: [_jsx(Icon, { className: "w-10 h-10 text-accent-500 mb-4 group-hover:scale-110 transition-transform" }), _jsx("h3", { className: "text-xl font-bold mb-2", children: feature.title }), _jsx("p", { className: "text-dark-400 leading-relaxed", children: feature.description })] })] }, idx));
                        }) }), _jsxs(motion.div, { initial: { opacity: 0, scale: 0.9 }, whileInView: { opacity: 1, scale: 1 }, transition: { duration: 0.8, delay: 0.3 }, viewport: { once: true }, className: "bg-gradient-to-r from-accent-600/20 via-accent-500/10 to-transparent border border-accent-600/30 rounded-2xl p-12 text-center hover:border-accent-500/50 transition-colors", children: [_jsx("h3", { className: "text-3xl font-bold mb-4", children: "Industry-Leading Performance" }), _jsxs("div", { className: "grid grid-cols-3 gap-8 mt-12", children: [_jsxs("div", { children: [_jsx("div", { className: "text-4xl font-bold text-accent-400 mb-2", children: "98.5%" }), _jsx("p", { className: "text-dark-400", children: "Production Efficiency" })] }), _jsxs("div", { children: [_jsx("div", { className: "text-4xl font-bold text-accent-400 mb-2", children: "99.8%" }), _jsx("p", { className: "text-dark-400", children: "Fuel Purity" })] }), _jsxs("div", { children: [_jsx("div", { className: "text-4xl font-bold text-accent-400 mb-2", children: "45%" }), _jsx("p", { className: "text-dark-400", children: "Lower Emissions" })] })] })] })] })] }));
}
