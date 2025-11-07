"use client";
import { Star } from "lucide-react";

export default function TestimonialsSection() {
  const testimonials = [
    {
      id: 1,
      text: "Grâce à Forstek, j'ai décroché un stage chez Google. La plateforme est intuitive et les ressources sont excellentes !",
      author: "Amira Ben Salem",
      initials: "ABS",
      role: "Étudiante en Informatique",
    },
    {
      id: 2,
      text: "Le système de mentorat m'a énormément aidé à préparer mes entretiens. Je recommande vivement Forstek !",
      author: "Mohamed Trabelsi",
      initials: "MT",
      role: "Étudiant en Marketing",
    },
    {
      id: 3,
      text: "Interface moderne, processus simple et des opportunités incroyables. Forstek a changé ma recherche de stage.",
      author: "Salma Khediri",
      initials: "SK",
      role: "Étudiante en Design",
    },
  ];

  return (
    <section className="py-24 bg-[#0B0C1D] text-white relative overflow-hidden">
      {/* Fond avec effet grille futuriste */}
      <div className="absolute inset-0 bg-[url('/grid-bg.svg')] opacity-10 pointer-events-none"></div>

      <div className="relative max-w-6xl mx-auto text-center px-6">
        <h2 className="text-4xl font-bold mb-16 text-white">
          Ce que disent nos utilisateurs
        </h2>

        <div className="grid md:grid-cols-3 gap-10">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="bg-[#111221] rounded-3xl p-8 shadow-[0_8px_30px_rgba(59,130,246,0.1)] border border-white/10 hover:border-blue-500/40 hover:shadow-[0_8px_30px_rgba(59,130,246,0.3)] transition-all duration-300"
            >
              {/* Étoiles */}
              <div className="flex justify-start mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 text-yellow-400 fill-yellow-400"
                  />
                ))}
              </div>

              {/* Texte du témoignage */}
              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                “{t.text}”
              </p>

              {/* Auteur */}
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-blue-600 flex items-center justify-center font-bold text-white text-sm">
                  {t.initials}
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-white">{t.author}</h4>
                  <p className="text-gray-400 text-sm">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
