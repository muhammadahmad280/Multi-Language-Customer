import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="bg-[#020817] text-white border-t border-gray-800 px-6 py-16">

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

        {/* Logo + About */}
        <div>
          <h1 className="text-3xl font-bold text-blue-400">
            AetherAI
          </h1>

          <p className="text-gray-400 mt-5 leading-7">
            Smart AI solutions designed to improve customer support,
            automate workflows, and deliver better digital experiences.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-xl font-semibold mb-5">
            Quick Links
          </h2>

          <ul className="space-y-3 text-gray-400">
            <li>
              <Link to="/" className="hover:text-blue-400 cursor-pointer transition block">
                Home
              </Link>
            </li>

            <li>
              <Link to="/features" className="hover:text-blue-400 cursor-pointer transition block">
                Features
              </Link>
            </li>

            <li>
              <Link to="/pricing" className="hover:text-blue-400 cursor-pointer transition block">
                Pricing
              </Link>
            </li>

            <li>
              <Link to="/contact" className="hover:text-blue-400 cursor-pointer transition block">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Features */}
        <div>
          <h2 className="text-xl font-semibold mb-5">
            Features
          </h2>

          <ul className="space-y-3 text-gray-400">
            <li>AI Chat Support</li>
            <li>Analytics Dashboard</li>
            <li>Order Tracking</li>
            <li>Multi-language Support</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h2 className="text-xl font-semibold mb-5">
            Contact
          </h2>

          <ul className="space-y-3 text-gray-400">
            <li>support@aetherai.com</li>
            <li>+92 300 1234567</li>
            <li>Pakistan</li>
          </ul>
        </div>

      </div>

      {/* Bottom Line */}
      <div className="border-t border-gray-800 mt-14 pt-6 text-center text-gray-500 text-sm">
        © 2026 AetherAI. All rights reserved.
      </div>

    </footer>
  )
}

export default Footer