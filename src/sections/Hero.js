import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Factory, Leaf, ShieldCheck, Sparkles, TrendingUp, Zap, } from 'lucide-react';
import { Button } from '@/components/ui/Button';
const floatingElements = [
    { x: '8%', y: '12%', size: 260 },
    { x: '74%', y: '18%', size: 220 },
    { x: '72%', y: '72%', size: 260 },
];
const highlights = [
    { value: '12.5 TPD', label: 'Bio-CBG capacity' },
    { value: '97%+', label: 'Methane purity target' },
    { value: 'UPNEDA + GAIL', label: 'Strategic backing' },
];
const processSteps = [
    'Feedstock aggregation',
    'Anaerobic digestion',
    'Gas purification',
    'Compression and dispatch',
];
export default function Hero() {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const canvasRef = useRef(null);
    useEffect(() => {
        const handleMouseMove = (e) => {
            setMousePosition({ x: e.clientX, y: e.clientY });
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas)
            return;
        const ctx = canvas.getContext('2d');
        if (!ctx)
            return;
        const setCanvasSize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        setCanvasSize();
        const particles = [];
        for (let i = 0; i < 56; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                vx: (Math.random() - 0.5) * 0.9,
                vy: (Math.random() - 0.5) * 0.9,
                radius: Math.random() * 1.8 + 0.4,
                opacity: Math.random() * 0.4 + 0.15,
            });
        }
        let animationFrame = 0;
        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach((p, i) => {
                p.x += p.vx;
                p.y += p.vy;
                if (p.x < -10)
                    p.x = canvas.width + 10;
                if (p.x > canvas.width + 10)
                    p.x = -10;
                if (p.y < -10)
                    p.y = canvas.height + 10;
                if (p.y > canvas.height + 10)
                    p.y = -10;
                ctx.fillStyle = `rgba(74, 222, 128, ${p.opacity})`;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                ctx.fill();
                particles.forEach((p2, j) => {
                    if (i >= j)
                        return;
                    const dx = p.x - p2.x;
                    const dy = p.y - p2.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < 140) {
                        ctx.strokeStyle = `rgba(52, 211, 153, ${0.13 * (1 - dist / 140)})`;
                        ctx.lineWidth = 0.6;
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(p2.x, p2.y);
                        ctx.stroke();
                    }
                });
            });
            animationFrame = requestAnimationFrame(animate);
        };
        animate();
        window.addEventListener('resize', setCanvasSize);
        return () => {
            cancelAnimationFrame(animationFrame);
            window.removeEventListener('resize', setCanvasSize);
        };
    }, []);
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.14,
                delayChildren: 0.12,
            },
        },
    };
    const itemVariants = {
        hidden: { opacity: 0, y: 22 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.7, ease: 'easeOut' },
        },
    };
    return (_jsxs("section", { className: "relative min-h-[calc(100vh-5rem)] overflow-hidden bg-[#07110d] text-white", children: [_jsx("canvas", { ref: canvasRef, className: "absolute inset-0 pointer-events-none opacity-70" }), _jsx("div", { className: "absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(34,197,94,0.22),_transparent_34%),radial-gradient(circle_at_78%_18%,_rgba(22,163,74,0.18),_transparent_28%),linear-gradient(180deg,_#0a1511_0%,_#07110d_42%,_#050b08_100%)]" }), _jsx("div", { className: "absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-white/6 to-transparent" }), floatingElements.map((elem, idx) => (_jsx(motion.div, { className: "absolute rounded-full blur-3xl opacity-25 pointer-events-none", style: {
                    width: elem.size,
                    height: elem.size,
                    left: elem.x,
                    top: elem.y,
                    background: idx === 0
                        ? 'radial-gradient(circle, rgba(34,197,94,0.6), transparent 70%)'
                        : idx === 1
                            ? 'radial-gradient(circle, rgba(16,185,129,0.42), transparent 70%)'
                            : 'radial-gradient(circle, rgba(110,231,183,0.34), transparent 70%)',
                }, animate: {
                    x: (mousePosition.x - window.innerWidth / 2) * (0.02 * (idx + 1)),
                    y: (mousePosition.y - window.innerHeight / 2) * (0.02 * (idx + 1)),
                }, transition: { type: 'spring', stiffness: 26, damping: 18 } }, idx))), _jsxs("div", { className: "relative z-10 mx-auto grid min-h-[calc(100vh-5rem)] max-w-7xl items-center gap-14 px-4 py-12 sm:px-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(360px,0.9fr)] lg:gap-10 lg:px-8 lg:py-16", children: [_jsxs(motion.div, { variants: containerVariants, initial: "hidden", animate: "visible", className: "max-w-3xl", children: [_jsx(motion.div, { variants: itemVariants, className: "mb-6", children: _jsxs("div", { className: "inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-sm font-semibold text-emerald-200 backdrop-blur-sm", children: [_jsx(Sparkles, { className: "h-4 w-4 text-emerald-300" }), "Powering the future of clean fuel infrastructure"] }) }), _jsxs(motion.div, { variants: itemVariants, className: "mb-7 space-y-4", children: [_jsx("p", { className: "text-sm font-semibold uppercase tracking-[0.24em] text-emerald-300/80", children: "Ganar Biofuel India" }), _jsxs("h1", { className: "font-space text-5xl font-bold leading-[0.95] text-white sm:text-6xl lg:text-7xl", children: ["Waste-to-energy,", _jsx("span", { className: "block bg-gradient-to-r from-emerald-300 via-green-400 to-emerald-500 bg-clip-text text-transparent", children: "designed like infrastructure." })] }), _jsx("p", { className: "max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl", children: "GANAR is building industrial-scale Bio-CBG capacity that turns agricultural and organic residue into cleaner transport fuel, lower emissions, and stronger regional energy systems." })] }), _jsxs(motion.div, { variants: itemVariants, className: "mb-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap", children: [_jsxs(Button, { variant: "glow", size: "lg", className: "group min-w-[220px] bg-emerald-500 text-white hover:bg-emerald-400", children: ["Explore Our Technology", _jsx(ArrowRight, { className: "ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" })] }), _jsx(Button, { variant: "outline", size: "lg", className: "min-w-[220px] border-white/20 bg-white/5 text-white hover:bg-white/10 hover:text-white", children: "Learn About CBG" })] }), _jsx(motion.div, { variants: itemVariants, className: "mb-10 grid gap-4 sm:grid-cols-3", children: highlights.map((item) => (_jsxs("div", { className: "rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm", children: [_jsx("p", { className: "mb-2 text-2xl font-bold text-white", children: item.value }), _jsx("p", { className: "text-sm leading-6 text-slate-300", children: item.label })] }, item.label))) }), _jsxs(motion.div, { variants: itemVariants, className: "grid gap-4 border-t border-white/10 pt-6 sm:grid-cols-3", children: [_jsxs("div", { className: "flex items-start gap-3", children: [_jsx("div", { className: "mt-0.5 rounded-xl border border-emerald-400/20 bg-emerald-400/10 p-2 text-emerald-300", children: _jsx(Factory, { className: "h-5 w-5" }) }), _jsxs("div", { children: [_jsx("p", { className: "font-semibold text-white", children: "Industrial rollout" }), _jsx("p", { className: "text-sm leading-6 text-slate-400", children: "Plant-led delivery with commercial readiness built in." })] })] }), _jsxs("div", { className: "flex items-start gap-3", children: [_jsx("div", { className: "mt-0.5 rounded-xl border border-emerald-400/20 bg-emerald-400/10 p-2 text-emerald-300", children: _jsx(ShieldCheck, { className: "h-5 w-5" }) }), _jsxs("div", { children: [_jsx("p", { className: "font-semibold text-white", children: "Policy aligned" }), _jsx("p", { className: "text-sm leading-6 text-slate-400", children: "Structured around national clean-energy and gas-distribution goals." })] })] }), _jsxs("div", { className: "flex items-start gap-3", children: [_jsx("div", { className: "mt-0.5 rounded-xl border border-emerald-400/20 bg-emerald-400/10 p-2 text-emerald-300", children: _jsx(Leaf, { className: "h-5 w-5" }) }), _jsxs("div", { children: [_jsx("p", { className: "font-semibold text-white", children: "Circular impact" }), _jsx("p", { className: "text-sm leading-6 text-slate-400", children: "Turns low-value residue into usable energy and cleaner air." })] })] })] })] }), _jsxs(motion.div, { initial: { opacity: 0, x: 36 }, animate: { opacity: 1, x: 0 }, transition: { duration: 0.8, delay: 0.2 }, className: "relative mx-auto w-full max-w-xl", children: [_jsx("div", { className: "absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-emerald-500/20 via-transparent to-cyan-400/10 blur-2xl" }), _jsxs("div", { className: "relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/6 shadow-[0_30px_80px_rgba(0,0,0,0.45)] backdrop-blur-xl", children: [_jsxs("div", { className: "border-b border-white/10 px-6 py-5", children: [_jsxs("div", { className: "mb-3 flex items-center justify-between gap-4", children: [_jsxs("div", { children: [_jsx("p", { className: "text-sm font-semibold uppercase tracking-[0.22em] text-emerald-300/75", children: "Plant Snapshot" }), _jsx("h2", { className: "mt-2 text-2xl font-bold text-white", children: "Lalitpur Bio-CBG Facility" })] }), _jsx("div", { className: "rounded-full border border-emerald-400/25 bg-emerald-400/12 px-3 py-1 text-sm font-semibold text-emerald-200", children: "Active development" })] }), _jsx("p", { className: "max-w-md text-sm leading-6 text-slate-300", children: "A cleaner front door for the brand, with enough density to feel credible before the visitor even scrolls." })] }), _jsxs("div", { className: "grid gap-6 px-6 py-6 sm:grid-cols-[1.2fr_0.8fr]", children: [_jsxs("div", { className: "rounded-2xl border border-white/10 bg-[#0b1712] p-5", children: [_jsxs("div", { className: "mb-5 flex items-center justify-between", children: [_jsxs("div", { children: [_jsx("p", { className: "text-sm text-slate-400", children: "Projected output" }), _jsx("p", { className: "mt-1 text-3xl font-bold text-white", children: "4.5M+ kg" })] }), _jsx("div", { className: "rounded-2xl bg-emerald-400/10 p-3 text-emerald-300", children: _jsx(TrendingUp, { className: "h-6 w-6" }) })] }), _jsxs("div", { className: "space-y-3", children: [_jsxs("div", { className: "flex items-center justify-between text-sm text-slate-300", children: [_jsx("span", { children: "Feedstock intake" }), _jsx("span", { children: "Multi-source organic waste" })] }), _jsx("div", { className: "h-2 rounded-full bg-white/8", children: _jsx("div", { className: "h-2 w-[78%] rounded-full bg-gradient-to-r from-emerald-400 to-green-500" }) }), _jsxs("div", { className: "flex items-center justify-between text-sm text-slate-400", children: [_jsx("span", { children: "Commissioning readiness" }), _jsx("span", { children: "78%" })] })] })] }), _jsxs("div", { className: "rounded-2xl border border-white/10 bg-white/5 p-5", children: [_jsxs("div", { className: "mb-4 flex items-center gap-3", children: [_jsx("div", { className: "rounded-xl border border-emerald-400/20 bg-emerald-400/10 p-2 text-emerald-300", children: _jsx(Zap, { className: "h-5 w-5" }) }), _jsxs("div", { children: [_jsx("p", { className: "font-semibold text-white", children: "Process flow" }), _jsx("p", { className: "text-sm text-slate-400", children: "From residue to usable fuel" })] })] }), _jsx("div", { className: "space-y-3", children: processSteps.map((step, index) => (_jsxs("div", { className: "flex items-center gap-3 rounded-xl border border-white/8 bg-black/10 px-3 py-3", children: [_jsxs("span", { className: "flex h-7 w-7 items-center justify-center rounded-full bg-emerald-400/12 text-sm font-semibold text-emerald-300", children: ["0", index + 1] }), _jsx("span", { className: "text-sm text-slate-200", children: step })] }, step))) })] })] }), _jsxs("div", { className: "grid gap-px border-t border-white/10 bg-white/10 sm:grid-cols-3", children: [_jsxs("div", { className: "bg-[#09120f] px-6 py-5", children: [_jsx("p", { className: "text-xs uppercase tracking-[0.2em] text-slate-500", children: "MoU" }), _jsx("p", { className: "mt-2 font-semibold text-white", children: "Government of Uttar Pradesh" })] }), _jsxs("div", { className: "bg-[#09120f] px-6 py-5", children: [_jsx("p", { className: "text-xs uppercase tracking-[0.2em] text-slate-500", children: "LoI" }), _jsx("p", { className: "mt-2 font-semibold text-white", children: "GAIL India Limited" })] }), _jsxs("div", { className: "bg-[#09120f] px-6 py-5", children: [_jsx("p", { className: "text-xs uppercase tracking-[0.2em] text-slate-500", children: "Focus" }), _jsx("p", { className: "mt-2 font-semibold text-white", children: "Clean mobility fuel" })] })] })] })] })] })] }));
}
