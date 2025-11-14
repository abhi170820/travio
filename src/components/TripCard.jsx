// TripCard.jsx
import React, { useState } from "react";
import {
  FiMessageCircle,
  FiCalendar,
  FiDollarSign,
  FiUsers,
  FiMapPin,
} from "react-icons/fi";
import { AiOutlineHeart, AiFillHeart } from "react-icons/ai";

const TripCard = ({
  destination,
  dates,
  budget,
  interests = [],
  hostName,
  compatibility,
  image,
}) => {
  const [isSaved, setIsSaved] = useState(false);

  return (
    <div className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:shadow-lg dark:border-gray-800 dark:bg-gray-900 cursor-pointer">
      {/* Image */}
      <div className="relative h-48 sm:h-56 md:h-60 overflow-hidden">
        <img
          src={image}
          alt={destination}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
          loading="lazy"
        />

        {/* Compatibility pill */}
        {compatibility != null && compatibility !== undefined && (
          <div className="absolute top-3 right-3 rounded-full bg-blue-600 px-3 py-1 text-sm font-semibold text-white shadow">
            {compatibility}% Match
          </div>
        )}

        {/* Save button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setIsSaved((s) => !s);
          }}
          className="absolute top-3 left-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 backdrop-blur hover:scale-110 transition-transform dark:bg-gray-900/80"
          aria-label={isSaved ? "Unsave trip" : "Save trip"}
        >
          {isSaved ? (
            <AiFillHeart className="h-5 w-5 text-pink-600" />
          ) : (
            <AiOutlineHeart className="h-5 w-5 text-gray-900 dark:text-gray-200" />
          )}
        </button>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Header */}
        <div className="mb-2 flex items-start justify-between">
          <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
            <FiMapPin className="h-5 w-5 text-blue-600" />
            <span>{destination}</span>
          </h3>
        </div>

        {/* Meta */}
        <div className="mb-3 space-y-2 text-sm text-gray-600 dark:text-gray-300">
          <div className="flex items-center gap-2">
            <FiCalendar className="h-4 w-4 text-blue-600" />
            <span>{dates}</span>
          </div>
          <div className="flex items-center gap-2">
            <FiDollarSign className="h-4 w-4 text-blue-600" />
            <span>{budget}</span>
          </div>
          <div className="flex items-center gap-2">
            <FiUsers className="h-4 w-4 text-blue-600" />
            <span>Hosted by {hostName}</span>
          </div>
        </div>

        {/* Interests */}
        <div className="flex flex-wrap gap-1.5">
          {interests.slice(0, 3).map((interest, idx) => (
            <span
              key={`${interest}-${idx}`}
              className="inline-flex items-center rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-800 dark:bg-gray-800 dark:text-gray-200"
            >
              {interest}
            </span>
          ))}
          {interests.length > 3 && (
            <span className="inline-flex items-center rounded-full border border-gray-300 px-2.5 py-1 text-xs font-medium text-gray-700 dark:border-gray-700 dark:text-gray-200">
              +{interests.length - 3}
            </span>
          )}
        </div>
      </div>

      {/* Footer actions */}
      <div className="grid grid-cols-2 gap-2 p-4 pt-0">
        <button
          type="button"
          className="inline-flex items-center justify-center gap-2 rounded-md bg-blue-600 px-3 py-2 text-sm font-medium text-white hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
          <FiMessageCircle className="h-4 w-4" />
          Chat
        </button>
        <button
          type="button"
          className="inline-flex items-center justify-center gap-2 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-900 hover:bg-gray-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-400 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100 dark:hover:bg-gray-800"
        >
          View Details
        </button>
      </div>
    </div>
  );
};

export default TripCard;
