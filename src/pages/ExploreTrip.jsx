import TripCard from "../components/TripCard";
import { useState } from "react";
import { FiSearch, FiSliders } from "react-icons/fi";

const ExploreTripPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilters, setSelectedFilters] = useState([]);

  const filters = [
    "Beach",
    "Adventure",
    "Culture",
    "Food",
    "Budget",
    "Luxury",
    "Solo",
    "Group",
  ];

  const trips = [
    {
      destination: "Santorini, Greece",
      dates: "Jun 10-17, 2024",
      budget: "$1200-1600",
      interests: ["Beach", "Culture", "Photography", "Food"],
      hostName: "Emma L.",
      compatibility: 96,
      image:
        "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=800&auto=format&fit=crop",
    },
    {
      destination: "Patagonia Trek",
      dates: "Jul 5-15, 2024",
      budget: "$2500-3000",
      interests: ["Adventure", "Hiking", "Nature", "Photography"],
      hostName: "Carlos R.",
      compatibility: 89,
      image:
        "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&auto=format&fit=crop",
    },
    {
      destination: "Bangkok, Thailand",
      dates: "Aug 20-28, 2024",
      budget: "$600-900",
      interests: ["Food", "Culture", "Shopping", "Nightlife"],
      hostName: "Lisa T.",
      compatibility: 92,
      image:
        "https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=800&auto=format&fit=crop",
    },
    {
      destination: "Safari in Kenya",
      dates: "Sep 1-10, 2024",
      budget: "$3000-4000",
      interests: ["Wildlife", "Photography", "Adventure", "Nature"],
      hostName: "David K.",
      compatibility: 87,
      image:
        "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800&auto=format&fit=crop",
    },
    {
      destination: "Paris, France",
      dates: "Oct 5-12, 2024",
      budget: "$1500-2000",
      interests: ["Culture", "Food", "Art", "History"],
      hostName: "Sophie M.",
      compatibility: 93,
      image:
        "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&auto=format&fit=crop",
    },
    {
      destination: "New Zealand Tour",
      dates: "Nov 15-30, 2024",
      budget: "$3500-4500",
      interests: ["Adventure", "Nature", "Hiking", "Photography"],
      hostName: "Mike W.",
      compatibility: 90,
      image:
        "https://images.unsplash.com/photo-1507699622108-4be3abd695ad?w=800&auto=format&fit=crop",
    },
  ];

  const toggleFilter = (filter) => {
    setSelectedFilters((prev) =>
      prev.includes(filter)
        ? prev.filter((f) => f !== filter)
        : [...prev, filter]
    );
  };

  const filteredTrips = trips.filter((trip) => {
    const query = searchQuery.toLowerCase().trim();

    const matchesSearch =
      query === "" ||
      trip.destination.toLowerCase().includes(query) ||
      trip.interests.some((interest) =>
        interest.toLowerCase().includes(query)
      );

    const matchesFilters =
      selectedFilters.length === 0 ||
      selectedFilters.some((filter) => trip.interests.includes(filter));

    return matchesSearch && matchesFilters;
  });

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <div className="container mx-auto px-4 py-8 flex-1">
        {/* Heading */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-3">
            Explore Trips
          </h1>
          <p className="text-gray-500 text-base md:text-lg max-w-2xl">
            Find your perfect travel match and start planning your next
            adventure.
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          {/* Search bar + filter button */}
          <div className="flex flex-col gap-3 md:flex-row">
            <div className="relative flex-1">
              <FiSearch className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search destinations, interests..."
                className="w-full rounded-xl border border-gray-300 bg-white/80 px-9 py-2 text-sm md:text-base shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <button
              type="button"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              <FiSliders className="h-4 w-4" />
              <span className="hidden sm:inline">Filters</span>
            </button>
          </div>

          {/* Filter chips */}
          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => {
              const isActive = selectedFilters.includes(filter);
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => toggleFilter(filter)}
                  className={
                    "rounded-full border px-3 py-1 text-xs md:text-sm font-medium transition-all " +
                    (isActive
                      ? "bg-blue-600 text-white border-blue-600 shadow-md"
                      : "bg-white text-gray-700 border-gray-200 hover:bg-gray-100")
                  }
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-500 text-sm md:text-base">
            Showing {filteredTrips.length} trip
            {filteredTrips.length !== 1 ? "s" : ""}
            {selectedFilters.length > 0 && (
              <>
                {" "}
                with filters:{" "}
                <span className="font-medium">
                  {selectedFilters.join(", ")}
                </span>
              </>
            )}
          </p>
        </div>

        {/* Trips Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 mb-12">
          {filteredTrips.map((trip, index) => (
            <TripCard key={index} {...trip} />
          ))}
        </div>

        {/* Load More */}
        <div className="text-center">
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-lg border border-gray-300 bg-white px-6 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            Load More Trips
          </button>
        </div>
      </div>
    </div>
  );
};

export default ExploreTripPage;
