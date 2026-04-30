import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Suspense } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import LoadingAnimation from './components/LoadingAnimation'
import Home from './pages/Home'
import About from './pages/About'
import Products from './pages/Products'
import Sustainability from './pages/Sustainability'
import Contact from './pages/Contact'
import Career from './pages/Career'

function App() {
  return (
    <Router>
      <div className="bg-white">
        <Navbar />
        <Suspense fallback={<LoadingAnimation />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/products" element={<Products />} />
            <Route path="/sustainability" element={<Sustainability />} />
            <Route path="/career" element={<Career />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </Suspense>
        <Footer />
      </div>
    </Router>
  )
}

export default App
