// pages/index.js
import Image from 'next/image';
import Link from "next/link"; 
import TestimonialsSection from "./TestimonialsSection";


export default function Home() {
  return (
    <div className="min-h-screen bg-[#0B0C1D] text-white flex flex-col">
      {/* Navbar */}
      <nav className= "flex justify-between items-center p-6  border-b border-white/20 hadow-mdshadow-[#6366F1]/10">
        <div className="flex justify-between items-center p-6 bg-[#0B0C1D] shadow-[0_4px_20px_rgba(59,130,246,0.2)]">
          <Image src="/logo.jpg" alt="Forstek" width={40} height={40} />
          <span className="font-bold text-xl text-blue-500">Forstek</span>
        </div>
        <div className="flex space-x-6">
          <a href="#fonctionalités" className="hover:text-blue-500">Fonctionnalités</a>
          <a href="#omment ça fonctionne" className="hover:text-blue-500">Comment ça marche</a>
          <a href="#témoinganes" className="hover:text-blue-500">Témoignages</a>
        </div>
        <div className="flex space-x-4">
          <Link href="/connexion">
        <button className="px-4 py-2 border border-white rounded hover:bg-blue-500 transition">
          Connexion
        </button>
      </Link>
      <Link href="/inscription">
          <button className="px-4 py-2 bg-blue-500 rounded hover:bg-blue-600">Commencer</button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="flex flex-col md:flex-row items-center justify-between px-6 md:px-20 mt-10">
        {/* Texte */}
        <div className="md:w-1/2 space-y-6">
          <p className="bg-gray-800 px-3 py-1 rounded inline-block text-sm">
            Plateforme #1 pour les étudiants tunisiens
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-blue-500">
            Trouvez votre <span className="text-white">stage</span>
          </h1>
          <p className="text-gray-300">
            Connectez-vous avec des opportunités de stages. Développez vos compétences, trouvez des mentors et lancez votre carrière.
          </p>
          <div className="flex space-x-4">
            <button className="px-6 py-3 bg-blue-500 rounded hover:bg-blue-600">
              Commencer gratuitement
            </button>
            <button className="px-6 py-3 border border-white rounded hover:bg-gray-700">
              En savoir plus
            </button>
          </div>

          {/* Stats */}
          <div className="flex space-x-8 mt-6">
            <div>
              <h2 className="text-2xl font-bold text-blue-500">500+</h2>
              <p className="text-gray-300">Stages disponibles</p>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-blue-500">2,000+</h2>
              <p className="text-gray-300">Étudiants actifs</p>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-blue-500">95%</h2>
              <p className="text-gray-300">Taux de satisfaction</p>
            </div>
          </div>
        </div>

        {/* Image */}
        <div className="md:w-1/2 mt-10 md:mt-0">
          <Image 
            src="/imghome.png" 
            alt="Étudiants" 
            width={600} 
            height={400} 
            className="className=rounded-lg shadow-lg transition-transform duration-500 hover:scale-105"
          />
        </div>
      </main> 
      {/* Section Fonctionnalités */}
<section id="fonctionalités" className="mt-24 px-6 md:px-20 text-center">
  <p className="bg-gray-800 px-3 py-1 rounded inline-block text-sm mb-4">
    Fonctionnalités puissantes
  </p>
  <h2 className="text-3xl md:text-4xl font-bold mb-4">
    Tout ce dont vous avez besoin <span className="text-blue-500">pour réussir</span>
  </h2>
  <p className="text-gray-400 mb-12">
    Une plateforme complète pour trouver, postuler et décrocher votre stage idéal
  </p>

  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
    {/* Opportunités Variées */}
    <div className="bg-gradient-to-b from-[#141527] to-[#0B0C1D] p-8 rounded-xlshadow-md border border-white/20 hover:border-white/40 transition-all duration-200 hover:-translate-y-1">
      <div className="text-3xl mb-4 text-blue-500">🌐</div>
      <h3 className="text-xl font-semibold mb-2">Opportunités Variées</h3>
      <p className="text-gray-400">
        Accédez à des centaines d'opportunités de stages adaptées à vos compétences.
      </p>
    </div>

    {/* Mentorat Personnel */}
    <div className="bg-gradient-to-b from-[#141527] to-[#0B0C1D] p-8 rounded-xl shadow-md border border-white/20 hover:border-white/40 transition-all duration-200 hover:-translate-y-1">
      <div className="text-3xl mb-4 text-purple-500">👨‍🏫</div>
      <h3 className="text-xl font-semibold mb-2">Mentorat Personnel</h3>
      <p className="text-gray-400">
        Connectez-vous avec des mentors expérimentés pour guider votre parcours professionnel.
      </p>
      <a href="#" className="text-blue-400 mt-2 inline-block hover:underline">
        En savoir plus
      </a>
    </div>

    {/* Roadmaps de Compétences */}
    <div className="bg-gradient-to-b from-[#141527] to-[#0B0C1D] p-8 rounded-xl shadow-md border border-white/20 hover:border-white/40 transition-all duration-200 hover:-translate-y-1">
      <div className="text-3xl mb-4 text-cyan-400">📘</div>
      <h3 className="text-xl font-semibold mb-2">Roadmaps de Compétences</h3>
      <p className="text-gray-400">
        Suivez des parcours d'apprentissage personnalisés pour développer vos compétences.
      </p>
    </div>

    {/* Forum Communautaire */}
    <div className="bg-gradient-to-b from-[#141527] to-[#0B0C1D] p-8 rounded-xl shadow-md border border-white/20 hover:border-white/40 transition-all duration-200 hover:-translate-y-1">
      <div className="text-3xl mb-4 text-red-500">💬</div>
      <h3 className="text-xl font-semibold mb-2">Forum Communautaire</h3>
      <p className="text-gray-400">
        Échangez avec d'autres étudiants et partagez vos expériences.
      </p>
    </div>

    {/* Suivi des Candidatures */}
    <div className="bg-gradient-to-b from-[#141527] to-[#0B0C1D] p-8 rounded-xl shadow-md border border-white/20 hover:border-white/40 transition-all duration-200 hover:-translate-y-1">
      <div className="text-3xl mb-4 text-orange-400">📈</div>
      <h3 className="text-xl font-semibold mb-2">Suivi des Candidatures</h3>
      <p className="text-gray-400">
        Gérez toutes vos candidatures en un seul endroit avec des statistiques détaillées.
      </p>
    </div>

    {/* Certifications */}
    <div className="bg-gradient-to-b from-[#141527] to-[#0B0C1D] p-8 rounded-xl shadow-md border border-white/20 hover:border-white/40 transition-all duration-200 hover:-translate-y-1">
      <div className="text-3xl mb-4 text-green-500">🎓</div>
      <h3 className="text-xl font-semibold mb-2">Certifications</h3>
      <p className="text-gray-400">
        Obtenez des certifications reconnues pour valoriser votre profil.
      </p>
    </div>
  </div>
</section> 
{/* Section Comment ça fonctionne */}
<section id="omment ça fonctionne" className="mt-24 px-6 md:px-20 text-center">
  <h2 className="text-3xl md:text-4xl font-bold mb-4">
    Comment ça <span className="text-blue-500">fonctionne ?</span>
  </h2>
  <p className="text-gray-400 mb-12">
    Trouvez votre stage en 4 étapes simples
  </p>

  <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
    {/* Étape 1 */}
    <div className="bg-gradient-to-b from-[#141527] to-[#0B0C1D] p-8 rounded-xl shadow-md hover:shadow-blue-500/20 transition">
      <h3 className="text-4xl font-bold text-blue-600 mb-3">01</h3>
      <h4 className="text-lg font-semibold mb-2">Créez votre profil</h4>
      <p className="text-gray-400">
        Inscrivez-vous gratuitement et complétez votre profil en quelques minutes.
      </p>
    </div>

    {/* Étape 2 */}
    <div className="bg-gradient-to-b from-[#141527] to-[#0B0C1D] p-8 rounded-xl shadow-md hover:shadow-blue-500/20 transition">
      <h3 className="text-4xl font-bold text-blue-600 mb-3">02</h3>
      <h4 className="text-lg font-semibold mb-2">Explorez les offres</h4>
      <p className="text-gray-400">
        Parcourez des centaines de stages filtrés selon vos préférences.
      </p>
    </div>

    {/* Étape 3 */}
    <div className="bg-gradient-to-b from-[#141527] to-[#0B0C1D] p-8 rounded-xl shadow-md hover:shadow-blue-500/20 transition">
      <h3 className="text-4xl font-bold text-blue-600 mb-3">03</h3>
      <h4 className="text-lg font-semibold mb-2">Postulez facilement</h4>
      <p className="text-gray-400">
        Candidatez en un clic et suivez l'état de vos candidatures.
      </p>
    </div>

    {/* Étape 4 */}
    <div className="bg-gradient-to-b from-[#141527] to-[#0B0C1D] p-8 rounded-xl shadow-md hover:shadow-blue-500/20 transition">
      <h3 className="text-4xl font-bold text-blue-600 mb-3">04</h3>
      <h4 className="text-lg font-semibold mb-2">Décrochez votre stage</h4>
      <p className="text-gray-400">
        Préparez-vous avec nos ressources et décrochez le stage parfait.
      </p>
    </div>
  </div>
</section>  

 <section id='témoinganes'>
    <main>
      
      <TestimonialsSection />
    </main>
  </section>



 
  



{/* Footer */}
<footer className="mt-24 py-10 text-center border-t border-gray-800 text-gray-400">
  <p>
    © 2025 <span className="text-blue-500 font-semibold">Forstek</span>. Tous droits réservés.
  </p>
</footer>

    </div>
  )
}
