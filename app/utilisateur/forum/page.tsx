"use client";

import { useState } from "react";
import { 
  MessageSquare,
  Search,
  Plus,
  Heart,
  MessageCircle,
  ChevronLeft,
  ChevronRight
} from "lucide-react";

export default function Forum() {
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const posts = [
    {
      id: 1,
      category: "Questions",
      author: "Mohamed Hamza",
      authorInitials: "MH",
      timeAgo: "2 heures",
      title: "Quelle est la meilleure façon de préparer un entretien technique?",
      likes: 12,
      replies: 8,
      color: "blue"
    },
    {
      id: 2,
      category: "Experiences",
      author: "Fatima Zahra",
      authorInitials: "FZ",
      timeAgo: "1 jour",
      title: "Mon expérience en stage remote chez Google",
      likes: 45,
      replies: 23,
      color: "green"
    },
    {
      id: 3,
      category: "Tips",
      author: "Ali Keskes",
      authorInitials: "AK",
      timeAgo: "3 jours",
      title: "5 Conseils pour apprendre DevOps rapidement",
      likes: 28,
      replies: 15,
      color: "orange"
    },
    {
      id: 4,
      category: "Questions",
      author: "Sarra Ben Said",
      authorInitials: "SB",
      timeAgo: "30 min",
      title: "Besoin d'aide pour optimiser mon CV",
      likes: 5,
      replies: 2,
      color: "blue"
    }
  ];

  const filters = ["All", "Questions", "Experiences", "Tips"];

  // Filtrer les posts en fonction du filtre sélectionné
  const filteredPosts = selectedFilter === "All" 
    ? posts 
    : posts.filter(post => post.category === selectedFilter);

  const getColorClasses = (color: string) => {
    switch (color) {
      case "blue":
        return {
          border: "border-blue-500",
          bg: "bg-blue-500",
          text: "text-blue-700",
          tagBg: "bg-blue-100",
          tagText: "text-blue-700"
        };
      case "green":
        return {
          border: "border-green-500",
          bg: "bg-green-500",
          text: "text-green-700",
          tagBg: "bg-green-100",
          tagText: "text-green-700"
        };
      case "orange":
        return {
          border: "border-orange-500",
          bg: "bg-orange-500",
          text: "text-orange-700",
          tagBg: "bg-orange-100",
          tagText: "text-orange-700"
        };
      default:
        return {
          border: "border-gray-500",
          bg: "bg-gray-500",
          text: "text-gray-700",
          tagBg: "bg-gray-100",
          tagText: "text-gray-700"
        };
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex items-center gap-3 mb-4">
        <MessageSquare className="w-8 h-8 text-blue-500" />
        <h1 className="text-3xl font-bold text-blue-900">FORUM COMMUNAUTAIRE</h1>
      </div>

      {/* Search Bar and New Post Button */}
      <div className="flex items-center gap-4 mb-4">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Rechercher posts..."
            className="w-full pl-12 pr-4 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <button className="flex items-center gap-2 bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition-colors font-medium">
          <Plus className="w-5 h-5" />
          NEW POST
        </button>
      </div>

      {/* Filter Buttons */}
      <div className="flex flex-wrap gap-3 mb-6">
        {filters.map((filter) => (
          <button
            key={filter}
            onClick={() => setSelectedFilter(filter)}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              selectedFilter === filter
                ? "bg-blue-500 text-white"
                : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50"
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Posts List */}
      <div className="space-y-4">
        {filteredPosts.map((post) => {
          const colors = getColorClasses(post.color);
          return (
            <div
              key={post.id}
              className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow"
            >
              {/* Category Line */}
              <div className={`h-1 ${colors.bg}`}></div>

              {/* Post Content */}
              <div className="p-6">
                <div className="flex items-start gap-4">
                  {/* Avatar */}
                  <div className={`w-12 h-12 ${colors.bg} rounded-full flex items-center justify-center text-white font-semibold flex-shrink-0`}>
                    {post.authorInitials}
                  </div>

                  {/* Post Details */}
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className={`${colors.tagBg} ${colors.tagText} px-3 py-1 rounded-full text-xs font-medium`}>
                        {post.category}
                      </span>
                      <span className="text-sm text-gray-600">
                        par {post.author} • {post.timeAgo}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-gray-800 mb-4">
                      {post.title}
                    </h3>

                    {/* Engagement Metrics */}
                    <div className="flex items-center gap-6">
                      <div className="flex items-center gap-2 text-gray-600">
                        <Heart className="w-5 h-5 text-red-400" />
                        <span className="text-sm font-medium">{post.likes}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <MessageCircle className="w-5 h-5 text-gray-400" />
                        <span className="text-sm font-medium">{post.replies} réponses</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-center gap-2 pt-6">
        <button
          onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
          disabled={currentPage === 1}
          className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-gray-700"
        >
          <ChevronLeft className="w-4 h-4" />
          Précédent
        </button>
        
        {[1, 2, 3].map((page) => (
          <button
            key={page}
            onClick={() => setCurrentPage(page)}
            className={`w-10 h-10 rounded-full transition-colors ${
              currentPage === page
                ? "bg-blue-500 text-white"
                : "border border-gray-300 hover:bg-gray-50 text-gray-700"
            }`}
          >
            {page}
          </button>
        ))}
        
        <button
          onClick={() => setCurrentPage(Math.min(3, currentPage + 1))}
          disabled={currentPage === 3}
          className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-gray-700"
        >
          Suivant
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
