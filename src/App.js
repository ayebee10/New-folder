import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Suspense } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LoadingAnimation from './components/LoadingAnimation';
import Home from './pages/Home';
import About from './pages/About';
import Products from './pages/Products';
import Sustainability from './pages/Sustainability';
import Contact from './pages/Contact';
function App() {
    return (_jsx(Router, { children: _jsxs("div", { className: "bg-white", children: [_jsx(Navbar, {}), _jsx(Suspense, { fallback: _jsx(LoadingAnimation, {}), children: _jsxs(Routes, { children: [_jsx(Route, { path: "/", element: _jsx(Home, {}) }), _jsx(Route, { path: "/about", element: _jsx(About, {}) }), _jsx(Route, { path: "/products", element: _jsx(Products, {}) }), _jsx(Route, { path: "/sustainability", element: _jsx(Sustainability, {}) }), _jsx(Route, { path: "/contact", element: _jsx(Contact, {}) })] }) }), _jsx(Footer, {})] }) }));
}
export default App;
