// CommunityPage.jsx
import React, { useState } from "react";
import {
  FiHeart,
  FiMessageCircle,
  FiShare2,
  FiAward,
  FiTrendingUp,
} from "react-icons/fi";

const Community = () => {
  const [activeTab, setActiveTab] = useState("stories");

  // Expanded stories feed
  const stories = [
    {
      author: "Sarah Chen",
      avatar:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&auto=format&fit=crop",
      title: "Solo Backpacking Through Southeast Asia: A Life-Changing Journey",
      excerpt:
        "Three months, five countries, and countless memories. Here's what I learned about solo travel...",
      image:
        "https://images.unsplash.com/photo-1528181304800-259b08848526?w=1200&auto=format&fit=crop",
      likes: 234,
      comments: 45,
      date: "2 days ago",
    },
    {
      author: "Marcus Rivera",
      avatar:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format&fit=crop",
      title: "Finding Community on the Road: My Experience with TravelMatch",
      excerpt:
        "I was skeptical at first, but matching with fellow travelers transformed my Iceland adventure...",
      image:
        "https://images.unsplash.com/photo-1516650120395-4eb9f30ae65f?w=1200&auto=format&fit=crop",
      likes: 189,
      comments: 32,
      date: "5 days ago",
    },
    {
      author: "Anika Rao",
      avatar:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&auto=format&fit=crop",
      title: "48 Hours in Tokyo on a Student Budget",
      excerpt:
        "From konbini breakfasts to late-night ramen, here’s a tight itinerary that doesn’t feel rushed.",
      image:
        "https://images.unsplash.com/photo-1504805572947-34fad45aed93?w=1200&auto=format&fit=crop",
      likes: 312,
      comments: 58,
      date: "1 day ago",
    },
    {
      author: "Diego Morales",
      avatar:
        "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?w=400&auto=format&fit=crop",
      title: "Crossing the Alps by Train in Winter",
      excerpt:
        "Window-seat tips, scenic segments, and what to pack so you actually enjoy the snow.",
      image:
        "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1200&auto=format&fit=crop",
      likes: 127,
      comments: 19,
      date: "6 hours ago",
    },
    {
      author: "Maya Patel",
      avatar:
        "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=400&auto=format&fit=crop",
      title: "Portugal for Remote Workers: Where to Base Yourself",
      excerpt:
        "Lisbon, Porto, or Madeira? Wi-Fi, vibe, rent, and community compared honestly.",
      image:
        "https://images.unsplash.com/photo-1528909514045-2fa4ac7a08ba?w=1200&auto=format&fit=crop",
      likes: 221,
      comments: 41,
      date: "3 days ago",
    },
    {
      author: "Sang Park",
      avatar:
        "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=400&auto=format&fit=crop",
      title: "Everest Base Camp Trek: What I Wish I Knew",
      excerpt:
        "Acclimatization, tea houses, and the few grams you’ll regret packing on day four.",
      image:
        "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?w=1200&auto=format&fit=crop",
      likes: 496,
      comments: 103,
      date: "1 week ago",
    },
    {
      author: "Elena Rossi",
      avatar:
        "https://images.unsplash.com/photo-1544005316-04ce1f9c0633?w=400&auto=format&fit=crop",
      title: "Iceland’s Ring Road in 7 Days: A Realistic Plan",
      excerpt:
        "Waterfalls, black sand beaches, hot springs—and a route that won’t exhaust you.",
      image:
        "https://images.unsplash.com/photo-1526481280698-8fcc13fdc7b0?w=1200&auto=format&fit=crop",
      likes: 274,
      comments: 36,
      date: "4 days ago",
    },
    {
      author: "Rahul Sharma",
      avatar:
        "https://images.unsplash.com/photo-1544005314-94ddf0286df2?w=400&auto=format&fit=crop",
      title: "India by Sleeper Train: Comfort and Safety Tips",
      excerpt:
        "Classes decoded, what to book, and a packing list that keeps your bags light and safe.",
      image:
        "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200&auto=format&fit=crop",
      likes: 163,
      comments: 22,
      date: "12 hours ago",
    },
  ];

  // Sidebar Top Contributors (kept)
  const topTravelers = [
    {
      name: "Emily Watson",
      avatar:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&auto=format&fit=crop",
      trips: 28,
      rating: 4.9,
    },
    {
      name: "Alex Park",
      avatar:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop",
      trips: 24,
      rating: 4.8,
    },
    {
      name: "Sophie Laurent",
      avatar:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop",
      trips: 22,
      rating: 4.9,
    },
  ];

  // New, richer leaderboard dataset
  const leaderboard = [
    {
      name: "Emily Watson",
      avatar:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&auto=format&fit=crop",
      trips: 28,
      countries: 17,
      rating: 4.9,
      points: 1820,
      badges: ["Explorer", "Guide", "Verified"],
    },
    {
      name: "Alex Park",
      avatar:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop",
      trips: 24,
      countries: 14,
      rating: 4.8,
      points: 1710,
      badges: ["Pathfinder", "Verified"],
    },
    {
      name: "Sophie Laurent",
      avatar:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop",
      trips: 22,
      countries: 19,
      rating: 4.9,
      points: 1675,
      badges: ["Explorer", "Photographer"],
    },
    {
      name: "Marcus Rivera",
      avatar:
        "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?w=400&auto=format&fit=crop",
      trips: 20,
      countries: 12,
      rating: 4.7,
      points: 1490,
      badges: ["Trailblazer"],
    },
    {
      name: "Sarah Chen",
      avatar:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&auto=format&fit=crop",
      trips: 18,
      countries: 15,
      rating: 4.8,
      points: 1435,
      badges: ["Guide", "Verified"],
    },
    {
      name: "Diego Morales",
      avatar:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&auto=format&fit=crop",
      trips: 16,
      countries: 10,
      rating: 4.6,
      points: 1290,
      badges: ["Explorer"],
    },
    {
      name: "Maya Patel",
      avatar:
        "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=400&auto=format&fit=crop",
      trips: 15,
      countries: 11,
      rating: 4.7,
      points: 1250,
      badges: ["Photographer"],
    },
    {
      name: "Rahul Sharma",
      avatar:
        "https://images.unsplash.com/photo-1544005314-94ddf0286df2?w=400&auto=format&fit=crop",
      trips: 14,
      countries: 9,
      rating: 4.5,
      points: 1185,
      badges: ["Pathfinder"],
    },
    {
      name: "Anika Rao",
      avatar:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&auto=format&fit=crop",
      trips: 12,
      countries: 8,
      rating: 4.6,
      points: 1105,
      badges: ["Explorer"],
    },
    {
      name: "Elena Rossi",
      avatar:
        "https://images.unsplash.com/photo-1544005316-04ce1f9c0633?w=400&auto=format&fit=crop",
      trips: 11,
      countries: 7,
      rating: 4.6,
      points: 1040,
      badges: ["Verified"],
    },
  ];

  const sortedBoard = [...leaderboard].sort((a, b) => b.points - a.points);
  const maxPoints = Math.max(...sortedBoard.map((p) => p.points));

  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-900 dark:bg-gray-950 dark:text-gray-100">
      <div className="container mx-auto px-4 py-8 flex-1">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold mb-3">Community</h1>
          <p className="text-gray-600 dark:text-gray-300 text-base sm:text-lg">
            Connect, share stories, and get inspired by fellow travelers
          </p>
        </div>

        {/* Tabs */}
        <div className="w-full">
          <div
            role="tablist"
            aria-label="Community sections"
            className="grid w-full max-w-md grid-cols-3 rounded-lg border border-gray-200 dark:border-gray-800 p-1 bg-gray-50 dark:bg-gray-900"
          >
            {[
              { key: "stories", label: "Stories" },
              { key: "forums", label: "Forums" },
              { key: "leaderboard", label: "Leaderboard" },
            ].map((t) => {
              const active = activeTab === t.key;
              return (
                <button
                  key={t.key}
                  role="tab"
                  aria-selected={active}
                  aria-controls={`panel-${t.key}`}
                  className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                    active
                      ? "bg-white dark:bg-gray-800 text-blue-600 shadow"
                      : "text-gray-600 hover:text-blue-600 dark:text-gray-300"
                  }`}
                  onClick={() => setActiveTab(t.key)}
                >
                  {t.label}
                </button>
              );
            })}
          </div>

          {/* Stories */}
          {activeTab === "stories" && (
            <section
              id="panel-stories"
              role="tabpanel"
              className="mt-8"
              aria-labelledby="stories"
            >
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left: stories feed */}
                <div className="lg:col-span-2 space-y-6">
                  {stories.map((story, index) => (
                    <article
                      key={`${story.title}-${index}`}
                      className="overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm hover:shadow-lg transition-shadow"
                    >
                      <div className="h-56 sm:h-64 overflow-hidden">
                        <img
                          src={story.image}
                          alt={story.title}
                          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                          loading="lazy"
                        />
                      </div>

                      <div className="p-6">
                        <div className="flex items-center gap-3 mb-4">
                          <img
                            src={story.avatar}
                            alt={story.author}
                            className="h-10 w-10 rounded-full object-cover"
                            loading="lazy"
                          />
                          <div>
                            <p className="font-semibold">{story.author}</p>
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                              {story.date}
                            </p>
                          </div>
                        </div>

                        <h2 className="text-xl sm:text-2xl font-bold mb-2">
                          {story.title}
                        </h2>
                        <p className="text-gray-600 dark:text-gray-300 mb-4">
                          {story.excerpt}
                        </p>

                        <div className="flex items-center gap-6 text-gray-600 dark:text-gray-300">
                          <button
                            type="button"
                            className="flex items-center gap-2 hover:text-pink-600 transition-colors"
                          >
                            <FiHeart className="h-5 w-5" />
                            <span>{story.likes}</span>
                          </button>
                          <button
                            type="button"
                            className="flex items-center gap-2 hover:text-blue-600 transition-colors"
                          >
                            <FiMessageCircle className="h-5 w-5" />
                            <span>{story.comments}</span>
                          </button>
                          <button
                            type="button"
                            className="flex items-center gap-2 hover:text-blue-600 transition-colors"
                          >
                            <FiShare2 className="h-5 w-5" />
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>

                {/* Right: sidebar */}
                <aside className="space-y-6">
                  {/* Trending Topics */}
                  <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm">
                    <div className="p-5 border-b border-gray-200 dark:border-gray-800">
                      <h3 className="font-semibold flex items-center gap-2">
                        <FiTrendingUp className="h-5 w-5 text-blue-600" />
                        Trending Topics
                      </h3>
                    </div>
                    <div className="p-5 space-y-3">
                      {[
                        "#SoloTravel",
                        "#BudgetTrips",
                        "#DigitalNomad",
                        "#AdventureTravel",
                      ].map((tag) => (
                        <span
                          key={tag}
                          className="inline-block cursor-pointer rounded-full border border-gray-300 dark:border-gray-700 px-3 py-1 text-sm text-gray-700 dark:text-gray-200 hover:bg-blue-600 hover:text-white transition-colors"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Top Contributors */}
                  <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm">
                    <div className="p-5 border-b border-gray-200 dark:border-gray-800">
                      <h3 className="font-semibold flex items-center gap-2">
                        <FiAward className="h-5 w-5 text-amber-500" />
                        Top Contributors
                      </h3>
                    </div>
                    <div className="p-5 space-y-4">
                      {topTravelers.map((t, i) => (
                        <div key={i} className="flex items-center gap-3">
                          <img
                            src={t.avatar}
                            alt={t.name}
                            className="h-10 w-10 rounded-full object-cover"
                            loading="lazy"
                          />
                          <div className="flex-1">
                            <p className="font-semibold">{t.name}</p>
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                              {t.trips} trips
                            </p>
                          </div>
                          <span className="rounded-full bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300 px-2.5 py-1 text-xs font-semibold">
                            {t.rating}★
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </aside>
              </div>
            </section>
          )}

          {/* Forums */}
          {activeTab === "forums" && (
            <section
              id="panel-forums"
              role="tabpanel"
              className="mt-8"
              aria-labelledby="forums"
            >
              <div className="text-center py-12">
                <FiMessageCircle className="h-16 w-16 text-gray-400 dark:text-gray-500 mx-auto mb-4" />
                <p className="text-gray-600 dark:text-gray-300 mb-6">
                  Community forums coming soon
                </p>
                <button
                  type="button"
                  className="inline-flex items-center justify-center rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-4 py-2 text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-800"
                >
                  Get Notified
                </button>
              </div>
            </section>
          )}

          {/* Leaderboard */}
          {activeTab === "leaderboard" && (
            <section
              id="panel-leaderboard"
              role="tabpanel"
              className="mt-8"
              aria-labelledby="leaderboard"
            >
              <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm">
                <div className="p-5 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between">
                  <h3 className="font-semibold flex items-center gap-2">
                    <FiAward className="h-5 w-5 text-amber-500" />
                    Global Leaderboard
                  </h3>
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    All time
                  </span>
                </div>

                {/* Header row */}
                <div className="px-5 py-3 text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400 grid grid-cols-12">
                  <div className="col-span-1">Rank</div>
                  <div className="col-span-4">Traveler</div>
                  <div className="col-span-1 text-right">Trips</div>
                  <div className="col-span-2 text-right">Countries</div>
                  <div className="col-span-1 text-right">Rating</div>
                  <div className="col-span-3 text-right">Points</div>
                </div>

                {/* Rows */}
                <ul className="divide-y divide-gray-200 dark:divide-gray-800">
                  {sortedBoard.map((p, i) => {
                    const width =
                      maxPoints > 0 ? Math.round((p.points / maxPoints) * 100) : 0;
                    return (
                      <li
                        key={`${p.name}-${i}`}
                        className="px-5 py-4 grid grid-cols-12 items-center"
                      >
                        <div className="col-span-1">
                          <span
                            className={`inline-flex items-center justify-center h-7 w-7 rounded-full text-xs font-semibold ${
                              i === 0
                                ? "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300"
                                : i === 1
                                ? "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200"
                                : i === 2
                                ? "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300"
                                : "bg-gray-50 text-gray-700 dark:bg-gray-900 dark:text-gray-300"
                            }`}
                            aria-label={`Rank ${i + 1}`}
                          >
                            {i + 1}
                          </span>
                        </div>

                        <div className="col-span-4 flex items-center gap-3">
                          <img
                            src={p.avatar}
                            alt={p.name}
                            className="h-10 w-10 rounded-full object-cover"
                            loading="lazy"
                          />
                          <div>
                            <p className="font-medium">{p.name}</p>
                            <div className="flex flex-wrap gap-1 mt-1">
                              {p.badges.map((b, idx) => (
                                <span
                                  key={idx}
                                  className="text-[10px] px-2 py-0.5 rounded-full border border-gray-300 dark:border-gray-700 text-gray-600 dark:text-gray-300"
                                >
                                  {b}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="col-span-1 text-right">
                          <span className="font-medium">{p.trips}</span>
                        </div>

                        <div className="col-span-2 text-right">
                          <span className="font-medium">{p.countries}</span>
                        </div>

                        <div className="col-span-1 text-right">
                          <span className="font-medium">{p.rating}★</span>
                        </div>

                        <div className="col-span-3">
                          <div className="flex items-center gap-3">
                            <div className="flex-1 h-2 rounded-full bg-gray-200 dark:bg-gray-800 overflow-hidden">
                              <div
                                className="h-2 bg-blue-600"
                                style={{ width: `${width}%` }}
                                aria-label={`Points progress ${width}%`}
                              />
                            </div>
                            <span className="w-16 text-right font-semibold">
                              {p.points}
                            </span>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
};

export default Community;
