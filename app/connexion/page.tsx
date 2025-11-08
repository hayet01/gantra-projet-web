"use client";

import { useState } from "react";
import { ArrowRight, ArrowLeft, Linkedin, Mail } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function ConnexionPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleSubmit = (e) => {
    e.preventDefault();

    // 👉 Simulation d'une connexion réussie
    localStorage.setItem("isLoggedIn", "true");

    // Redirige vers la page utilisateur
    router.push("/utilisateur");
  };

  return (
    <div className="min-h-screen bg-[#0a0f1f] flex flex-col items-center justify-center relative overflow-hidden">
      {/* Bouton retour */}
      <Link
        href="/home"
        className="absolute top-4 left-4 text-gray-300 hover:text-white flex items-center gap-2 cursor-pointer"
      >
        <ArrowLeft size={18} />
        <span>Retour</span>
      </Link>

      {/* Carte de connexion */}
      <div className="bg-white/10 backdrop-blur-md p-8 rounded-2xl shadow-lg w-[90%] max-w-md border border-white/10">
        <h2 className="text-2xl font-semibold text-center text-blue-400 mb-2 flex items-center justify-center gap-2">
          🔒 Connexion
        </h2>
        <p className="text-gray-400 text-center mb-6">
          Accédez à vos opportunités de stage
        </p>

        {/* ✅ onSubmit ajouté ici */}
        <form className="flex flex-col space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="block text-gray-300 mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ahmed@example.com"
              className="w-full px-4 py-2 rounded-lg bg-white/20 text-white placeholder-gray-400 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-gray-300 mb-1">Mot de passe</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="********"
              className="w-full px-4 py-2 rounded-lg bg-white/20 text-white placeholder-gray-400 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex justify-between text-sm text-gray-400">
            <label className="flex items-center space-x-2">
              <input type="checkbox" className="accent-blue-500" />
              <span>Se souvenir de moi</span>
            </label>
            <a href="#" className="text-blue-400 hover:underline">
              Oublié mot de passe ?
            </a>
          </div>

          <button
            type="submit"
            className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition"
          >
            Continuer <ArrowRight size={18} />
          </button>
        </form>

        <p className="text-center text-gray-400 text-sm mt-4">
          Pas de compte ?{" "}
          <a href="/inscription" className="text-blue-400 hover:underline">
            Créer un compte
          </a>
        </p>

        <div className="flex items-center my-4">
          <div className="flex-grow border-t border-gray-600"></div>
          <span className="mx-2 text-gray-400 text-sm">Ou continuer avec</span>
          <div className="flex-grow border-t border-gray-600"></div>
        </div>

        <div className="flex gap-4 justify-center">
          <button className="flex items-center gap-2 border border-gray-400 px-4 py-2 rounded-lg bg-white/10 text-white hover:bg-white/20 transition">
            <Mail size={16} /> Google
          </button>
          <button className="flex items-center gap-2 border border-gray-400 px-4 py-2 rounded-lg bg-white/10 text-white hover:bg-white/20 transition">
            <Linkedin size={16} /> LinkedIn
          </button>
        </div>
      </div>
    </div>
  );
}
