import React from "react";
import { Sparkles, Search, ChevronDown, RefreshCw } from "lucide-react";
const FilterBar = ({ 
  searchTerm, 
  setSearchTerm, 
  selectedLocation, 
  setSelectedLocation,
  selectedIndustry,
  setSelectedIndustry,
  sortBy,
  setSortBy,
  locations=[],
  industries=[],
  onReset
}) => {
  return (
    <div className="relative bg-white rounded-2xl  border border-purple-100 p-8 mb-8 overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full blur-3xl opacity-10 -z-10"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-blue-100 to-cyan-100 rounded-full blur-3xl opacity-10 -z-10"></div>
      
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-gradient-to-br from-purple-500 to-pink-500 p-2 rounded-lg">
          <Sparkles className="w-5 h-5 text-white" />
        </div>
        <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
          Find Your Perfect Company
        </h2>
      </div>
      
      <div className="relative mb-6 group">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl blur opacity-25 group-hover:opacity-40 transition-opacity"></div>
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-purple-500" />
          <input
            type="text"
            placeholder="Search by company name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-4 border-2 border-purple-200 rounded-xl focus:ring-4 focus:ring-purple-200 focus:border-purple-500 outline-none transition-all bg-white shadow-sm text-gray-800 font-medium placeholder-gray-400"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-xl blur opacity-0 group-hover:opacity-25 transition-opacity"></div>
          <select
            value={selectedLocation}
            onChange={(e) => setSelectedLocation(e.target.value)}
            className="relative w-full appearance-none px-4 py-4 border-2 border-blue-200 rounded-xl focus:ring-4 focus:ring-blue-200 focus:border-blue-500 outline-none bg-white cursor-pointer shadow-sm font-medium text-gray-700 hover:border-blue-400 transition-all"
          >
            <option value="">📍 All Locations</option>
            {locations.map(loc => (
              <option key={loc} value={loc}>{loc}</option>
            ))}
          </select>
          <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-blue-500 pointer-events-none" />
        </div>

        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-emerald-400 rounded-xl blur opacity-0 group-hover:opacity-25 transition-opacity"></div>
          <select
            value={selectedIndustry}
            onChange={(e) => setSelectedIndustry(e.target.value)}
            className="relative w-full appearance-none px-4 py-4 border-2 border-green-200 rounded-xl focus:ring-4 focus:ring-green-200 focus:border-green-500 outline-none bg-white cursor-pointer shadow-sm font-medium text-gray-700 hover:border-green-400 transition-all"
          >
            <option value="">🏢 All Industries</option>
            {industries.map(ind => (
              <option key={ind} value={ind}>{ind}</option>
            ))}
          </select>
          <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-green-500 pointer-events-none" />
        </div>

        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-r from-orange-400 to-red-400 rounded-xl blur opacity-0 group-hover:opacity-25 transition-opacity"></div>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="relative w-full appearance-none px-4 py-4 border-2 border-orange-200 rounded-xl focus:ring-4 focus:ring-orange-200 focus:border-orange-500 outline-none bg-white cursor-pointer shadow-sm font-medium text-gray-700 hover:border-orange-400 transition-all"
          >
            <option value="name">📊 Sort by Name</option>
            <option value="industry">🏭 Sort by Industry</option>
            <option value="employees">👥 Sort by Size</option>
            <option value="founded">📅 Sort by Founded Year</option>
          </select>
          <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-orange-500 pointer-events-none" />
        </div>
      </div>

      <button
        onClick={onReset}
        className="text-purple-600 hover:text-pink-600 font-bold text-sm transition-all duration-300 hover:scale-100 flex items-center gap-2"
      >
        <RefreshCw className="w-4 h-4" />
        Reset All Filters
      </button>
    </div>
  );
};
export default FilterBar;