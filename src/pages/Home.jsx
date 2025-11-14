import { Link } from "react-router-dom";


import heroImage from "/images/t1.jpg";

// react-icons only
import { FiShield, FiZap, FiUsers, FiArrowRight } from "react-icons/fi";

const Home = () => {
  const trendingTrips = [
    {
      destination: "Bali, Indonesia",
      dates: "Mar 15-22, 2024",
      budget: "$800-1200",
      interests: ["Beach", "Culture", "Yoga", "Photography"],
      hostName: "Sarah K.",
      compatibility: 94,
      image:
        "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&auto=format&fit=crop",
    },
    {
      destination: "Tokyo, Japan",
      dates: "Apr 1-10, 2024",
      budget: "$1500-2000",
      interests: ["Food", "Technology", "History", "Shopping"],
      hostName: "Alex M.",
      compatibility: 88,
      image:
        "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&auto=format&fit=crop",
    },
    {
      destination: "Iceland Road Trip",
      dates: "May 20-28, 2024",
      budget: "$2000-2500",
      interests: ["Adventure", "Nature", "Photography", "Hiking"],
      hostName: "Jordan P.",
      compatibility: 91,
      image:
        "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=800&auto=format&fit=crop",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100">
      

      {/* Hero */}
      <section className="relative h-[60vh] md:h-[70vh] flex items-center justify-center overflow-hidden">
        <img
          src={heroImage}
          alt="Travel together"
          className="absolute inset-0 w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-black/80" />
        <div className="relative z-10 container mx-auto px-4 text-center">
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight mb-5">
            <span className="bg-gradient-to-r from-indigo-400 via-fuchsia-400 to-pink-300 bg-clip-text text-transparent">
              Meet. Match. Travel.
            </span>
          </h1>
          <p className="mx-auto max-w-2xl text-base sm:text-lg md:text-2xl text-neutral-200 mb-8">
            Connect with compatible travel partners, plan amazing adventures, and explore the world together safely.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <Link to="/exploretrip" className="inline-block">
              <button
                type="button"
                className="inline-flex items-center justify-center rounded-lg px-6 sm:px-8 py-3 text-base sm:text-lg font-semibold bg-indigo-600 text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2 focus:ring-offset-transparent transition"
              >
                Explore Trips
                <FiArrowRight className="ml-2 h-5 w-5" />
              </button>
            </Link>

            <Link to="/createtrip" className="inline-block">
              <button
                type="button"
                className="inline-flex items-center justify-center rounded-lg px-6 sm:px-8 py-3 text-base sm:text-lg font-semibold border border-indigo-600 text-indigo-600 hover:bg-indigo-50 dark:hover:bg-neutral-900/50 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2 focus:ring-offset-transparent transition"
              >
                Create Your Trip
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 sm:py-20 bg-neutral-50 dark:bg-neutral-900/50">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-10 sm:mb-12">
            Why Choose TravelMatch?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            <div className="text-center p-6 sm:p-8 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-lg hover:shadow-xl transition">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-indigo-600 to-fuchsia-600 text-white">
                <FiShield className="h-8 w-8" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold mb-2">Trust & Safety First</h3>
              <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300">
                ID verification, community reviews, and 24/7 safety features including SOS support.
              </p>
            </div>

            <div className="text-center p-6 sm:p-8 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-lg hover:shadow-xl transition">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-indigo-600 to-fuchsia-600 text-white">
                <FiZap className="h-8 w-8" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold mb-2">AI-Powered Matching</h3>
              <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300">
                Smart compatibility scores based on interests, budget, travel style, and dates.
              </p>
            </div>

            <div className="text-center p-6 sm:p-8 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-lg hover:shadow-xl transition">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-indigo-600 to-fuchsia-600 text-white">
                <FiUsers className="h-8 w-8" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold mb-2">Vibrant Community</h3>
              <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300">
                Join a global community of adventurers sharing stories, tips, and experiences.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Trending Trips */}
      <section className="py-16 sm:py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">Trending Trips</h2>
            <Link to="/explore" className="inline-block">
              <button
                type="button"
                className="inline-flex items-center rounded-lg px-4 py-2 text-sm font-medium text-indigo-700 hover:text-indigo-800 hover:bg-indigo-50 dark:text-indigo-300 dark:hover:text-indigo-200 dark:hover:bg-neutral-900 border border-transparent"
              >
                View All
                <FiArrowRight className="ml-2 h-4 w-4" />
              </button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {trendingTrips.map((trip, i) => (
              <article
                key={i}
                className="group overflow-hidden rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-lg hover:shadow-xl transition"
              >
                <div className="relative">
                  <img
                    src={trip.image}
                    alt={trip.destination}
                    className="w-full h-56 md:h-48 lg:h-44 object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                  <div className="absolute top-3 right-3 rounded-full bg-black/60 text-white text-xs px-3 py-1">
                    {trip.compatibility}% match
                  </div>
                </div>

                <div className="p-5 sm:p-6">
                  <h3 className="text-lg sm:text-xl font-semibold">{trip.destination}</h3>
                  <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-300">
                    {trip.dates} • {trip.budget}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {trip.interests.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2.5 py-1 rounded-full bg-neutral-100 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-sm text-neutral-700 dark:text-neutral-300">
                      Host: <span className="font-medium">{trip.hostName}</span>
                    </span>
                    <Link to="/explore" className="inline-flex items-center text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300 text-sm font-medium">
                      View details
                      <FiArrowRight className="ml-1 h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-20 relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-indigo-600 via-fuchsia-600 to-pink-600" />
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-white mb-3">
            Ready for Your Next Adventure?
          </h2>
          <p className="text-white/90 max-w-2xl mx-auto text-base sm:text-lg md:text-xl mb-8">
            Create your first trip and start matching with compatible travel partners today.
          </p>

          <Link to="/createtrip" className="inline-block">
            <button
              type="button"
              className="inline-flex items-center justify-center rounded-lg px-6 sm:px-8 py-3 text-base sm:text-lg font-semibold bg-white text-indigo-700 hover:bg-neutral-100 focus:outline-none focus:ring-2 focus:ring-white/60 focus:ring-offset-2 focus:ring-offset-transparent transition shadow-lg"
            >
              Create Your Trip
              <FiArrowRight className="ml-2 h-5 w-5" />
            </button>
          </Link>
        </div>
      </section>

      
    </div>
  );
};

export default Home;
