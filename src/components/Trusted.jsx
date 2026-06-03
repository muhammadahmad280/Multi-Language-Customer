import React from "react";

const Trusted = () => {
  return (
    <div className="w-full py-10 bg-white flex flex-col items-center justify-center">

      {/* Text */}
      <p className="text-gray-500 text-sm tracking-wide uppercase">
        Trusted by CX leaders
      </p>

      {/* Logos placeholder */}
      <div className="mt-6 flex flex-wrap items-center justify-center gap-8">

        <div className="w-24 h-10 bg-gray-100 rounded-md flex items-center justify-center text-xs text-gray-400">
          Logo 1
        </div>

        <div className="w-24 h-10 bg-gray-100 rounded-md flex items-center justify-center text-xs text-gray-400">
          Logo 2
        </div>

        <div className="w-24 h-10 bg-gray-100 rounded-md flex items-center justify-center text-xs text-gray-400">
          Logo 3
        </div>

        <div className="w-24 h-10 bg-gray-100 rounded-md flex items-center justify-center text-xs text-gray-400">
          Logo 4
        </div>

      </div>
    </div>
  );
};

export default Trusted;