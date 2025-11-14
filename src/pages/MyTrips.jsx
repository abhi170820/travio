import React, { useState } from "react";
import TripCard from "../components/TripCard";
import { FiPlus } from "react-icons/fi";
import { Link } from "react-router-dom";

const MyTrips = () => {
  const [activeTab, setActiveTab] = useState("upcoming");

  const upcomingTrips = [
    {
      destination: "Bali, Indonesia",
      dates: "Mar 15-22, 2024",
      budget: "$800-1200",
      interests: ["Beach", "Culture", "Yoga", "Photography"],
      hostName: "You",
      image:
        "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&auto=format&fit=crop",
    },
  ];

  const draftTrips = [
    {
      destination: "Amsterdam, Netherlands",
      dates: "TBD",
      budget: "$1000-1500",
      interests: ["Culture", "Cycling", "Art"],
      hostName: "You",
      image:
        "https://images.unsplash.com/photo-1534351590666-13e3e96b5017?w=800&auto=format&fit=crop",
    },
  ];

  const pastTrips = [
    {
      destination: "Barcelona, Spain",
      dates: "Jan 10-17, 2024",
      budget: "$900-1300",
      interests: ["Food", "Architecture", "Beach", "Nightlife"],
      hostName: "You",
      image:
        "https://images.unsplash.com/photo-1583422409516-2895a77efded?w=800&auto=format&fit=crop",
    },
  ];

  const renderTrips = (trips, emptyMessage) => {
    if (trips.length === 0) {
      return (
        <div className="text-center py-12">
          <p className="text-gray-500 mb-4">{emptyMessage}</p>
          {activeTab === "upcoming" && (
            <Link to="/createtrip">
              <button className="inline-flex items-center rounded-full border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2">
                Create Your First Trip
              </button>
            </Link>
          )}
        </div>
      );
    }

    return (
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {trips.map((trip, index) => (
          <TripCard key={index} {...trip} />
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-8">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-1">
              My Trips
            </h1>
            <p className="text-gray-500 text-base sm:text-lg">
              Manage your adventures and travel plans
            </p>
          </div>
          <div className="flex justify-start sm:justify-end">
            <Link to="/createtrip">
              <button className="inline-flex items-center rounded-full bg-blue-600 px-4 py-2 text-sm sm:text-base font-semibold text-white shadow-md hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2">
                <FiPlus className="mr-2 h-5 w-5" />
                Create Trip
              </button>
            </Link>
          </div>
        </div>

        {/* Tabs */}
        <div className="w-full mb-6 flex justify-center sm:justify-start">
          <div className="w-full max-w-md">
            <div className="grid grid-cols-3 rounded-full bg-gray-100 p-1 text-sm sm:text-base">
              {["upcoming", "drafts", "past"].map((tab) => {
                const isActive = activeTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className={
                      "px-3 py-2 rounded-full font-medium capitalize transition-all " +
                      (isActive
                        ? "bg-white shadow text-gray-900"
                        : "text-gray-500 hover:text-gray-900")
                    }
                  >
                    {tab}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Tab Content */}
        <div className="mt-4">
          {activeTab === "upcoming" &&
            renderTrips(upcomingTrips, "No upcoming trips yet")}
          {activeTab === "drafts" &&
            renderTrips(draftTrips, "No draft trips")}
          {activeTab === "past" &&
            renderTrips(pastTrips, "No past trips")}
        </div>
      </main>

      
    </div>
  );
};

export default MyTrips;
