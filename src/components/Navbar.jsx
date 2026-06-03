import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav className="bg-[#020817] text-white px-8 py-4 border-b border-gray-800">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* logo text */}
        <Link to="/" className="text-3xl font-bold text-blue-400 hover:text-blue-300 transition">
          AetherAI
        </Link> 

        {/* menu */}
        <ul className="flex gap-8 text-gray-400 justify-center font-medium text-sm items-center">
          <Link to="/" className="hover:text-blue-300 cursor-pointer transition">Home</Link>
          <Link to="/features" className="hover:text-blue-300 cursor-pointer transition">Features</Link>
          <Link to="/pricing" className="hover:text-blue-300 cursor-pointer transition">Pricing</Link>
          <Link to="/dashboard" className="hover:text-blue-300 cursor-pointer transition">Dashboard</Link>
          <Link to="/contact" className="hover:text-blue-300 cursor-pointer transition">Contact</Link>
        </ul>

        {/* button  */}
        <Link to="/contact">
          <button className="bg-blue-400 hover:bg-blue-600 text-black px-5 py-2 rounded-full font-semibold transition cursor-pointer">
            Get Started
          </button>
        </Link>

      </div>
    </nav>
  )
}

export default Navbar