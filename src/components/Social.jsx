import React from 'react'

const Social = () => {
  return (
    <div className="bg-[#020817] border-t border-b border-gray-900 py-10">

      <div className="max-w-6xl mx-auto text-center">

        {/* Heading */}
        <p className="text-gray-500 uppercase tracking-[4px] text-sm mb-8">
          Trusted by innovative tech teams
        </p>

        {/* Social Logos */}
        <div className="flex flex-wrap justify-center items-center gap-10 text-gray-400 text-2xl font-bold">

          <h1 className="hover:text-blue-400 transition cursor-pointer">
            Google
          </h1>

          <h1 className="hover:text-blue-400 transition cursor-pointer">
            Spotify
          </h1>

          <h1 className="hover:text-blue-400 transition cursor-pointer">
            Slack
          </h1>

          <h1 className="hover:text-blue-400 transition cursor-pointer">
            Netflix
          </h1>

          <h1 className="hover:text-blue-400 transition cursor-pointer">
            Zoom
          </h1>

        </div>

      </div>
    </div>
  )
}

export default Social