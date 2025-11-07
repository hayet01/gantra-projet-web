"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";

export default function InscriptionPage() {
  const [step, setStep] = useState(1);
  const [role, setRole] = useState("Etudiant");

  const nextStep = () => setStep((prev) => Math.min(prev + 1, 3));
  const prevStep = () => setStep((prev) => Math.max(prev - 1, 1));

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#020617] relative overflow-hidden">
      {/* Fond géométrique */}
      <div className="absolute inset-0 bg-grid-slate-700/10 bg-[size:40px_40px]">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-600/10" />
      </div>

      {/* Bouton retour */}
      <div className="absolute top-4 left-4 flex items-center text-white text-sm hover:underline">
        <ArrowLeft className="w-4 h-4 mr-1" />
        <Link href="/home/page">Retour</Link>
      </div>

      {/* Titre */}
      <h1 className="text-3xl font-bold text-blue-500 mb-6 z-10">Forstek</h1>

      {/* Carte principale */}
      <div className="w-full max-w-lg bg-white/10 backdrop-blur-md p-8 rounded-2xl shadow-xl text-white relative z-10">
        <div className="flex flex-col items-center">
          <Sparkles className="w-6 h-6 text-blue-400 mb-2" />
          <h2 className="text-2xl font-semibold mb-1">Créer un compte</h2>
          <p className="text-gray-300 text-sm mb-6">
            Commencez votre parcours professionnel
          </p>
        </div>

        {/* Étapes */}
        <div className="flex items-center justify-center mb-8 space-x-4">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className={`w-8 h-8 flex items-center justify-center rounded-full text-sm font-medium ${
                step >= n ? "bg-blue-500 text-white" : "bg-gray-700 text-gray-400"
              }`}
            >
              {n}
            </div>
          ))}
        </div>

        {/* Étape 1 */}
        {step === 1 && (
          <div className="space-y-4">
            <div className="flex space-x-2">
              <input
                type="text"
                placeholder="Prénom"
                className="w-1/2 bg-gray-800 text-white px-3 py-2 rounded-lg focus:outline-none"
              />
              <input
                type="text"
                placeholder="Nom"
                className="w-1/2 bg-gray-800 text-white px-3 py-2 rounded-lg focus:outline-none"
              />
            </div>
            <input
              type="email"
              placeholder="Email"
              className="w-full bg-gray-800 text-white px-3 py-2 rounded-lg focus:outline-none"
            />
            <div className="flex space-x-2">
              <input
                type="password"
                placeholder="Mot de passe"
                className="w-1/2 bg-gray-800 text-white px-3 py-2 rounded-lg focus:outline-none"
              />
              <input
                type="password"
                placeholder="Confirmer MDP"
                className="w-1/2 bg-gray-800 text-white px-3 py-2 rounded-lg focus:outline-none"
              />
            </div>

            {/* Choix du rôle */}
            <div className="mt-4">
              <p className="text-sm mb-2">Je suis un(e) :</p>
              <div className="flex space-x-4">
                <button
                  onClick={() => setRole("Etudiant")}
                  className={`flex-1 p-4 border rounded-lg ${
                    role === "Etudiant"
                      ? "border-blue-500 bg-blue-600/20 text-white"
                      : "border-gray-600 text-gray-300"
                  }`}
                >
                  🎓 Étudiant
                  <p className="text-xs text-gray-400">Cherche un stage</p>
                </button>
                <button
                  onClick={() => setRole("Recruteur")}
                  className={`flex-1 p-4 border rounded-lg ${
                    role === "Recruteur"
                      ? "border-blue-500 bg-blue-600/20 text-white"
                      : "border-gray-600 text-gray-300"
                  }`}
                >
                  👔 Recruteur
                  <p className="text-xs text-gray-400">Recrute des stagiaires</p>
                </button>
              </div>
            </div>

            {/* Conditions */}
            <div className="flex items-center mt-4">
              <input type="checkbox" className="mr-2 accent-blue-500" />
              <span className="text-sm">
                J'accepte les{" "}
                <Link href="#" className="text-blue-400 hover:underline">
                  conditions d'usage
                </Link>
              </span>
            </div>
          </div>
        )}

        {/* Étape suivante */}
        <div className="mt-8 flex justify-between items-center">
          {step > 1 ? (
            <button
              onClick={prevStep}
              className="px-4 py-2 bg-gray-700 rounded-lg text-white hover:bg-gray-600 transition"
            >
              Retour
            </button>
          ) : (
            <div />
          )}
          {step < 3 ? (
            <button
              onClick={nextStep}
              className="px-4 py-2 bg-blue-600 rounded-lg text-white hover:bg-blue-500 transition flex items-center"
            >
              Créer mon compte <ArrowRight className="ml-2 w-4 h-4" />
            </button>
          ) : (
            <Link
              href="/login"
              className="px-4 py-2 bg-blue-600 rounded-lg text-white hover:bg-blue-500 transition"
            >
              Terminer
            </Link>
          )}
        </div>

        {/* Lien de connexion */}
        <p className="text-center text-gray-400 text-sm mt-4">
          Déjà inscrit ?{" "}
          <Link href="/connexion" className="text-blue-400 hover:underline">
            Se connecter
          </Link>
        </p>
      </div>
    </div>
  );
}
