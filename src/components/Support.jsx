import React from 'react'

const Support = () => {
  return (
    <div className="bg-[#020817] text-white px-6 lg:px-16 py-24">

      {/* Heading */}
      <div className="text-center max-w-3xl mx-auto">

        <h1 className="text-5xl font-bold">
          Hyper-Capabilities For Support
        </h1>

        <p className="text-gray-400 mt-6 text-lg leading-8">
          Our AI doesn’t just chat; it executes actions within your ecosystem
          using secure API integrations.
        </p>

      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-20">

        {/* Card 1 */}
        <div className="bg-[#0B1120] border border-gray-800 rounded-3xl p-8 hover:border-blue-500 transition">

          <div className="text-4xl mb-6">📦</div>

          <h2 className="text-2xl font-bold mb-4">
            Order Logistics
          </h2>

          <p className="text-gray-400 leading-7">
            Real-time shipment updates and delivery tracking with AI automation.
          </p>

        </div>

        {/* Card 2 */}
        <div className="bg-[#0B1120] border border-gray-800 rounded-3xl p-8 hover:border-blue-500 transition">

          <div className="text-4xl mb-6">❌</div>

          <h2 className="text-2xl font-bold mb-4">
            Instant Cancels
          </h2>

          <p className="text-gray-400 leading-7">
            Smart cancellation workflows that follow your business policies automatically.
          </p>

        </div>

        {/* Card 3 */}
        <div className="bg-[#0B1120] border border-gray-800 rounded-3xl p-8 hover:border-blue-500 transition">

          <div className="text-4xl mb-6">🔄</div>

          <h2 className="text-2xl font-bold mb-4">
            Smart Reordering
          </h2>

          <p className="text-gray-400 leading-7">
            AI recognizes customer patterns and enables quick reorders instantly.
          </p>

        </div>

        {/* Card 4 */}
        <div className="bg-[#0B1120] border border-gray-800 rounded-3xl p-8 hover:border-blue-500 transition">

          <div className="text-4xl mb-6">🌍</div>

          <h2 className="text-2xl font-bold mb-4">
            Global Fluency
          </h2>

          <p className="text-gray-400 leading-7">
            Supports multilingual conversations with natural language understanding.
          </p>

        </div>

        {/* Card 5 */}
         <div className="bg-[#0B1120] border border-gray-800 rounded-3xl p-8 hover:border-blue-500 transition">

         <div className="text-4xl mb-6">🛡️</div>

                <h2 className="text-2xl font-bold mb-4">
                    Enterprise Security
                </h2>

                <p className="text-gray-400 leading-7">
                  Advanced encryption and secure infrastructure designed to protect customer data and business operations.
                 </p>

        </div>

        {/* Card 6 */}
        <div className="bg-[#0B1120] border border-gray-800 rounded-3xl p-8 hover:border-blue-500 transition">

          <div className="text-4xl mb-6">📊</div>

          <h2 className="text-2xl font-bold mb-4">
            Insightful Analytics
          </h2>

          <p className="text-gray-400 leading-7">
            Track customer interactions and improve support performance with AI insights.
          </p>

        </div>

      </div>
    </div>
  )
}

export default Support