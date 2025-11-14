import React, { useState } from "react";
import { FiHome, FiMapPin, FiPhone, FiSearch, FiStar } from "react-icons/fi";
import { MdFastfood, MdLocalGasStation, MdAttractions } from "react-icons/md";

const Nearby = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = [
    { id: "all", label: "All", icon: FiMapPin },
    { id: "hotels", label: "Hotels", icon: FiHome },
    { id: "food", label: "Food", icon: MdFastfood },
    { id: "fuel", label: "Fuel", icon: MdLocalGasStation },
    { id: "attractions", label: "Attractions", icon: MdAttractions },
    { id: "emergency", label: "Emergency", icon: FiPhone },
  ];

  const places = [
    {
      name: "Seaside Resort & Spa",
      category: "hotels",
      rating: 4.8,
      distance: "2.3 km",
      budget: "$$$",
      image:
        "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&auto=format&fit=crop",
    },
    {
      name: "Local Street Food Market",
      category: "food",
      rating: 4.6,
      distance: "0.8 km",
      budget: "$",
      image:
        "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&auto=format&fit=crop",
    },
    {
      name: "Shell Gas Station",
      category: "fuel",
      rating: 4.2,
      distance: "1.5 km",
      budget: "$$",
      image:
        "https://t4.ftcdn.net/jpg/04/81/18/51/360_F_481185116_9POkhCmqYsmu01whbLzt43RbTzEl1Hrs.jpg",
    },
    {
      name: "Historical Museum",
      category: "attractions",
      rating: 4.9,
      distance: "3.2 km",
      budget: "$$",
      image:
        "https://images.unsplash.com/photo-1566127444979-b3d2b654e3d7?w=400&auto=format&fit=crop",
    },
  ];

  const filteredPlaces = places.filter((place) => {
    const matchesCategory =
      activeCategory === "all" || place.category === activeCategory;
    const matchesSearch = place.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      

      <main className="container mx-auto flex-1 px-4 py-8 sm:py-10 lg:py-12">
        {/* Header */}
        <header className="mb-8 sm:mb-10">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900 mb-3">
            Nearby Essentials
          </h1>
          <p className="text-base sm:text-lg text-gray-600">
            Discover places and services around you.
          </p>
        </header>

        {/* Search */}
        <section className="mb-6 sm:mb-8">
          <div className="relative">
            <FiSearch className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
            <input
              type="text"
              placeholder="Search for places..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-xl border border-gray-200 bg-white py-2.5 pl-10 pr-4 text-sm sm:text-base text-gray-900 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
            />
          </div>
        </section>

        {/* Category Filter */}
        <section className="mb-8 sm:mb-10">
          <div className="flex gap-2 overflow-x-auto pb-2">
            {categories.map((category) => {
              const Icon = category.icon;
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`flex items-center gap-2 whitespace-nowrap rounded-full border px-4 py-2 text-xs sm:text-sm font-medium transition-all ${
                    isActive
                      ? "border-blue-600 bg-blue-600 text-white shadow-sm"
                      : "border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{category.label}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Map (responsive + realistic) */}
        <section className="mb-8 sm:mb-10">
          <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
            <div className="relative w-full">
              {/* Responsive aspect ratio */}
              <div className="relative w-full pb-[65%] sm:pb-[56.25%] lg:pb-[50%]">
                <iframe
                  title="Nearby map"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=72.80%2C21.10%2C72.90%2C21.25&layer=mapnik&marker=21.1702%2C72.8311"
                  className="absolute inset-0 h-full w-full border-0"
                  loading="lazy"
                ></iframe>
              </div>

              {/* Soft overlay for readability */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />

              {/* Info card on top of the map */}
              <div className="absolute left-4 bottom-4 flex items-center gap-3 rounded-xl bg-white/90 px-3 py-2 text-xs sm:text-sm shadow-md">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-white">
                  <FiMapPin className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Map preview</p>
                  <p className="text-[11px] sm:text-xs text-gray-500">
                    Centered near your trip location. Replace with dynamic coords later.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Places List */}
        <section>
          <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredPlaces.length === 0 ? (
              <div className="col-span-full text-center text-sm sm:text-base text-gray-500">
                No places found. Try changing filters or your search.
              </div>
            ) : (
              filteredPlaces.map((place, index) => (
                <div
                  key={index}
                  className="flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-md cursor-pointer"
                >
                  <div className="h-44 sm:h-48 w-full overflow-hidden">
                    <img
                      src={place.image}
                      alt={place.name}
                      className="h-full w-full object-cover transition-transform duration-300 hover:scale-110"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-4 sm:p-5">
                    <div className="mb-2 flex items-start justify-between gap-2">
                      <h3 className="text-base sm:text-lg font-semibold text-gray-900">
                        {place.name}
                      </h3>
                      <span className="inline-flex items-center rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-700">
                        {place.budget}
                      </span>
                    </div>

                    <div className="mb-3 flex flex-wrap items-center gap-4 text-xs sm:text-sm text-gray-500">
                      <div className="flex items-center gap-1.5">
                        <FiStar className="h-4 w-4 text-yellow-500" />
                        <span className="font-medium text-gray-800">
                          {place.rating}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <FiMapPin className="h-4 w-4" />
                        <span>{place.distance}</span>
                      </div>
                    </div>

                    <button className="mt-auto w-full rounded-lg border border-gray-200 bg-white py-2 text-xs sm:text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50">
                      View details
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </main>

      
    </div>
  );
};

export default Nearby;
