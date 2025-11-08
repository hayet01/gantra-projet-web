// app/utilisateur/layout.tsx
"use client";

import "../globals.css";
import Link from "next/link";
import { Bell, Search } from "lucide-react";
import { usePathname } from "next/navigation";

export default function UtilisateurLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="flex bg-[#f8faff] min-h-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 p-4 font-bold text-xl text-blue-600">
            <img src="/logo.jpg" alt="logo" className="w-8 h-8 rounded-full" />
            Forstek
          </div>

          <nav className="flex flex-col mt-4">
            <Link href="/utilisateur/dashboard" className={`px-6 py-3 ${pathname === "/utilisateur/dashboard" ? "bg-blue-600 text-white" : "text-gray-700 hover:bg-blue-100"}`}>Dashboard</Link>
            <Link href="/utilisateur/recherche" className={`px-6 py-3 ${pathname === "/utilisateur/recherche" ? "bg-blue-600 text-white" : "text-gray-700 hover:bg-blue-100"}`}>Recherche</Link>
            <Link href="/utilisateur/mentorship" className="px-6 py-3 text-gray-700 hover:bg-blue-100">mentorship</Link>
            <Link href="/utilisateur/roadmap" className="px-6 py-3 text-gray-700 hover:bg-blue-100">roadmap</Link>
           

            <Link href="/utilisateur/forum" className="px-6 py-3 text-gray-700 hover:bg-blue-100">Forum</Link>
            <Link href="/utilisateur/parametres" className="px-6 py-3 text-gray-700 hover:bg-blue-100">Paramètres</Link>
          </nav>
        </div>

        <Link href="/connexion" className="text-red-500 px-6 py-4 border-t border-gray-200 hover:bg-red-50">
          Déconnexion
        </Link>
      </aside>

      {/* Main content (header commun + children spécifiques) */}
      <main className="flex-1 p-6 overflow-y-auto">
        <header className="flex justify-between items-center mb-8">
          <div className="relative w-[60%]">
            <Search className="absolute top-2.5 left-3 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Rechercher des offres, compétences, entreprises..."
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-4">
            <button className="relative">
              <Bell className="w-6 h-6 text-gray-600" />
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">3</span>
            </button>

            
          </div>
        </header>

        {/* Contenu spécifique à la route utilisateur (dashboard, recherche, etc.) */}
        {children}
      </main>
    </div>
  );
}
