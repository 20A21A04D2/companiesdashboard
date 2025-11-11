import React from "react";

const Loader = () => (
  <div className="flex flex-col items-center justify-center py-20">
    <div className="relative">
      <div className="w-20 h-20 border-4 border-purple-200 rounded-full animate-pulse"></div>
      <div className="absolute top-0 left-0 w-20 h-20 border-4 border-t-purple-600 border-r-pink-600 rounded-full animate-spin"></div>
    </div>
    <p className="mt-6 text-gray-700 font-semibold text-lg animate-pulse">Loading companies...</p>
    <div className="flex gap-2 mt-3">
      <div className="w-2 h-2 bg-purple-600 rounded-full animate-bounce" style={{animationDelay: '0ms'}}></div>
      <div className="w-2 h-2 bg-pink-600 rounded-full animate-bounce" style={{animationDelay: '150ms'}}></div>
      <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{animationDelay: '300ms'}}></div>
    </div>
  </div>
);
export default Loader;
