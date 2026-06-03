import React from 'react'
import { Link } from 'react-router-dom'

const Text = () => {
  return (
    <div className="bg-[#020817] text-white px-6 lg:px-16 py-20">

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

        {/* LEFT SIDE */}
        <div>

          {/* Badge */}
          <p className="inline-block bg-blue-500/20 text-blue-300 px-4 py-2 rounded-full text-sm mb-6">
            NEXT-GEN AI ENGINE
          </p>

          {/* Heading */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
            Smart AI Customer Support For Modern Businesses
          </h1>

          {/* Paragraph */}
          <p className="text-gray-400 mt-6 md:mt-8 text-base md:text-lg leading-8 max-w-xl">
            Empower your team with a sentiment-feeling AI agent that handles
            tracking, cancellations, and complex reordering in seconds.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-5 mt-8 md:mt-10">

            <Link to="/contact" className="w-full sm:w-auto">
              <button className="w-full bg-blue-500 hover:bg-blue-600 px-8 py-4 rounded-xl font-semibold transition cursor-pointer">
                Get Started Free
              </button>
            </Link>

            <button className="w-full sm:w-auto border border-gray-700 hover:border-blue-400 px-8 py-4 rounded-xl transition">
              Watch Demo
            </button>

          </div>

        </div>

        {/* RIGHT SIDE CHAT BOX */}
        <div className="bg-[#0B1120] border border-gray-800 rounded-3xl p-8">

          {/* Header */}
          <div className="flex items-center gap-4 mb-8">

            <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-xl">
              🤖
            </div>

            <div>
              <h2 className="font-bold text-lg">
                Aether Support Bot
              </h2>

              <p className="text-gray-400 text-sm">
                AI THINKING...
              </p>
            </div>

          </div>

          {/* User Message */}
          <div className="bg-[#111827] border border-gray-700 rounded-2xl p-4 ml-16 mb-5">
            <p className="text-gray-300">
              Hi, I'd like to check my order status for #AX-8902.
            </p>
          </div>

          {/* Bot Message */}
          <div className="bg-blue-500/10 border border-blue-400 rounded-2xl p-5">
            <p className="text-gray-200 leading-7">
              Checking our global logistics node... I see your package AX-8902
              is currently in Zurich. Expected delivery is tomorrow at 2:00 PM.
            </p>
          </div>

        </div>

      </div>
    </div>
  )
}

export default Text