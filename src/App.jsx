import { Routes, Route } from "react-router-dom"
import { Toaster } from "react-hot-toast";

import Navbar from "@/components/layout/Navbar"
import ScrollToTop from "@/components/layout/ScrollToTop"
import Home from "@/pages/Home"
import About from "@/pages/About"
import Services from "@/pages/Services"
import Contact from "@/pages/Contact"

import { AnimatedGridPattern } from "@/components/magicui/animated-grid-pattern";

export default function App() {
  return (
    <div className="min-h-dvh bg-[hsl(var(--background))] text-[hsl(var(--foreground))]">

      <AnimatedGridPattern className="opacity-45 fixed" />
      <Navbar />
      <ScrollToTop />
      <main className="container mx-auto px-4 py-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          {/* Reservado: /quotes (zona protegida) */}
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      
      <Toaster position="top-right" />
    </div>
  )
}
