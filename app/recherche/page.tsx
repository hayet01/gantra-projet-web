"use client";

import { 
  LayoutDashboard, 
  Search, 
  FileText, 
  Map, 
  GraduationCap, 
  MessageSquare, 
  Settings, 
  LogOut, 
  Bell, 
  ChevronDown,
  Bookmark,
  MapPin,
  Clock,
  DollarSign,
  Calendar,
  Eye,
  TrendingUp,
  Lightbulb,
  ArrowRight
} from "lucide-react";
import Image from "next/image";
import { useState } from "react";

export default function Dashboard() {
  const [activeNav, setActiveNav] = useState("Dashboard");

  const navItems = [
    { id: "Dashboard", icon: LayoutDashboard, label: "Dashboard" },
    { id: "Recherche", icon: Search, label: "Recherche" },
    { id: "Applications", icon: FileText, label: "Applications" },
    { id: "Roadmaps", icon: Map, label: "Roadmaps", badge: true },
    { id: "Mentorship", icon: GraduationCap, label: "Mentorship", badge: true },
    { id: "Forum", icon: MessageSquare, label: "Forum" },
    { id: "Paramètres", icon: Settings, label: "Paramètres" },
  ];

  const recommendedOffers = [
    {
      id: 1,
      title: "Développeur Web Full Stack",
      company: "TechCorp",
      companyInitials: "TC",
      rating: 4.7,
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
      location: "Tunis, Tunisie",
      duration: "2 mois",
      salary: "$ 400-600 TND/mois",
      match: 75
    },
    {
      id: 3,
      title: "Data Scientist",
      company: "Datalnc",
      companyInitials: "DI",
      rating: 4.8,
      location: "Remote",
      duration: "4 mois",
      salary: "$ 600-900 TND/mois",
      match: 82
    }
  ];

  const upcomingMeetings = [
    {
      id: 1,
      title: "React Hooks - Advanced Tips",
      date: "20 Nov",
      time: "14h00",
      expert: "Sarah Chen",
      expertInitials: "SC"
    },
    {
      id: 2,
      title: "Career Talk - Tech Industry",
      date: "22 Nov",
      time: "16h00",
      expert: "John Developer",
      expertInitials: "JD"
    }
  ];

  const statistics = [
    { id: 1, label: "Offres vues", value: "45", icon: Eye, gradient: "from-blue-500 to-cyan-500" },
    { id: 2, label: "Candidatures", value: "8", icon: FileText, gradient: "from-blue-500 to-blue-500" },
    { id: 3, label: "Taux de succès", value: "37.5%", icon: TrendingUp, gradient: "from-orange-500 to-yellow-500" }
  ];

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
            <linearGradient id="half-fill">
              <stop offset="50%" stopColor="currentColor" />
              <stop offset="50%" stopColor="transparent" stopOpacity="1" />
            </linearGradient>
          </defs>
          <path fill="url(#half-fill)" d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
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

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
        {/* Logo */}
        <div className="p-6 flex items-center gap-2">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
            <span className="text-white font-bold text-lg">F</span>
          </div>
          <span className="font-bold text-xl text-gray-800">Forstek</span>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeNav === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveNav(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition-colors relative ${
                  isActive
                    ? "bg-blue-500 text-white"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
                {item.badge && (
                  <span className="ml-auto">
                    {item.id === "Roadmaps" ? (
                      <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                    ) : (
                      <span className="w-6 h-6 bg-gradient-to-br from-purple-400 to-blue-400 rounded-full"></span>
                    )}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Logout */}
        <div className="p-4 border-t border-gray-200">
          <button className="w-full flex items-center gap-3 px-4 py-3 text-red-500 hover:bg-red-50 rounded-lg transition-colors">
            <LogOut className="w-5 h-5" />
            <span className="font-medium">Déconnexion</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-8 py-4">
          <div className="flex items-center gap-4">
            {/* Search Bar */}
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Rechercher des offres, compétences, entreprises..."
                className="w-full pl-12 pr-4 py-3 bg-gray-100 rounded-lg border-none focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Notifications */}
            <div className="relative">
              <button className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <Bell className="w-6 h-6 text-gray-700" />
                <span className="absolute top-0 right-0 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                  3
                </span>
              </button>
            </div>

            {/* User Avatar */}
            <div className="flex items-center gap-2 cursor-pointer hover:bg-gray-100 rounded-lg px-2 py-1 transition-colors">
              <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-semibold">
                AB
              </div>
              <ChevronDown className="w-4 h-4 text-gray-600" />
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto px-8 py-6">
          {/* Welcome Section */}
          <div className="bg-white rounded-xl border border-gray-200 p-8 mb-6">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              Bienvenue Ahmed! 👋
            </h1>
            <p className="text-gray-600">
              Voici un aperçu de vos opportunités de stage
            </p>
          </div>

          {/* Profile Completion Card */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <h2 className="text-xl font-bold text-gray-800 mb-2">
                  Complétez votre profil
                </h2>
                <p className="text-gray-600 mb-4">
                  Ajoutez vos compétences et votre CV pour recevoir de meilleures recommandations
                </p>
                <button className="flex items-center gap-2 bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition-colors">
                  Compléter maintenant
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
              <div className="ml-8">
                <CircularProgress percentage={65} />
              </div>
            </div>
          </div>

          {/* Recommended Offers Section */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-blue-500" />
                <h2 className="text-xl font-bold text-blue-900">OFFRES RECOMMANDÉES</h2>
              </div>
              <button className="flex items-center gap-2 text-blue-500 hover:text-blue-600 font-medium">
                Voir tout
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {recommendedOffers.map((offer) => (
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
                  <p className="text-gray-600 mb-2">{offer.company}</p>

                  {/* Rating */}
                  <div className="flex items-center gap-1 mb-4">
                    {renderStars(offer.rating)}
                    <span className="text-sm text-gray-600 ml-1">{offer.rating}</span>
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
          </div>

          {/* Upcoming Meetings Section */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-500 rounded"></div>
                <h2 className="text-xl font-bold text-blue-900">PROCHAINS MEETINGS</h2>
              </div>
              <button className="flex items-center gap-2 text-blue-500 hover:text-blue-600 font-medium">
                Voir tout
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {upcomingMeetings.map((meeting) => (
                <div
                  key={meeting.id}
                  className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow relative overflow-hidden"
                >
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 to-purple-400"></div>
                  
                  <div className="flex items-start gap-4">
                    <div className="bg-blue-500 text-white px-4 py-2 rounded-lg text-center min-w-[70px]">
                      <div className="text-sm font-semibold">{meeting.date}</div>
                    </div>
                    
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-gray-800 mb-2">{meeting.title}</h3>
                      <div className="flex items-center gap-2 text-gray-600 mb-3">
                        <Calendar className="w-4 h-4" />
                        <span>{meeting.time}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center text-white text-xs font-semibold">
                          {meeting.expertInitials}
                        </div>
                        <span className="text-sm text-gray-600">
                          Expert: <span className="font-semibold">{meeting.expert}</span>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Statistics Section */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-2 h-2 bg-blue-500 rounded"></div>
              <h2 className="text-xl font-bold text-blue-900">STATISTIQUES</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {statistics.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={stat.id}
                    className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow relative overflow-hidden"
                  >
                    <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${stat.gradient}`}></div>
                    
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${stat.gradient} flex items-center justify-center`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <div className="text-3xl font-bold text-gray-800">{stat.value}</div>
                        <div className="text-sm text-gray-600">{stat.label}</div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
