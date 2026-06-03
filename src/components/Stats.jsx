import React from 'react'

const Stats = () => {
  return (
    <div className="bg-[#020817] text-white px-6 lg:px-16 py-24">

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

        {/* Card 1 */}
        <div className="bg-[#0B1120] border border-gray-800 rounded-3xl p-10 text-center hover:border-blue-500 transition">

          <h1 className="text-5xl font-bold text-blue-400">
            99.9%
          </h1>

          <p className="text-gray-400 mt-4 text-lg">
            Uptime Reliability
          </p>

        </div>

        {/* Card 2 */}
        <div className="bg-[#0B1120] border border-gray-800 rounded-3xl p-10 text-center hover:border-blue-500 transition">

          <h1 className="text-5xl font-bold text-blue-400">
            5M+
          </h1>

          <p className="text-gray-400 mt-4 text-lg">
            Conversations Handled
          </p>

        </div>

        {/* Card 3 */}
        <div className="bg-[#0B1120] border border-gray-800 rounded-3xl p-10 text-center hover:border-blue-500 transition">

          <h1 className="text-5xl font-bold text-blue-400">
            120+
          </h1>

          <p className="text-gray-400 mt-4 text-lg">
            Supported Languages
          </p>

        </div>

        {/* Card 4 */}
        <div className="bg-[#0B1120] border border-gray-800 rounded-3xl p-10 text-center hover:border-blue-500 transition">

          <h1 className="text-5xl font-bold text-blue-400">
            24/7
          </h1>

          <p className="text-gray-400 mt-4 text-lg">
            AI Customer Support
          </p>

        </div>

      </div>
    </div>
  )
}

export default Stats