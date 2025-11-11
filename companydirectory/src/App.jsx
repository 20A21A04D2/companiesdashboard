import React, { useState, useEffect, useMemo } from "react";
import {
  Building2,
  Download,
  RefreshCw,
  TrendingUp,
} from "lucide-react";
import CompanyCard from "./components/CompanyCard";
import FilterBar from "./components/FilterBar";
import Pagination from "./components/Pagination";
import Loader from "./components/Loader";
import ErrorMessage from "./components/ErrorMessage";
import { MOCK_COMPANIES } from "./mock/companies";

export default function App() {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("");
  const [selectedIndustry, setSelectedIndustry] = useState("");
  const [sortBy, setSortBy] = useState("name");

  const [currentPage, setCurrentPage] = useState(1);
  const companiesPerPage = 6;

  useEffect(() => {
    fetchCompanies();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
      setCurrentPage(1);
    }, 500);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  const fetchCompanies = async () => {
    try {
      setLoading(true);
      setError(null);
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setCompanies(MOCK_COMPANIES);
    } catch (err) {
      setError("Failed to load companies. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const locations = useMemo(
    () => [...new Set(companies.map((c) => c.location))].sort(),
    [companies]
  );

  const industries = useMemo(
    () => [...new Set(companies.map((c) => c.industry))].sort(),
    [companies]
  );

  const filteredCompanies = useMemo(() => {
    let filtered = companies;

    if (debouncedSearch) {
      filtered = filtered.filter((company) =>
        company.name.toLowerCase().includes(debouncedSearch.toLowerCase())
      );
    }

    if (selectedLocation) {
      filtered = filtered.filter(
        (company) => company.location === selectedLocation
      );
    }

    if (selectedIndustry) {
      filtered = filtered.filter(
        (company) => company.industry === selectedIndustry
      );
    }

    const sorted = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case "name":
          return a.name.localeCompare(b.name);
        case "industry":
          return a.industry.localeCompare(b.industry);
        case "employees":
          return b.employees - a.employees;
        case "founded":
          return b.founded - a.founded;
        default:
          return 0;
      }
    });

    return sorted;
  }, [companies, debouncedSearch, selectedLocation, selectedIndustry, sortBy]);

  const totalPages = Math.ceil(filteredCompanies.length / companiesPerPage);
  const indexOfLastCompany = currentPage * companiesPerPage;
  const indexOfFirstCompany = indexOfLastCompany - companiesPerPage;
  const currentCompanies = filteredCompanies.slice(
    indexOfFirstCompany,
    indexOfLastCompany
  );

  const handleReset = () => {
    setSearchTerm("");
    setSelectedLocation("");
    setSelectedIndustry("");
    setSortBy("name");
    setCurrentPage(1);
  };

  const handleExport = () => {
    const csvRows = [
      ["Name", "Location", "Industry", "Employees", "Founded"].join(","),
    ];

    filteredCompanies.forEach((company) => {
      const row = [
        `"${company.name}"`,
        `"${company.location}"`,
        `"${company.industry}"`,
        company.employees,
        company.founded,
      ].join(",");
      csvRows.push(row);
    });

    const csvContent = csvRows.join("\n");
    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute(
      "download",
      `companies-directory-${new Date().toISOString().split("T")[0]}.csv`
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      <nav className="relative bg-white/80 backdrop-blur-lg shadow-xl border-b border-purple-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center gap-4">
              <Building2 className="w-8 h-8 text-purple-600" />
              <h1 className="text-3xl font-bold text-purple-600">
                Companies Directory
              </h1>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={handleExport}
                className="flex items-center gap-2 px-5 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg font-bold hover:scale-105 transition-all"
              >
                <Download className="w-5 h-5" />
                Export
              </button>
              <button
                onClick={fetchCompanies}
                className="flex items-center gap-2 px-5 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-bold hover:scale-105 transition-all"
              >
                <RefreshCw className="w-5 h-5" />
                Refresh
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {loading ? (
          <Loader />
        ) : error ? (
          <ErrorMessage message={error} onRetry={fetchCompanies} />
        ) : (
          <>
            <FilterBar
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              selectedLocation={selectedLocation}
              setSelectedLocation={setSelectedLocation}
              selectedIndustry={selectedIndustry}
              setSelectedIndustry={setSelectedIndustry}
              sortBy={sortBy}
              setSortBy={setSortBy}
              locations={locations}
              industries={industries}
              onReset={handleReset}
            />

            <div className="mb-6 flex items-center gap-3">
              <div className="flex items-center gap-2 bg-white px-6 py-3 rounded-xl shadow-lg border border-purple-100">
                <TrendingUp className="w-5 h-5 text-purple-600" />
                <p className="text-gray-700 font-semibold">
                  Showing{" "}
                  <span className="text-purple-600 font-bold text-lg">
                    {currentCompanies.length}
                  </span>{" "}
                  of{" "}
                  <span className="text-pink-600 font-bold text-lg">
                    {filteredCompanies.length}
                  </span>{" "}
                  companies
                </p>
              </div>
            </div>

            {currentCompanies.length === 0 ? (
              <div className="text-center py-20 text-gray-600">
                <Building2 className="w-20 h-20 mx-auto mb-4 opacity-50" />
                <h3 className="text-2xl font-bold text-gray-900">
                  No companies found
                </h3>
                <p className="text-gray-500">Try changing filters or search.</p>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {currentCompanies.map((company) => (
                    <CompanyCard
                      key={company.id}
                      company={company}
                      searchTerm={debouncedSearch}
                    />
                  ))}
                </div>

                {totalPages > 1 && (
                  <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={setCurrentPage}
                  />
                )}
              </>
            )}
          </>
        )}
      </main>
    </div>
  );
}
