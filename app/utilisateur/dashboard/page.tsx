"use client";

import { ArrowRight } from "lucide-react";

export default function DashboardPage() {
  const offres = [
    {
      id: 1,
      code: "TC",
      titre: "Développeur Web Full Stack",
      entreprise: "TechCorp",
      note: 4.7,
      lieu: "Remote",
      duree: "3 mois",
      salaire: "500-800 TND/mois",
      compatibilite: 89,
      couleur: "from-blue-500 to-indigo-500",
    },
    {
      id: 2,
      code: "SA",
      titre: "Designer UI/UX",
      entreprise: "StudioABC",
      note: 4.5,
      lieu: "Tunis, Tunisie",
      duree: "2 mois",
      salaire: "400-600 TND/mois",
      compatibilite: 75,
      couleur: "from-indigo-500 to-cyan-500",
    },
    {
      id: 3,
      code: "DI",
      titre: "Data Scientist",
      entreprise: "DataInc",
      note: 4.8,
      lieu: "Remote",
      duree: "4 mois",
      salaire: "600-900 TND/mois",
      compatibilite: 82,
      couleur: "from-blue-500 to-cyan-500",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Bienvenue */}
      <section className="bg-white p-6 rounded-2xl shadow-sm border-t-4 border-t-blue-600">
        <h1 className="text-2xl font-semibold text-gray-800">
          Bienvenue! 👋
        </h1>
        <p className="text-gray-500 mt-1">
          Voici un aperçu de vos opportunités de stage
        </p>
      </section>

      {/* Profil */}
      <section className="bg-white p-6 rounded-2xl shadow-sm border-t-4 border-t-cyan-500 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-gray-800">
            Complétez votre profil
          </h2>
          <p className="text-gray-500 text-sm mt-1">
            Ajoutez vos compétences et votre CV pour recevoir de meilleures recommandations
          </p>
          <button className="mt-3 flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition">
            Compléter maintenant <ArrowRight size={16} />
          </button>
        </div>

        <div className="relative flex items-center justify-center">
          <svg className="w-20 h-20">
            <circle
              className="text-gray-200"
              strokeWidth="6"
              stroke="currentColor"
              fill="transparent"
              r="30"
              cx="40"
              cy="40"
            />
            <circle
              className="text-blue-600"
              strokeWidth="6"
              strokeDasharray="188"
              strokeDashoffset="66"
              strokeLinecap="round"
              stroke="currentColor"
              fill="transparent"
              r="30"
              cx="40"
              cy="40"
            />
          </svg>
          <span className="absolute text-lg font-semibold text-blue-600">65%</span>
        </div>
      </section>

      {/* Offres recommandées */}
      <section>
        <h2 className="text-xl font-semibold text-blue-700 mb-4 flex items-center gap-2">
          <span>💼</span> OFFRES RECOMMANDÉES
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {offres.map((offre) => (
            <div
              key={offre.id}
              className="bg-white p-6 rounded-2xl shadow-sm border-t-4 border-t-transparent hover:shadow-md transition relative"
              style={{
                borderImage: `linear-gradient(to right, var(--tw-gradient-stops)) 1`,
                borderImageSlice: 1,
              }}
            >
              <div
                className={`absolute top-0 left-0 w-full h-1 rounded-t-2xl bg-gradient-to-r ${offre.couleur}`}
              />
              {/* En-tête */}
              <div className="flex justify-between items-start">
                <div className="bg-blue-600 text-white font-semibold rounded-lg px-3 py-1">
                  {offre.code}
                </div>
                <div className="relative flex items-center justify-center">
                  <svg className="w-12 h-12">
                    <circle
                      className="text-gray-200"
                      strokeWidth="5"
                      stroke="currentColor"
                      fill="transparent"
                      r="18"
                      cx="24"
                      cy="24"
                    />
                    <circle
                      className="text-blue-600"
                      strokeWidth="5"
                      strokeDasharray="113"
                      strokeDashoffset={113 - (offre.compatibilite / 100) * 113}
                      strokeLinecap="round"
                      stroke="currentColor"
                      fill="transparent"
                      r="18"
                      cx="24"
                      cy="24"
                    />
                  </svg>
                  <span className="absolute text-xs font-semibold text-blue-600">
                    {offre.compatibilite}%
                  </span>
                </div>
              </div>

              {/* Infos */}
              <h3 className="font-semibold text-gray-800 mt-4">{offre.titre}</h3>
              <p className="text-gray-500 text-sm">{offre.entreprise}</p>

              <div className="flex items-center mt-2">
                <span className="text-yellow-400">★★★★★</span>
                <span className="text-gray-500 text-sm ml-2">{offre.note}</span>
              </div>

              <div className="flex flex-wrap gap-2 mt-3 text-sm">
                <span className="px-2 py-1 bg-blue-50 text-blue-600 rounded-full">
                  📍 {offre.lieu}
                </span>
                <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded-full">
                  ⏳ {offre.duree}
                </span>
                <span className="px-2 py-1 bg-green-50 text-green-600 rounded-full">
                  💰 {offre.salaire}
                </span>
              </div>

              <div className="mt-5 flex gap-3">
                <button className="flex-1 border border-gray-300 text-gray-700 py-2 rounded-lg hover:bg-gray-100 transition">
                  Voir
                </button>
                <button className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
                  Postuler
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
