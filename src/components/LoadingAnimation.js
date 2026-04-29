import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { motion } from 'framer-motion';
export default function LoadingAnimation() {
    return (_jsx("div", { className: "min-h-screen flex items-center justify-center bg-gradient-to-br from-white via-dark-50 to-dark-100", children: _jsxs("div", { className: "flex flex-col items-center gap-8", children: [_jsxs(motion.div, { className: "relative w-16 h-16", animate: { rotate: 360 }, transition: { duration: 3, repeat: Infinity, ease: 'linear' }, children: [_jsx("div", { className: "absolute inset-0 bg-gradient-to-r from-accent-600 to-accent-400 rounded-lg blur-lg opacity-70" }), _jsx("div", { className: "relative w-full h-full bg-gradient-to-br from-accent-600 to-accent-700 rounded-lg flex items-center justify-center", children: _jsx("div", { className: "text-white text-2xl font-bold", children: "G" }) })] }), _jsx("div", { className: "flex gap-2", children: [0, 1, 2].map((i) => (_jsx(motion.div, { className: "w-3 h-3 rounded-full bg-accent-600", animate: { y: [0, -10, 0] }, transition: {
                            duration: 0.6,
                            repeat: Infinity,
                            delay: i * 0.1,
                        } }, i))) }), _jsx(motion.p, { className: "text-dark-600 font-medium", initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 1, repeat: Infinity, repeatType: 'reverse' }, children: "Loading Ganar Experience..." })] }) }));
}
