"use client";

import { useState } from "react";
import { FaStar, FaRegBookmark } from "react-icons/fa";

interface Job {
  id: number;
  initials: string;
  title: string;
  company: string;
  rating: number;
  reviews: number;
  location: string;
  duration: string;
  salary: string;
  type: string;
  match: number;
}

const jobs: Job[] = [
  {
    id: 1,
    initials: "TC",
    title: "Développeur Web Full Stack",
    company: "TechCorp",
    rating: 4.7,
    reviews: 23,
    location: "Remote",
    duration: "3 mois",
    salary: "500–800 TND/mois",
    type: "Remote",
    match: 89,
  },
  {
    id: 2,
    initials: "SA",
    title: "Designer UI/UX",
    company: "StudioABC",
    rating: 4.5,
    reviews: 18,
    location: "Tunis, Tunisie",
    duration: "2 mois",
    salary: "400–600 TND/mois",
    type: "On-site",
    match: 75,
  },
  {
    id: 3,
    initials: "SD",
    title: "Backend Developer",
    company: "StartupDEF",
    rating: 4.8,
    reviews: 31,
    location: "Remote",
    duration: "4 mois",
    salary: "600–900 TND/mois",
    type: "Remote",
    match: 82,
  },
  {
    id: 4,
    initials: "AC",
    title: "Mobile Developer",
    company: "AppCo",
    rating: 4.6,
    reviews: 15,
    location: "Paris, France",
    duration: "3 mois",
    salary: "700–1000 TND/mois",
    type: "Hybrid",
    match: 78,
  },
  {
    id: 5,
    initials: "CT",
    title: "DevOps Engineer",
    company: "CloudTech",
    rating: 4.9,
    reviews: 27,
    location: "Remote",
    duration: "6 mois",
    salary: "800–1200 TND/mois",
    type: "Remote",
    match: 85,
  },
  {
    id: 6,
    initials: "DC",
    title: "Data Analyst",
    company: "DataCorp",
    rating: 4.4,
    reviews: 12,
    location: "Sfax, Tunisie",
    duration: "2 mois",
    salary: "450–650 TND/mois",
    type: "Remote",
    match: 72,
  },
];

export default function RecherchePage() {
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null);
  const [selectedDomain, setSelectedDomain] = useState<string | null>(null);
  const [selectedType, setSelectedType] = useState<string | null>(null);

  return (
    <div className="flex w-full min-h-screen bg-gray-50">
      {/* Sidebar de filtres */}
      <aside className="w-64 bg-white rounded-xl shadow-sm p-5 mr-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="font-semibold text-gray-800 text-lg">Filtres</h2>
          <button
            className="text-blue-600 text-sm"
            onClick={() => {
              setSelectedCountry(null);
              setSelectedDomain(null);
              setSelectedType(null);
            }}
          >
            Réinitialiser
          </button>
        </div>

        <div className="space-y-4">
          <FilterSection
            title="Pays"
            options={["Tunisie", "France", "Canada", "Germany"]}
            selected={selectedCountry}
            onChange={setSelectedCountry}
          />
          <FilterSection
            title="Domaine"
            options={["Web Dev", "Design", "DevOps", "Mobile Dev", "Data Science"]}
            selected={selectedDomain}
            onChange={setSelectedDomain}
          />
          <FilterSection
            title="Type"
            options={["Remote", "Hybrid", "On-site"]}
            selected={selectedType}
            onChange={setSelectedType}
          />
        </div>
      </aside>

      {/* Résultats */}
      <main className="flex-1">
        <h2 className="text-2xl font-semibold mb-6">
          RÉSULTATS <span className="text-gray-500 text-lg">(24 offres)</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {jobs.map((job) => (
            <div
              key={job.id}
              className="bg-white rounded-xl shadow-sm hover:shadow-md transition p-5 relative"
            >
              <div className="absolute top-3 right-3 bg-blue-600 text-white text-xs font-semibold px-2 py-1 rounded-full">
                {job.match}%
              </div>
              <div className="flex items-center justify-center w-10 h-10 bg-blue-100 text-blue-700 font-bold rounded-md mb-3">
                {job.initials}
              </div>
              <h3 className="font-semibold text-gray-800">{job.title}</h3>
              <p className="text-sm text-gray-500 mb-2">{job.company}</p>
              <div className="flex items-center mb-2 text-yellow-500">
                <FaStar className="mr-1" />
                <span className="text-sm text-gray-600">
                  {job.rating} ({job.reviews})
                </span>
              </div>
              <p className="text-sm text-blue-600 mb-1">{job.location}</p>
              <p className="text-sm text-gray-500">{job.duration}</p>
              <p className="text-sm text-green-600 font-semibold mt-2">
                {job.salary}
              </p>

              <div className="flex justify-between items-center mt-4">
                <button className="border border-gray-300 px-3 py-1 rounded-md text-sm hover:bg-gray-100">
                  Voir
                </button>
                <button className="bg-blue-600 text-white px-4 py-1 rounded-md text-sm hover:bg-blue-700">
                  Postuler
                </button>
                <FaRegBookmark className="text-gray-400 hover:text-blue-500 cursor-pointer" />
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex justify-center items-center space-x-3 mt-10">
          <button className="text-blue-600 text-sm">&lt; Précédent</button>
          <div className="flex space-x-2">
            {[1, 2, 3, 4].map((page) => (
              <button
                key={page}
                className={`w-8 h-8 rounded-full ${
                  page === 1
                    ? "bg-blue-600 text-white"
                    : "bg-white text-gray-600 border border-gray-300"
                }`}
              >
                {page}
              </button>
            ))}
          </div>
          <button className="text-blue-600 text-sm">Suivant &gt;</button>
        </div>
      </main>
    </div>
  );
}

function FilterSection({
  title,
  options,
  selected,
  onChange,
}: {
  title: string;
  options: string[];
  selected: string | null;
  onChange: (value: string | null) => void;
}) {
  return (
    <div>
      <h3 className="text-gray-800 font-medium mb-2">{title}</h3>
      <div className="space-y-1">
        {options.map((option) => (
          <label key={option} className="flex items-center space-x-2">
            <input
              type="radio"
              name={title}
              value={option}
              checked={selected === option}
              onChange={() => onChange(option)}
              className="text-blue-600 focus:ring-blue-500"
            />
            <span className="text-sm text-gray-600">{option}</span>
          </label>
        ))}
      </div>
    </div>
  );
}
