import React from "react";

const ErrorMessage = ({ message, onRetry }) => (
  <div className="flex flex-col items-center justify-center py-20">
    <div className="relative">
      <div className="absolute inset-0 bg-gradient-to-r from-red-500 to-pink-500 rounded-2xl blur-xl opacity-20 animate-pulse"></div>
      <div className="relative bg-white border-2 border-red-200 rounded-2xl p-8 max-w-md shadow-2xl">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-gradient-to-br from-red-500 to-pink-500 p-3 rounded-full">
            <AlertCircle className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-xl font-bold text-gray-900">Oops! Something went wrong</h3>
        </div>
        <p className="text-gray-600 mb-6">{message}</p>
        <button
          onClick={onRetry}
          className="w-full bg-gradient-to-r from-red-500 to-pink-500 text-white px-6 py-3 rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-300 font-semibold"
        >
          Try Again
        </button>
      </div>
    </div>
  </div>
);

export default ErrorMessage;
