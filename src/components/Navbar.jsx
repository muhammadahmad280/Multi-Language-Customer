import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-[#020817] text-white border-b border-gray-800 relative z-50">
      <div className="px-6 lg:px-8 py-4 max-w-7xl mx-auto flex items-center justify-between">
        
        {/* logo text */}
        <Link to="/" className="text-2xl md:text-3xl font-bold text-blue-400 hover:text-blue-300 transition">
          AetherAI
        </Link> 

        {/* desktop menu */}
        <ul className="hidden md:flex gap-8 text-gray-400 justify-center font-medium text-sm items-center">
          <Link to="/" className="hover:text-blue-300 cursor-pointer transition">Home</Link>
          <Link to="/features" className="hover:text-blue-300 cursor-pointer transition">Features</Link>
          <Link to="/pricing" className="hover:text-blue-300 cursor-pointer transition">Pricing</Link>
          <Link to="/dashboard" className="hover:text-blue-300 cursor-pointer transition">Dashboard</Link>
          <Link to="/contact" className="hover:text-blue-300 cursor-pointer transition">Contact</Link>
        </ul>

        {/* desktop button  */}
        <div className="hidden md:block">
          <Link to="/contact">
            <button className="bg-blue-400 hover:bg-blue-600 text-black px-5 py-2 rounded-full font-semibold transition cursor-pointer">
              Get Started
            </button>
          </Link>
        </div>

        {/* mobile toggle button */}
        <button className="md:hidden text-gray-400 hover:text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

      </div>

      {/* mobile menu dropdown */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-[#0B1120] border-b border-gray-800 py-4 px-6 flex flex-col gap-4 shadow-xl">
          <Link to="/" onClick={() => setIsOpen(false)} className="text-gray-300 hover:text-blue-300 text-lg">Home</Link>
          <Link to="/features" onClick={() => setIsOpen(false)} className="text-gray-300 hover:text-blue-300 text-lg">Features</Link>
          <Link to="/pricing" onClick={() => setIsOpen(false)} className="text-gray-300 hover:text-blue-300 text-lg">Pricing</Link>
          <Link to="/dashboard" onClick={() => setIsOpen(false)} className="text-gray-300 hover:text-blue-300 text-lg">Dashboard</Link>
          <Link to="/contact" onClick={() => setIsOpen(false)} className="text-gray-300 hover:text-blue-300 text-lg">Contact</Link>
          <Link to="/contact" onClick={() => setIsOpen(false)} className="mt-2 inline-block">
            <button className="bg-blue-400 hover:bg-blue-600 text-black w-full py-3 rounded-xl font-semibold transition cursor-pointer">
              Get Started
            </button>
          </Link>
        </div>
      )}
    </nav>
  )
}

export default Navbar