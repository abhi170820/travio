import React from "react";

const UserProfilePage = () => {
  // In real app, this would come from props or API
  const user = {
    name: "Prashant Singh",
    username: "prashant_travels",
    location: "Surat, India",
    joinedAt: "March 2024",
    bio: "Explorer, foodie, and weekend trekker. Always looking for new people to travel with.",
    avatar:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400&auto=format&fit=crop",
    stats: {
      tripsPlanned: 18,
      tripsCompleted: 12,
      followers: 240,
      following: 180,
    },
    interests: ["Mountains", "Road trips", "Street food", "Photography", "Backpacking"],
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Page container */}
      <div className="max-w-5xl mx-auto px-4 py-8">
        {/* Top section */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8 mb-6">
          <div className="flex flex-col md:flex-row gap-6 md:gap-8">
            {/* Avatar */}
            <div className="flex-shrink-0 self-center md:self-start">
              <div className="h-28 w-28 md:h-32 md:w-32 rounded-full overflow-hidden border-4 border-white shadow-md">
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            {/* Basic info */}
            <div className="flex-1">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div>
                  <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
                    {user.name}
                  </h1>
                  <p className="text-sm md:text-base text-gray-500">@{user.username}</p>

                  <div className="mt-3 flex flex-wrap gap-3 text-sm text-gray-600">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-gray-100">
                      📍 {user.location}
                    </span>
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-gray-100">
                      Member since {user.joinedAt}
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                  <button className="px-4 py-2 text-sm font-medium rounded-full border border-gray-300 text-gray-700 hover:bg-gray-100 transition">
                    Message
                  </button>
                  <button className="px-4 py-2 text-sm font-medium rounded-full bg-blue-600 text-white hover:bg-blue-700 transition">
                    Edit profile
                  </button>
                </div>
              </div>

              {/* Bio */}
              <p className="mt-4 text-gray-700 text-sm md:text-base leading-relaxed">
                {user.bio}
              </p>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
            <StatCard label="Trips planned" value={user.stats.tripsPlanned} />
            <StatCard label="Trips completed" value={user.stats.tripsCompleted} />
            <StatCard label="Followers" value={user.stats.followers} />
            <StatCard label="Following" value={user.stats.following} />
          </div>
        </div>

        {/* Bottom sections */}
        <div className="grid md:grid-cols-3 gap-6">
          {/* Interests */}
          <div className="md:col-span-1">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
              <h2 className="text-lg font-semibold mb-3">Travel interests</h2>
              <div className="flex flex-wrap gap-2">
                {user.interests.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Recent activity / trips */}
          <div className="md:col-span-2">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold">Recent activity</h2>
                <button className="text-sm text-blue-600 hover:underline">
                  View all
                </button>
              </div>

              <ul className="space-y-3 text-sm text-gray-700">
                <li className="flex items-start gap-3">
                  <span className="mt-1 h-2 w-2 rounded-full bg-green-500" />
                  <div>
                    Planned a group trip to Manali for January long weekend.
                    <div className="text-xs text-gray-500 mt-1">2 days ago</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 h-2 w-2 rounded-full bg-blue-500" />
                  <div>
                    Joined the “Backpackers from Gujarat” community.
                    <div className="text-xs text-gray-500 mt-1">1 week ago</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 h-2 w-2 rounded-full bg-amber-500" />
                  <div>
                    Completed a solo trip to Goa and shared an itinerary.
                    <div className="text-xs text-gray-500 mt-1">3 weeks ago</div>
                  </div>
                </li>
              </ul>

              <div className="mt-5">
                <button className="w-full md:w-auto px-4 py-2 rounded-full border border-gray-300 text-sm font-medium hover:bg-gray-100 transition">
                  Create new trip
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Small stat card component
const StatCard = ({ label, value }) => (
  <div className="rounded-xl bg-gray-50 px-4 py-3 flex flex-col">
    <span className="text-xs text-gray-500 uppercase tracking-wide">{label}</span>
    <span className="mt-1 text-xl font-semibold text-gray-900">{value}</span>
  </div>
);

export default UserProfilePage;
