 import React from 'react'

const Features = () => {
  return (
    <div className="bg-[#020817] text-white px-6 py-20">

      {/* Heading Section */}
      <div className="text-center max-w-4xl mx-auto">

       

        <h1 className="text-5xl md:text-6xl font-bold leading-tight">
         Smarter conversations. Better customer experiences.
        </h1>

        <p className="text-gray-400 mt-6 text-lg">
          Explore our suite of advanced AI tools designed to streamline
          customer support, increase efficiency, and provide premium
          experiences at scale.
        </p>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-20">

        {/* Card 1 */}
        <div className="bg-[#0B1120] border border-gray-800 rounded-2xl p-8 hover:border-blue-500 transition">
          <h2 className="text-2xl font-bold mb-4">
            Multi-language support
          </h2>

          <p className="text-gray-400">
            Communicate effortlessly across 120+ languages with AI powered translation.
          </p>

          <button className="mt-6 text-blue-400 hover:text-blue-300">
            Learn More →
          </button>
        </div>

        {/* Card 2 */}
        <div className="bg-[#0B1120] border border-gray-800 rounded-2xl p-8 hover:border-blue-500 transition">
          <h2 className="text-2xl font-bold mb-4">
            AI powered replies
          </h2>

          <p className="text-gray-400">
            Automate customer responses with smart AI generated replies.
          </p>

          <button className="mt-6 text-blue-400 hover:text-blue-300">
            Learn More →
          </button>
        </div>

        {/* Card 3 */}
        <div className="bg-[#0B1120] border border-gray-800 rounded-2xl p-8 hover:border-blue-500 transition">
          <h2 className="text-2xl font-bold mb-4">
            Order tracking
          </h2>

          <p className="text-gray-400">
            Real-time shipment tracking directly inside the chatbot.
          </p>

          <button className="mt-6 text-blue-400 hover:text-blue-300">
            Learn More →
          </button>
        </div>

        {/* Card 4 */}
        <div className="bg-[#0B1120] border border-gray-800 rounded-2xl p-8 hover:border-blue-500 transition">
          <h2 className="text-2xl font-bold mb-4">
            Analytics dashboard
          </h2>

          <p className="text-gray-400">
            View reports, customer insights and performance analytics.
          </p>

          <button className="mt-6 text-blue-400 hover:text-blue-300">
            Learn More →
          </button>
        </div>

        {/* Card 5 */}
       {/* Card 5 */}
<div className="bg-[#0B1120] border border-gray-800 rounded-2xl p-8 hover:border-blue-500 transition relative">

  {/* Future Tag */}
  <span className="absolute top-4 right-4 bg-blue-500/20 text-blue-300 text-xs px-3 py-1 rounded-full">
    Future Update
  </span>

  <h2 className="text-2xl font-bold mb-4">
    AI Voice Assistant
  </h2>

  <p className="text-gray-400">
    Upcoming voice-enabled AI assistant for seamless real-time customer communication.
  </p>

  <button className="mt-6 text-blue-400 hover:text-blue-300">
    Coming Soon →
  </button>

</div>

        {/* Card 6 */}
        <div className="bg-[#0B1120] border border-gray-800 rounded-2xl p-8 hover:border-blue-500 transition">
          <h2 className="text-2xl font-bold mb-4">
            Chat history
          </h2>

          <p className="text-gray-400">
            Securely save and manage all customer conversations.
          </p>

          <button className="mt-6 text-blue-400 hover:text-blue-300">
            Learn More →
          </button>
        </div>

      </div>
    </div>
  )
}

export default Features
 