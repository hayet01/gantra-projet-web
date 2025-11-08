"use client";

import { useState } from "react";
import { MapPin, Clock, Calendar, FileText, ChevronDown, Check, X, Hourglass, ChevronLeft, ChevronRight } from "lucide-react";

type ApplicationStatus = "accepted" | "pending" | "rejected";

interface Application {
  id: number;
  jobTitle: string;
  company: string;
  companyInitials: string;
  status: ApplicationStatus;
  location: string;
  duration: string;
  appliedDate: string;
  feedback?: string;
}

export default function Applications() {
  const [selectedStatus, setSelectedStatus] = useState<string>("all");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const applications: Application[] = [
    {
      id: 1,
      jobTitle: "Dev Web",
      company: "TechCorp",
      companyInitials: "TC",
      status: "accepted",
      location: "Remote",
      duration: "3 mois",
      appliedDate: "10 Nov"
    },
    {
      id: 2,
      jobTitle: "Designer UI/UX",
      company: "StudioABC",
      companyInitials: "SA",
      status: "pending",
      location: "Tunis",
      duration: "2 mois",
      appliedDate: "12 Nov"
    },
    {
      id: 3,
      jobTitle: "Backend Dev",
      company: "StartupDEF",
      companyInitials: "SD",
      status: "pending",
      location: "Remote",
      duration: "1 mois",
      appliedDate: "8 Nov"
    },
    {
      id: 4,
      jobTitle: "Data Scientist",
      company: "DataInc",
      companyInitials: "DI",
      status: "rejected",
      location: "Sfax",
      duration: "4 mois",
      appliedDate: "5 Nov",
      feedback: "Profil intéressant mais nous recherchons quelqu'un avec plus d'expérience en ML"
    },
    {
      id: 5,
      jobTitle: "Frontend Developer",
      company: "WebStudio",
      companyInitials: "WS",
      status: "pending",
      location: "Tunis",
      duration: "2 mois",
      appliedDate: "15 Nov"
    },
    {
      id: 6,
      jobTitle: "Full Stack Developer",
      company: "CodeLab",
      companyInitials: "CL",
      status: "accepted",
      location: "Remote",
      duration: "6 mois",
      appliedDate: "3 Nov"
    },
    {
      id: 7,
      jobTitle: "Mobile Developer",
      company: "AppTech",
      companyInitials: "AT",
      status: "pending",
      location: "Sousse",
      duration: "3 mois",
      appliedDate: "18 Nov"
    },
    {
      id: 8,
      jobTitle: "DevOps Engineer",
      company: "CloudSys",
      companyInitials: "CS",
      status: "rejected",
      location: "Remote",
      duration: "4 mois",
      appliedDate: "1 Nov",
      feedback: "Nous avons choisi un candidat avec plus d'expérience dans notre stack technique"
    }
  ];

  const statistics = {
    total: applications.length,
    accepted: applications.filter(app => app.status === "accepted").length,
    pending: applications.filter(app => app.status === "pending").length,
    rejected: applications.filter(app => app.status === "rejected").length
  };

  const filteredApplications = selectedStatus === "all" 
    ? applications 
    : applications.filter(app => app.status === selectedStatus);

  const totalPages = Math.ceil(filteredApplications.length / itemsPerPage);
  const paginatedApplications = filteredApplications.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const getStatusConfig = (status: ApplicationStatus) => {
    switch (status) {
      case "accepted":
        return {
          label: "ACCEPTED",
          icon: Check,
          bgColor: "bg-green-500",
          borderColor: "border-green-500",
          textColor: "text-green-500",
          badgeColor: "bg-green-500"
        };
      case "pending":
        return {
          label: "PENDING",
          icon: Hourglass,
          bgColor: "bg-orange-500",
          borderColor: "border-orange-500",
          textColor: "text-orange-500",
          badgeColor: "bg-orange-500"
        };
      case "rejected":
        return {
          label: "REJECTED",
          icon: X,
          bgColor: "bg-red-500",
          borderColor: "border-red-500",
          textColor: "text-red-500",
          badgeColor: "bg-red-500"
        };
    }
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div>
        <h1 className="text-4xl font-bold text-blue-900 mb-2">MES CANDIDATURES</h1>
        <div className="h-1 w-32 bg-blue-500 rounded"></div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        {/* Total */}
        <div className="bg-white rounded-lg shadow-md p-6 border-t-4 border-blue-500">
          <div className="text-3xl font-bold text-blue-500 mb-1">{statistics.total}</div>
          <div className="text-sm text-gray-600">Total</div>
        </div>

        {/* Acceptées */}
        <div className="bg-white rounded-lg shadow-md p-6 border-t-4 border-green-500">
          <div className="text-3xl font-bold text-green-500 mb-1">{statistics.accepted}</div>
          <div className="text-sm text-gray-600 flex items-center gap-1">
            Acceptées <Check className="w-4 h-4 text-green-500" />
          </div>
        </div>

        {/* En attente */}
        <div className="bg-white rounded-lg shadow-md p-6 border-t-4 border-orange-500">
          <div className="text-3xl font-bold text-orange-500 mb-1">{statistics.pending}</div>
          <div className="text-sm text-gray-600 flex items-center gap-1">
            En attente <Hourglass className="w-4 h-4 text-orange-500" />
          </div>
        </div>

        {/* Rejetées */}
        <div className="bg-white rounded-lg shadow-md p-6 border-t-4 border-red-500">
          <div className="text-3xl font-bold text-red-500 mb-1">{statistics.rejected}</div>
          <div className="text-sm text-gray-600 flex items-center gap-1">
            Rejetées <X className="w-4 h-4 text-red-500" />
          </div>
        </div>
      </div>

      {/* Filter and Applications List */}
      <div className="flex items-center justify-between mb-4">
        <div></div>
        {/* Filter Dropdown */}
        <div className="relative">
          <select
            value={selectedStatus}
            onChange={(e) => {
              setSelectedStatus(e.target.value);
              setCurrentPage(1);
            }}
            className="appearance-none bg-gray-100 border border-gray-300 rounded-lg px-4 py-2 pr-10 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">Tous les statuts</option>
            <option value="accepted">Acceptées</option>
            <option value="pending">En attente</option>
            <option value="rejected">Rejetées</option>
          </select>
          <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
        </div>
      </div>

      {/* Applications List */}
      <div className="space-y-4">
        {paginatedApplications.map((application) => {
          const statusConfig = getStatusConfig(application.status);
          const StatusIcon = statusConfig.icon;

          return (
            <div
              key={application.id}
              className="bg-white rounded-lg shadow-md border-t-4 relative overflow-hidden"
              style={{ borderTopColor: application.status === "accepted" ? "#10b981" : application.status === "pending" ? "#f97316" : "#ef4444" }}
            >
              <div className="p-6">
                <div className="flex items-start gap-4">
                  {/* Company Avatar */}
                  <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white font-semibold flex-shrink-0">
                    {application.companyInitials}
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="text-lg font-bold text-gray-800 mb-1">{application.jobTitle}</h3>
                        <p className="text-gray-600 text-sm">{application.company}</p>
                      </div>
                      {/* Status Badge */}
                      <div className={`${statusConfig.badgeColor} text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 flex-shrink-0 ml-4`}>
                        <StatusIcon className="w-3 h-3" />
                        {statusConfig.label}
                      </div>
                    </div>

                    {/* Details */}
                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-4">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        <span>{application.location}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>{application.duration}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        <span>Postulé: {application.appliedDate}</span>
                      </div>
                    </div>

                    {/* Feedback for Rejected Applications */}
                    {application.status === "rejected" && application.feedback && (
                      <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
                        <p className="text-sm font-semibold text-red-700 mb-1">Feedback:</p>
                        <p className="text-sm text-red-600">{application.feedback}</p>
                      </div>
                    )}

                    {/* Action Buttons */}
                    <div className="flex items-center gap-2 flex-wrap">
                      <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm font-medium">
                        Voir Détails
                      </button>
                      <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm font-medium flex items-center gap-1">
                        <FileText className="w-4 h-4" />
                        Lettre de motivation
                      </button>
                      {application.status === "pending" && (
                        <button className="px-4 py-2 bg-red-50 text-red-600 border border-red-200 rounded-lg hover:bg-red-100 transition-colors text-sm font-medium">
                          Retirer
                        </button>
                      )}
                      {application.status === "rejected" && (
                        <button className="px-4 py-2 bg-gray-100 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-200 transition-colors text-sm font-medium">
                          Supprimer
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 mt-6">
          <button
            onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
            disabled={currentPage === 1}
            className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1 text-sm"
          >
            <ChevronLeft className="w-4 h-4" />
            Précédent
          </button>
          
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`px-4 py-2 rounded-lg text-sm font-medium ${
                currentPage === page
                  ? "bg-blue-500 text-white"
                  : "bg-white border border-gray-300 text-gray-700 hover:bg-gray-50"
              }`}
            >
              {page}
            </button>
          ))}
          
          <button
            onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
            disabled={currentPage === totalPages}
            className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1 text-sm"
          >
            Suivant
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
