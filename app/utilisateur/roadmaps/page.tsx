"use client";

import { useState } from "react";
import { 
  Rocket,
  Code,
  Palette,
  Server,
  Database,
  Smartphone,
  Lock,
  Terminal
} from "lucide-react";

export default function Roadmaps() {
  const [selectedFilter, setSelectedFilter] = useState("All");

  const roadmaps = [
    {
      id: 1,
      title: "Full Stack Developer",
      description: "Maîtrisez les technologies front-end et back-end modernes",
      icon: Code,
      progress: 45,
      competenciesCount: 12,
      duration: "4 months",
      gradient: "from-blue-500 to-blue-600",
      bgColor: "bg-blue-50",
      textColor: "text-blue-700",
      buttonColor: "bg-blue-500 hover:bg-blue-600",
      domain: "Web dev"
    },
    {
      id: 2,
      title: "UI/UX Designer",
      description: "Créez des interfaces utilisateur exceptionnelles",
      icon: Palette,
      progress: 30,
      competenciesCount: 10,
      duration: "3 months",
      gradient: "from-purple-500 to-purple-600",
      bgColor: "bg-purple-50",
      textColor: "text-purple-700",
      buttonColor: "bg-purple-500 hover:bg-purple-600",
      domain: "Design"
    },
    {
      id: 3,
      title: "DevOps Engineer",
      description: "Automatisez et optimisez les workflows de développement",
      icon: Server,
      progress: 20,
      competenciesCount: 15,
      duration: "5 months",
      gradient: "from-cyan-500 to-teal-500",
      bgColor: "bg-cyan-50",
      textColor: "text-cyan-700",
      buttonColor: "bg-cyan-500 hover:bg-cyan-600",
      domain: "Devops"
    },
    {
      id: 4,
      title: "Data Scientist",
      description: "Analysez et exploitez les données avec intelligence",
      icon: Database,
      progress: 15,
      competenciesCount: 14,
      duration: "6 months",
      gradient: "from-indigo-500 to-indigo-600",
      bgColor: "bg-indigo-50",
      textColor: "text-indigo-700",
      buttonColor: "bg-indigo-500 hover:bg-indigo-600",
      domain: "Data science"
    },
    {
      id: 5,
      title: "Mobile Developer",
      description: "Développez des applications mobiles natives et cross-platform",
      icon: Smartphone,
      progress: 0,
      competenciesCount: 11,
      duration: "4 months",
      gradient: "from-green-500 to-green-600",
      bgColor: "bg-green-50",
      textColor: "text-green-700",
      buttonColor: "bg-green-500 hover:bg-green-600",
      domain: "Mobile dev"
    },
    {
      id: 6,
      title: "Security Analyst",
      description: "Protégez les systèmes contre les menaces cybernétiques",
      icon: Lock,
      progress: 0,
      competenciesCount: 13,
      duration: "5 months",
      gradient: "from-red-500 to-red-600",
      bgColor: "bg-red-50",
      textColor: "text-red-700",
      buttonColor: "bg-red-500 hover:bg-red-600",
      domain: "Devops"
    }
  ];

  const filters = ["All", "Web dev", "Design", "Devops", "Data science", "Mobile dev"];

  // Filtrer les roadmaps en fonction du filtre sélectionné
  const filteredRoadmaps = selectedFilter === "All" 
    ? roadmaps 
    : roadmaps.filter(roadmap => roadmap.domain === selectedFilter);

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex items-center gap-3 mb-2">
        <Rocket className="w-8 h-8 text-blue-500" />
        <h1 className="text-3xl font-bold text-blue-900">ROADMAPS</h1>
      </div>
      <p className="text-gray-600 mb-6">Parcours de compétences par domaine</p>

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

      {/* Roadmap Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredRoadmaps.map((roadmap) => {
          const Icon = roadmap.icon;
          return (
            <div
              key={roadmap.id}
              className={`${roadmap.bgColor} rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow`}
            >
              {/* Gradient Top Section */}
              <div className={`h-20 bg-gradient-to-r ${roadmap.gradient} flex items-center justify-center`}>
                <Icon className="w-10 h-10 text-white" />
              </div>

              {/* Content Section */}
              <div className="p-6">
                <h3 className={`text-xl font-bold ${roadmap.textColor} mb-2`}>
                  {roadmap.title}
                </h3>
                <p className="text-gray-600 text-sm mb-6">
                  {roadmap.description}
                </p>

                {/* Progress Circle */}
                <div className="flex justify-center mb-6">
                  <div className="relative w-24 h-24">
                    <svg className="transform -rotate-90 w-24 h-24">
                      <circle
                        cx="48"
                        cy="48"
                        r="40"
                        stroke="currentColor"
                        strokeWidth="8"
                        fill="none"
                        className="text-gray-200"
                      />
                      <circle
                        cx="48"
                        cy="48"
                        r="40"
                        stroke="currentColor"
                        strokeWidth="8"
                        fill="none"
                        strokeDasharray={251.2}
                        strokeDashoffset={251.2 - (roadmap.progress / 100) * 251.2}
                        className={
                          roadmap.id === 1 ? "text-blue-500" :
                          roadmap.id === 2 ? "text-purple-500" :
                          roadmap.id === 3 ? "text-cyan-500" :
                          roadmap.id === 4 ? "text-indigo-500" :
                          roadmap.id === 5 ? "text-green-500" :
                          "text-red-500"
                        }
                        strokeLinecap="round"
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-lg font-bold text-gray-800">{roadmap.progress}%</span>
                    </div>
                  </div>
                </div>

                {/* Details */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm text-gray-700">
                    {roadmap.competenciesCount} compétences
                  </span>
                  <span className={`${roadmap.textColor} bg-white px-3 py-1 rounded-full text-xs font-medium border ${
                    roadmap.id === 1 ? "border-blue-500" :
                    roadmap.id === 2 ? "border-purple-500" :
                    roadmap.id === 3 ? "border-cyan-500" :
                    roadmap.id === 4 ? "border-indigo-500" :
                    roadmap.id === 5 ? "border-green-500" :
                    "border-red-500"
                  }`}>
                    {roadmap.duration}
                  </span>
                </div>

                {/* View Roadmap Button */}
                <button
                  className={`w-full ${roadmap.buttonColor} text-white py-2 px-4 rounded-lg transition-colors font-medium`}
                >
                  View Roadmap
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
