import React from 'react'

const Ready=()=> {
  return (
    
    <div className='bg-[#020817] text-white px-6 py-24'>

        <div className="max-w-5xl mx-auto bg-gradient-to-r from-blue-500/20 to-cyan-500/10 border border-blue-500/20 rounded-3xl p-12 text-center">
          
          
            <h3 className=" font-bold text-2xl leading-tight">
                Ready to upgrade your customer experience?
            </h3>

            <p className="text-gray-300 mt-6  max-w-2xl mx-auto">
                      Join modern businesses using AI-powered solutions to automate support,
          improve productivity, and deliver smarter customer interactions.
                

            </p>

 <       div className="flex flex-col md:flex-row gap-4 justify-center mt-10">

          <button className="bg-blue-400 hover:bg-blue-500 text-black px-8 py-4 rounded-full font-semibold transition">
            Get Started
          </button>

          <button className="border border-gray-600 hover:border-blue-400 px-8 py-4 rounded-full transition">
            View pricinga
          </button>

        </div>
        </div>
    </div>
  )
}

export default Ready