"use client";

import { useState } from "react";
import { 
  Bookmark,
  MapPin,
  Clock,
  DollarSign,
  Search,
  ChevronLeft,
  ChevronRight
} from "lucide-react";

export default function Recherche() {
  const [selectedDomain, setSelectedDomain] = useState<string>("");
  const [selectedType, setSelectedType] = useState<string>("");
  const [selectedDuration, setSelectedDuration] = useState<string>("");
  const [currentPage, setCurrentPage] = useState(1);

  const jobOffers = [
    {
      id: 1,
      title: "Développeur Web Full Stack",
      company: "TechCorp",
      companyInitials: "TC",
      rating: 4.7,
      reviews: 23,
      location: "Remote",
      duration: "3 mois",
      salary: "$ 500-800 TND/mois",
      match: 89
    },
    {
      id: 2,
      title: "Designer UI/UX",
      company: "StudioABC",
      companyInitials: "SA",
      rating: 4.5,
      reviews: 18,
      location: "Tunis, Tunisie",
      duration: "2 mois",
      salary: "$ 400-600 TND/mois",
      match: 75
    },
    {
      id: 3,
      title: "Backend Developer",
      company: "StartupDEF",
      companyInitials: "SD",
      rating: 4.8,
      reviews: 31,
      location: "Remote",
      duration: "4 mois",
      salary: "$ 600-900 TND/mois",
      match: 82
    },
    {
      id: 4,
      title: "Mobile Developer",
      company: "AppCo",
      companyInitials: "AC",
      rating: 4.6,
      reviews: 15,
      location: "Paris, France",
      duration: "3 mois",
      salary: "$ 700-1000 TND/mois",
      match: 78
    },
    {
      id: 5,
      title: "DevOps Engineer",
      company: "CloudTech",
      companyInitials: "CT",
      rating: 4.9,
      reviews: 27,
      location: "Remote",
      duration: "6 mois",
      salary: "$ 800-1200 TND/mois",
      match: 85
    },
    {
      id: 6,
      title: "Data Analyst",
      company: "DataCorp",
      companyInitials: "DC",
      rating: 4.4,
      reviews: 12,
      location: "Sfax, Tunisie",
      duration: "2 mois",
      salary: "$ 450-650 TND/mois",
      match: 72
    }
  ];

  const domains = ["Web Dev", "Design", "DevOps", "Mobile Dev", "Data Science"];
  const types = ["Remote", "Hybrid", "On-site"];
  const durations = ["1 mois", "2-3 mois", "4-6 mois", "6+ mois"];

  const renderStars = (rating: number) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    const stars = [];

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <svg key={i} className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
          <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
        </svg>
      );
    }
    if (hasHalfStar) {
      stars.push(
        <svg key="half" className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
          <defs>
            <linearGradient id={`half-fill-${rating}`}>
              <stop offset="50%" stopColor="currentColor" />
              <stop offset="50%" stopColor="transparent" stopOpacity="1" />
            </linearGradient>
          </defs>
          <path fill={`url(#half-fill-${rating})`} d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
        </svg>
      );
    }
    return stars;
  };

  const CircularProgress = ({ percentage }: { percentage: number }) => {
    const radius = 20;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (percentage / 100) * circumference;

    return (
      <div className="relative w-12 h-12">
        <svg className="transform -rotate-90 w-12 h-12">
          <circle
            cx="24"
            cy="24"
            r={radius}
            stroke="currentColor"
            strokeWidth="3"
            fill="none"
            className="text-gray-200"
          />
          <circle
            cx="24"
            cy="24"
            r={radius}
            stroke="currentColor"
            strokeWidth="3"
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className="text-blue-500 transition-all duration-300"
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-xs font-semibold text-gray-700">{percentage}%</span>
        </div>
      </div>
    );
  };

  const handleReset = () => {
    setSelectedDomain("");
    setSelectedType("");
    setSelectedDuration("");
  };

  return (
    <div className="space-y-6">
      {/* Search Bar */}
      <div className="bg-white rounded-xl border border-gray-200 p-4">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Rechercher des offres, compétences, entreprises..."
            className="w-full pl-12 pr-4 py-3 bg-gray-100 rounded-lg border-none focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      <div className="flex gap-6">
        {/* Filter Panel */}
        <aside className="w-64 bg-white rounded-xl border border-gray-200 p-6 flex-shrink-0">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-gray-800">FILTRES</h2>
            <button
              onClick={handleReset}
              className="text-sm text-blue-500 hover:text-blue-600 font-medium"
            >
              Réinitialiser
            </button>
          </div>

          {/* Domaine Filter */}
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">Domaine</h3>
            <div className="space-y-2">
              {domains.map((domain) => (
                <label
                  key={domain}
                  className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 p-2 rounded"
                >
                  <input
                    type="radio"
                    name="domain"
                    value={domain}
                    checked={selectedDomain === domain}
                    onChange={(e) => setSelectedDomain(e.target.value)}
                    className="w-4 h-4 text-blue-500 focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700">{domain}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Type Filter */}
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">Type</h3>
            <div className="space-y-2">
              {types.map((type) => (
                <label
                  key={type}
                  className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 p-2 rounded"
                >
                  <input
                    type="radio"
                    name="type"
                    value={type}
                    checked={selectedType === type}
                    onChange={(e) => setSelectedType(e.target.value)}
                    className="w-4 h-4 text-blue-500 focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700">{type}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Durée Filter */}
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-3">Durée</h3>
            <div className="space-y-2">
              {durations.map((duration) => (
                <label
                  key={duration}
                  className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 p-2 rounded"
                >
                  <input
                    type="radio"
                    name="duration"
                    value={duration}
                    checked={selectedDuration === duration}
                    onChange={(e) => setSelectedDuration(e.target.value)}
                    className="w-4 h-4 text-blue-500 focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700">{duration}</span>
                </label>
              ))}
            </div>
          </div>
        </aside>

        {/* Results Section */}
        <div className="flex-1">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-gray-800">
              RÉSULTATS ({jobOffers.length} offres)
            </h1>
          </div>

          {/* Job Offer Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {jobOffers.map((offer) => (
              <div
                key={offer.id}
                className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow relative overflow-hidden"
              >
                {/* Gradient Border Top */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 to-blue-500"></div>

                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white font-semibold">
                    {offer.companyInitials}
                  </div>
                  <CircularProgress percentage={offer.match} />
                </div>

                {/* Content */}
                <h3 className="text-lg font-bold text-gray-800 mb-2">{offer.title}</h3>
                <p className="text-gray-600 mb-3">{offer.company}</p>

                {/* Rating */}
                <div className="flex items-center gap-1 mb-4">
                  {renderStars(offer.rating)}
                  <span className="text-sm text-gray-600 ml-1">
                    {offer.rating} ({offer.reviews})
                  </span>
                </div>

                {/* Details */}
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <MapPin className="w-4 h-4 text-blue-500" />
                    <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full">
                      {offer.location}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Clock className="w-4 h-4 text-gray-500" />
                    <span>{offer.duration}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <DollarSign className="w-4 h-4 text-green-600" />
                    <span className="bg-green-50 text-green-700 px-3 py-1 rounded-full">
                      {offer.salary}
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 mt-4">
                  <button className="flex-1 border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors">
                    Voir
                  </button>
                  <button className="flex-1 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors">
                    Postuler
                  </button>
                  <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                    <Bookmark className="w-5 h-5 text-gray-600" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-center gap-2">
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            
            {[1, 2, 3, 4].map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  currentPage === page
                    ? "bg-blue-500 text-white"
                    : "border border-gray-300 hover:bg-gray-50 text-gray-700"
                }`}
              >
                {page}
              </button>
            ))}
            
            <button
              onClick={() => setCurrentPage(Math.min(4, currentPage + 1))}
              disabled={currentPage === 4}
              className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
