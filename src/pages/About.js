import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { motion } from 'framer-motion';
import { Award, Briefcase, CheckCircle, Leaf, Lightbulb, Shield, Users, } from 'lucide-react';
import { Link } from 'react-router-dom';
import AnimatedBackground from '@/components/AnimatedBackground';
import { buttonVariants } from '@/components/ui/Button';
export default function About() {
    const expertise = [
        {
            icon: Briefcase,
            title: 'Turnkey Solutions',
            desc: 'Design, supply, erection and commissioning of Bio-CNG and biodiesel plants.',
        },
        {
            icon: Lightbulb,
            title: 'Engineering Excellence',
            desc: 'Deep techno-commercial experience across mechanical, structural, and electrical systems.',
        },
        {
            icon: Shield,
            title: 'Process Innovation',
            desc: 'Advanced biogas purification and methane recovery technologies for reliable output.',
        },
    ];
    const certifications = [
        'ISO 9001:2015',
        'EN 14214',
        'ISO 29001:2020',
        'ISO 15607:2016',
        'MSME ZED Certified',
        'Authorised Vendor - United Nations (UNGM #934900)',
    ];
    const team = [
        {
            name: 'Sujit Kumar',
            role: 'Director (Techno-Commercial Operations)',
            bio: 'Leads technical excellence and operational efficiency.',
        },
        {
            name: 'Saloni Priya',
            role: 'Director (Corporate and Sustainability Affairs)',
            bio: 'Drives corporate strategy and sustainability initiatives.',
        },
        {
            name: 'A K Sinha',
            role: 'Director (Administration, Finance and International Projects)',
            bio: 'Strategic administrator with decades of distinguished service.',
        },
    ];
    const journey = [
        { year: '2021', event: 'Incorporation of GANAR Biofuel India Pvt. Ltd., Patna' },
        { year: '2022', event: 'MoU signed with UPNEDA' },
        { year: '2023', event: 'LoI received from GAIL India Ltd.' },
        { year: '2024', event: 'Construction and commissioning of the 12.5 TPD Bio-CBG plant at Lalitpur' },
        { year: '2025', event: 'Expansion into renewable R&D and technology partnerships' },
    ];
    const values = [
        { icon: Leaf, title: 'Sustainability', desc: 'Commitment to eco-friendly operations.' },
        { icon: Shield, title: 'Integrity', desc: 'Transparent and ethical governance.' },
        { icon: Lightbulb, title: 'Innovation', desc: 'Continuous improvement and R&D.' },
        { icon: Award, title: 'National Pride', desc: 'Supporting Make in India and Atmanirbhar Bharat.' },
    ];
    return (_jsxs("main", { className: "w-full bg-[#050b08] text-white", children: [_jsxs("section", { className: "relative min-h-[calc(100vh-5rem)] overflow-hidden bg-[#050b08]", children: [_jsx(AnimatedBackground, { intensity: "medium" }), _jsx("div", { className: "absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.14),_transparent_34%),radial-gradient(circle_at_80%_20%,_rgba(14,165,233,0.09),_transparent_24%),linear-gradient(180deg,_rgba(7,17,13,0.52)_0%,_#050b08_100%)]" }), _jsx("div", { className: "relative z-10 mx-auto flex min-h-[calc(100vh-5rem)] max-w-6xl items-center px-4 py-16 sm:px-6 lg:px-8", children: _jsxs(motion.div, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8 }, className: "max-w-4xl", children: [_jsx("p", { className: "mb-5 text-sm font-semibold uppercase tracking-[0.28em] text-sky-200", children: "About Ganar" }), _jsxs("h1", { className: "mb-6 font-space text-5xl font-bold leading-[0.95] text-white sm:text-6xl lg:text-7xl", children: ["Building clean fuel capacity", _jsx("span", { className: "block bg-gradient-to-r from-sky-300 via-cyan-300 to-blue-400 bg-clip-text text-transparent", children: "with industrial discipline." })] }), _jsx("p", { className: "mb-4 text-2xl font-semibold text-accent-400", children: "Innovation, integrity, and impact at the center of delivery." }), _jsx("p", { className: "mb-8 max-w-3xl text-lg leading-8 text-slate-300 sm:text-xl", children: "GANAR Biofuel is a green energy company focused on turning agricultural and organic waste into high-value fuel infrastructure for a cleaner and more self-reliant India." }), _jsxs("div", { className: "flex flex-wrap gap-4", children: [_jsx("a", { href: "#journey", className: buttonVariants({ variant: 'glow', size: 'lg' }), children: "Explore Our Journey" }), _jsx("a", { href: "#leadership", className: buttonVariants({
                                                variant: 'outline',
                                                size: 'lg',
                                                className: 'border-white/20 bg-white/5 text-white hover:bg-white/10 hover:text-white',
                                            }), children: "Meet Our Team" })] })] }) })] }), _jsx("section", { id: "leadership", className: "bg-[#050b08] py-24", children: _jsxs("div", { className: "mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8", children: [_jsx(motion.div, { initial: { opacity: 0, x: -20 }, whileInView: { opacity: 1, x: 0 }, transition: { duration: 0.6 }, viewport: { once: true }, className: "flex h-96 items-center justify-center rounded-[2rem] border border-white/10 bg-gradient-to-br from-sky-500/12 to-indigo-400/8", children: _jsx(Leaf, { className: "h-40 w-40 text-sky-300/50" }) }), _jsxs(motion.div, { initial: { opacity: 0, x: 20 }, whileInView: { opacity: 1, x: 0 }, transition: { duration: 0.6 }, viewport: { once: true }, children: [_jsx("h2", { className: "mb-6 font-space text-4xl font-bold text-white sm:text-5xl", children: "Who We Are" }), _jsx("p", { className: "mb-6 text-lg leading-8 text-slate-300", children: "Founded in 2021, GANAR Biofuel India Pvt. Ltd. is a forward-looking clean energy enterprise transforming agricultural and organic waste into renewable fuel." }), _jsx("p", { className: "mb-6 text-lg leading-8 text-slate-300", children: "With its registered office in Patna, central office at Noida, and corporate base in Mumbai, GANAR is building as an emerging leader in compressed bio-gas production." }), _jsx("p", { className: "mb-6 text-lg leading-8 text-slate-300", children: "We operate under an MoU with UPNEDA and a Letter of Intent from GAIL India Ltd., contributing to India's energy transition and Atmanirbhar Bharat mission." }), _jsx("blockquote", { className: "border-l-4 border-accent-500 pl-6 text-xl font-semibold italic text-sky-200", children: "We turn waste into wealth while building the systems that make clean energy practical." })] })] }) }), _jsx("section", { id: "journey", className: "bg-[#050b08] py-24", children: _jsxs("div", { className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8", children: [_jsx(motion.div, { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, transition: { duration: 0.6 }, viewport: { once: true }, className: "mb-16 text-center", children: _jsxs("h2", { className: "font-space text-4xl font-bold text-white sm:text-5xl", children: ["Technical and Operational ", _jsx("span", { className: "text-gradient", children: "Expertise" })] }) }), _jsx("div", { className: "grid gap-8 md:grid-cols-3", children: expertise.map((item, idx) => {
                                const Icon = item.icon;
                                return (_jsxs(motion.div, { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay: idx * 0.1 }, viewport: { once: true }, className: "rounded-2xl border border-white/10 bg-white/5 p-8 text-center backdrop-blur-sm", children: [_jsx("div", { className: "mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-accent-400/20 bg-accent-500/10", children: _jsx(Icon, { className: "h-8 w-8 text-accent-500" }) }), _jsx("h3", { className: "mb-4 text-2xl font-bold text-white", children: item.title }), _jsx("p", { className: "leading-8 text-slate-300", children: item.desc })] }, idx));
                            }) })] }) }), _jsx("section", { className: "bg-[#050b08] py-24", children: _jsxs("div", { className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8", children: [_jsxs(motion.div, { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, transition: { duration: 0.6 }, viewport: { once: true }, className: "mb-16 text-center", children: [_jsxs("h2", { className: "mb-4 font-space text-4xl font-bold text-white sm:text-5xl", children: ["Certified for Quality and ", _jsx("span", { className: "text-gradient", children: "Global Standards" })] }), _jsx("p", { className: "mx-auto max-w-2xl text-lg text-slate-300", children: "We are recognised and certified by leading international and national bodies." })] }), _jsx("div", { className: "mb-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3", children: certifications.map((cert, idx) => (_jsxs("div", { className: "flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-4", children: [_jsx(CheckCircle, { className: "h-5 w-5 flex-shrink-0 text-accent-500" }), _jsx("span", { className: "font-semibold text-slate-200", children: cert })] }, idx))) })] }) }), _jsx("section", { className: "bg-[#050b08] py-24", children: _jsxs("div", { className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8", children: [_jsx(motion.div, { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, transition: { duration: 0.6 }, viewport: { once: true }, className: "mb-16 text-center", children: _jsxs("h2", { className: "font-space text-4xl font-bold text-white sm:text-5xl", children: ["Leadership Behind ", _jsx("span", { className: "text-gradient", children: "GANAR Biofuel" })] }) }), _jsx("div", { className: "grid gap-8 md:grid-cols-3", children: team.map((member, idx) => (_jsxs(motion.div, { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay: idx * 0.1 }, viewport: { once: true }, className: "rounded-2xl border border-white/10 bg-white/5 p-8 text-center", children: [_jsx("div", { className: "mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-2xl bg-gradient-to-br from-accent-600 to-accent-400", children: _jsx(Users, { className: "h-12 w-12 text-white/60" }) }), _jsx("h3", { className: "mb-2 text-xl font-bold text-white", children: member.name }), _jsx("p", { className: "mb-3 font-semibold text-accent-400", children: member.role }), _jsx("p", { className: "text-slate-300", children: member.bio })] }, idx))) })] }) }), _jsx("section", { className: "bg-[#050b08] py-24", children: _jsxs("div", { className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8", children: [_jsx(motion.div, { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, transition: { duration: 0.6 }, viewport: { once: true }, className: "mb-16 text-center", children: _jsxs("h2", { className: "font-space text-4xl font-bold text-white sm:text-5xl", children: ["Our Journey ", _jsx("span", { className: "text-gradient", children: "So Far" })] }) }), _jsx("div", { className: "space-y-6", children: journey.map((item, idx) => (_jsxs(motion.div, { initial: { opacity: 0, x: idx % 2 === 0 ? -20 : 20 }, whileInView: { opacity: 1, x: 0 }, transition: { duration: 0.6, delay: idx * 0.08 }, viewport: { once: true }, className: "flex items-start gap-6", children: [_jsx("div", { className: "flex h-24 w-24 flex-shrink-0 items-center justify-center rounded-2xl border border-accent-400/20 bg-accent-500/10", children: _jsx("span", { className: "text-2xl font-bold text-accent-400", children: item.year }) }), _jsx("div", { className: "flex-1 rounded-2xl border border-white/10 bg-white/5 p-6", children: _jsx("p", { className: "text-lg font-semibold text-white", children: item.event }) })] }, idx))) })] }) }), _jsx("section", { className: "bg-[#050b08] py-24", children: _jsxs("div", { className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8", children: [_jsx(motion.div, { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, transition: { duration: 0.6 }, viewport: { once: true }, className: "mb-16 text-center", children: _jsxs("h2", { className: "font-space text-4xl font-bold text-white sm:text-5xl", children: ["Guiding ", _jsx("span", { className: "text-gradient", children: "Values" })] }) }), _jsx("div", { className: "grid gap-8 md:grid-cols-2 lg:grid-cols-4", children: values.map((value, idx) => {
                                const Icon = value.icon;
                                return (_jsxs(motion.div, { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay: idx * 0.1 }, viewport: { once: true }, className: "rounded-2xl border border-white/10 bg-white/5 p-6 text-center", children: [_jsx("div", { className: "mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-accent-400/20 bg-accent-500/10", children: _jsx(Icon, { className: "h-8 w-8 text-accent-500" }) }), _jsx("h3", { className: "mb-2 text-xl font-bold text-white", children: value.title }), _jsx("p", { className: "text-slate-300", children: value.desc })] }, idx));
                            }) })] }) }), _jsx("section", { className: "bg-[#050b08] py-24", children: _jsx("div", { className: "mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8", children: _jsxs(motion.div, { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, transition: { duration: 0.6 }, viewport: { once: true }, children: [_jsxs("h2", { className: "mb-6 font-space text-4xl font-bold text-white sm:text-5xl", children: ["Future ", _jsx("span", { className: "text-gradient", children: "Direction" })] }), _jsx("p", { className: "mx-auto mb-8 max-w-3xl text-lg leading-8 text-slate-300", children: "GANAR envisions becoming a pan-India network of CBG and biodiesel plants, integrating advanced waste-to-energy technology while empowering rural economies." }), _jsx("p", { className: "mx-auto mb-8 max-w-3xl text-lg leading-8 text-slate-300", children: "Through collaboration and research, we aim to contribute meaningfully to India's long-term net-zero goals." }), _jsxs("div", { className: "flex flex-wrap justify-center gap-4", children: [_jsx(Link, { to: "/products", className: buttonVariants({ variant: 'glow', size: 'lg' }), children: "Explore Projects" }), _jsx(Link, { to: "/contact", className: buttonVariants({
                                            variant: 'outline',
                                            size: 'lg',
                                            className: 'border-white/20 bg-white/5 text-white hover:bg-white/10 hover:text-white',
                                        }), children: "Join as Partner" })] })] }) }) })] }));
}
