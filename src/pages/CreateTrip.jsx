// CreateTripPage.jsx
import React, { useState } from "react";
import { FiMapPin, FiDollarSign, FiUsers, FiCalendar, FiZap } from "react-icons/fi";

const CreateTrip = () => {
  const [selectedInterests, setSelectedInterests] = useState([]);
  const [travelStyle, setTravelStyle] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const interests = [
    "Beach", "Adventure", "Culture", "Food", "Photography", "Hiking",
    "Wildlife", "Nightlife", "History", "Art", "Shopping", "Yoga",
    "Diving", "Skiing", "Backpacking", "Luxury"
  ];

  const toggleInterest = (interest) => {
    setSelectedInterests((prev) =>
      prev.includes(interest) ? prev.filter((i) => i !== interest) : [...prev, interest]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Do whatever submission logic you need here
    setSubmitted(true);
    // optional: clear after a few seconds
    setTimeout(() => setSubmitted(false), 3000);
  };

  const chipBase =
    "inline-flex items-center px-3 py-1.5 rounded-full text-sm border transition";
  const buttonPrimary =
    "inline-flex items-center justify-center w-full md:w-auto rounded-lg bg-blue-600 px-4 py-2.5 text-white font-medium hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-300 disabled:opacity-60";
  const buttonGhost =
    "inline-flex items-center justify-center w-full md:w-auto rounded-lg border px-4 py-2.5 font-medium hover:bg-gray-50 dark:hover:bg-gray-800";

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100">

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1">
        <div className="max-w-3xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl sm:text-4xl font-bold mb-3">Create Your Trip</h1>
            <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400">
              Share your travel plans and find the right companions.
            </p>
          </div>

          {submitted && (
            <div className="mb-6 rounded-lg border border-green-300 bg-green-50 text-green-800 dark:bg-green-900/20 dark:text-green-200 px-4 py-3">
              Trip created. Your listing is now visible to travelers.
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Basic Info Card */}
            <section className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white/70 dark:bg-gray-900/50 backdrop-blur px-4 sm:px-6 py-5">
              <header className="mb-4 flex items-center gap-2">
                <FiMapPin className="h-5 w-5 text-blue-600" />
                <h2 className="text-lg font-semibold">Basic Information</h2>
              </header>

              <div className="space-y-4">
                <div className="w-full">
                  <label htmlFor="destination" className="block text-sm font-medium mb-1">
                    Destination
                  </label>
                  <input
                    id="destination"
                    name="destination"
                    type="text"
                    placeholder="e.g., Bali, Indonesia"
                    required
                    className="block w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="startDate" className="block text-sm font-medium mb-1">
                      Start Date
                    </label>
                    <div className="relative">
                      <FiCalendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <input
                        id="startDate"
                        name="startDate"
                        type="date"
                        required
                        className="block w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 pl-10 pr-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="endDate" className="block text-sm font-medium mb-1">
                      End Date
                    </label>
                    <div className="relative">
                      <FiCalendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <input
                        id="endDate"
                        name="endDate"
                        type="date"
                        required
                        className="block w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 pl-10 pr-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label htmlFor="description" className="block text-sm font-medium mb-1">
                    Trip Description
                  </label>
                  <textarea
                    id="description"
                    name="description"
                    rows={4}
                    placeholder="Describe your itinerary and the kind of travel partners you're looking for..."
                    required
                    className="block w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
            </section>

            {/* Budget Card */}
            <section className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white/70 dark:bg-gray-900/50 backdrop-blur px-4 sm:px-6 py-5">
              <header className="mb-4 flex items-center gap-2">
                <FiDollarSign className="h-5 w-5 text-blue-600" />
                <h2 className="text-lg font-semibold">Budget</h2>
              </header>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="budgetMin" className="block text-sm font-medium mb-1">
                    Min Budget (USD)
                  </label>
                  <input
                    id="budgetMin"
                    name="budgetMin"
                    type="number"
                    min="0"
                    placeholder="500"
                    required
                    className="block w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label htmlFor="budgetMax" className="block text-sm font-medium mb-1">
                    Max Budget (USD)
                  </label>
                  <input
                    id="budgetMax"
                    name="budgetMax"
                    type="number"
                    min="0"
                    placeholder="1500"
                    required
                    className="block w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
            </section>

            {/* Interests Card */}
            <section className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white/70 dark:bg-gray-900/50 backdrop-blur px-4 sm:px-6 py-5">
              <header className="mb-2 flex items-center gap-2">
                <FiZap className="h-5 w-5 text-blue-600" />
                <h2 className="text-lg font-semibold">Interests & Activities</h2>
              </header>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                Select all that apply to help us match you better.
              </p>

              <div className="flex flex-wrap gap-2">
                {interests.map((interest) => {
                  const active = selectedInterests.includes(interest);
                  return (
                    <button
                      type="button"
                      key={interest}
                      onClick={() => toggleInterest(interest)}
                      aria-pressed={active}
                      className={
                        active
                          ? `${chipBase} bg-blue-600 border-blue-600 text-white`
                          : `${chipBase} bg-white dark:bg-gray-900 border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800`
                      }
                    >
                      {interest}
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Group Preferences Card */}
            <section className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white/70 dark:bg-gray-900/50 backdrop-blur px-4 sm:px-6 py-5">
              <header className="mb-4 flex items-center gap-2">
                <FiUsers className="h-5 w-5 text-blue-600" />
                <h2 className="text-lg font-semibold">Group Preferences</h2>
              </header>

              <div className="space-y-4">
                <div>
                  <label htmlFor="groupSize" className="block text-sm font-medium mb-1">
                    Preferred Group Size
                  </label>
                  <input
                    id="groupSize"
                    name="groupSize"
                    type="number"
                    min="1"
                    max="20"
                    placeholder="4"
                    required
                    className="block w-full sm:max-w-xs rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <span className="block text-sm font-medium mb-2">Travel Style</span>
                  <div className="flex flex-wrap gap-2">
                    {["Relaxed", "Moderate", "Fast-paced"].map((label) => {
                      const active = travelStyle === label;
                      return (
                        <button
                          type="button"
                          key={label}
                          onClick={() => setTravelStyle(label)}
                          aria-pressed={active}
                          className={
                            active
                              ? "inline-flex items-center px-3 py-1.5 rounded-full text-sm bg-blue-600 text-white border border-blue-600"
                              : "inline-flex items-center px-3 py-1.5 rounded-full text-sm bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-200 border border-gray-300 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800"
                          }
                        >
                          {label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </section>

            {/* Submit Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <button type="submit" className={buttonPrimary}>
                Create Trip & Find Matches
              </button>
              <button type="button" className={buttonGhost}>
                Save as Draft
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateTrip;
