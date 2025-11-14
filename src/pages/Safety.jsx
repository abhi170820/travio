import React, { useState, useRef, useEffect } from "react";

import {
  FiShield,
  FiAlertTriangle,
  FiPhone,
  FiMapPin,
  FiBell,
  FiHeart,
  FiUsers,
} from "react-icons/fi";

const SOS_NUMBER = "108"; // <- change this to whatever emergency number you want

const Safety = () => {
  const [isHolding, setIsHolding] = useState(false);
  const [sosActivated, setSosActivated] = useState(false);

  const holdTimeoutRef = useRef(null);
  const didActivateRef = useRef(false);

  const HOLD_DURATION = 3000; // 3 seconds

  const triggerPhoneCall = () => {
    // Clean the number in case you pass something like "+91 108"
    const phoneNumber = SOS_NUMBER.replace(/[^\d+]/g, "");
    if (!phoneNumber) return;

    // This opens the dialer on mobile with the number ready to call
    window.location.href = `tel:${phoneNumber}`;
  };

  const handleActivateSOS = () => {
    didActivateRef.current = true;
    setSosActivated(true);

    // Call trigger
    triggerPhoneCall();
  };

  const startHold = () => {
    if (holdTimeoutRef.current !== null) return;

    setIsHolding(true);
    didActivateRef.current = false;

    holdTimeoutRef.current = window.setTimeout(() => {
      holdTimeoutRef.current = null;
      setIsHolding(false);
      handleActivateSOS();
    }, HOLD_DURATION);
  };

  const endHold = () => {
    setIsHolding(false);
    if (holdTimeoutRef.current !== null) {
      clearTimeout(holdTimeoutRef.current);
      holdTimeoutRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      if (holdTimeoutRef.current !== null) {
        clearTimeout(holdTimeoutRef.current);
      }
    };
  }, []);

  const handleClick = () => {
    // If long-press already fired, don't fire again
    if (didActivateRef.current) return;

    const confirmImmediate = window.confirm(
      `Do you want to activate SOS and call ${SOS_NUMBER}?`
    );
    if (confirmImmediate) {
      handleActivateSOS();
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <main className="flex-1">
        <div className="max-w-5xl mx-auto px-4 py-8 sm:py-10 lg:py-12">
          {/* Header */}
          <header className="mb-8 sm:mb-10">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-3 flex items-center gap-3 flex-wrap">
              <FiShield className="h-10 w-10 text-indigo-600" />
              <span>Safety &amp; SOS</span>
            </h1>
            <p className="text-base sm:text-lg text-gray-600 max-w-2xl">
              Your safety is our top priority. Access emergency services and safety features here.
            </p>
          </header>

          {/* Emergency SOS */}
          <section className="mb-8">
            <div className="border border-red-200 bg-red-50 rounded-2xl p-5 sm:p-6 shadow-sm">
              <div className="mb-4">
                <h2 className="flex items-center gap-2 text-lg sm:text-xl font-semibold text-red-700">
                  <FiAlertTriangle className="h-6 w-6" />
                  <span>Emergency SOS</span>
                </h2>
                <p className="text-sm sm:text-base text-red-700/80 mt-1">
                  Press and hold for 3 seconds to activate SOS and call your emergency number,
                  or tap once to confirm and send SOS.
                </p>
              </div>

              <button
                className={`w-full rounded-xl bg-red-600 hover:bg-red-700 text-white text-lg sm:text-xl font-semibold py-4 sm:py-5 transition shadow-lg active:scale-[0.99] relative ${
                  isHolding ? "ring-4 ring-red-300" : ""
                } ${sosActivated ? "opacity-90" : ""}`}
                onMouseDown={startHold}
                onMouseUp={endHold}
                onMouseLeave={endHold}
                onTouchStart={startHold}
                onTouchEnd={endHold}
                onTouchCancel={endHold}
                onClick={handleClick}
              >
                <div className="flex items-center justify-center gap-2">
                  <FiAlertTriangle className="h-6 w-6" />
                  <span>{sosActivated ? "SOS ACTIVATED" : "ACTIVATE SOS"}</span>
                </div>
              </button>

              <p className="text-xs sm:text-sm text-gray-600 mt-3 text-center">
                {sosActivated
                  ? `SOS is active. Calling ${SOS_NUMBER} and sharing your situation.`
                  : isHolding
                  ? "Keep holding… SOS will trigger after 3 seconds."
                  : `This will try to call ${SOS_NUMBER} and alert your emergency contacts.`}
              </p>
            </div>
          </section>

          {/* Safety Features Grid */}
          <section className="mb-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
              {/* Live Location Sharing */}
              <div className="rounded-2xl bg-white shadow-sm hover:shadow-md transition p-5 sm:p-6">
                <div className="flex items-center gap-2 mb-3">
                  <FiMapPin className="h-5 w-5 text-indigo-600" />
                  <h3 className="text-lg font-semibold">Live Location Sharing</h3>
                </div>
                <p className="text-sm sm:text-base text-gray-600 mb-4">
                  Share your real-time location with trusted contacts while you travel.
                </p>
                <button className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm sm:text-base font-medium text-gray-800 hover:bg-gray-50 transition">
                  Manage Location Sharing
                </button>
              </div>

              {/* Check-In Reminders */}
              <div className="rounded-2xl bg-white shadow-sm hover:shadow-md transition p-5 sm:p-6">
                <div className="flex items-center gap-2 mb-3">
                  <FiBell className="h-5 w-5 text-indigo-600" />
                  <h3 className="text-lg font-semibold">Check-In Reminders</h3>
                </div>
                <p className="text-sm sm:text-base text-gray-600 mb-4">
                  Set up periodic check-ins so your contacts know you're safe.
                </p>
                <button className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm sm:text-base font-medium text-gray-800 hover:bg-gray-50 transition">
                  Set Up Check-Ins
                </button>
              </div>

              {/* Emergency Contacts */}
              <div className="rounded-2xl bg-white shadow-sm hover:shadow-md transition p-5 sm:p-6">
                <div className="flex items-center gap-2 mb-3">
                  <FiPhone className="h-5 w-5 text-indigo-600" />
                  <h3 className="text-lg font-semibold">Emergency Contacts</h3>
                </div>
                <p className="text-sm sm:text-base text-gray-600 mb-4">
                  Add trusted contacts who will be notified in case of an emergency.
                </p>
                <button className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm sm:text-base font-medium text-gray-800 hover:bg-gray-50 transition">
                  Manage Contacts
                </button>
              </div>

              {/* Travel Insurance */}
              <div className="rounded-2xl bg-white shadow-sm hover:shadow-md transition p-5 sm:p-6">
                <div className="flex items-center gap-2 mb-3">
                  <FiHeart className="h-5 w-5 text-indigo-600" />
                  <h3 className="text-lg font-semibold">Travel Insurance</h3>
                </div>
                <p className="text-sm sm:text-base text-gray-600 mb-4">
                  Get comprehensive travel insurance from our trusted partners.
                </p>
                <button className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm sm:text-base font-medium text-gray-800 hover:bg-gray-50 transition">
                  View Plans
                </button>
              </div>
            </div>
          </section>

          {/* Safety Tips */}
          <section className="mb-8">
            <div className="rounded-2xl bg-white shadow-sm p-5 sm:p-6">
              <h2 className="text-xl sm:text-2xl font-semibold mb-4">Safety Tips for Travelers</h2>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <FiShield className="h-5 w-5 text-indigo-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold mb-1 text-sm sm:text-base">
                      Meet in public places
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600">
                      Always meet travel companions for the first time in public, well-lit areas.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <FiUsers className="h-5 w-5 text-indigo-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold mb-1 text-sm sm:text-base">
                      Verify travel partners
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600">
                      Check reviews, profiles, and verification badges before you commit to a trip.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <FiMapPin className="h-5 w-5 text-indigo-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold mb-1 text-sm sm:text-base">
                      Share your itinerary
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600">
                      Keep friends and family updated about your route, stays, and check-in times.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <FiPhone className="h-5 w-5 text-indigo-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold mb-1 text-sm sm:text-base">
                      Know local emergency numbers
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600">
                      Save important local emergency numbers before you arrive at your destination.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Emergency Services */}
          <section className="mb-4 sm:mb-6">
            <div className="rounded-2xl bg-white shadow-sm p-5 sm:p-6">
              <h2 className="text-xl sm:text-2xl font-semibold mb-4">
                Important Emergency Numbers
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="text-center p-4 rounded-xl bg-gray-50">
                  <FiPhone className="h-8 w-8 text-red-600 mx-auto mb-2" />
                  <p className="font-semibold text-sm sm:text-base">Police</p>
                  <p className="text-2xl sm:text-3xl font-bold tracking-wide">100</p>
                </div>
                <div className="text-center p-4 rounded-xl bg-gray-50">
                  <FiHeart className="h-8 w-8 text-red-600 mx-auto mb-2" />
                  <p className="font-semibold text-sm sm:text-base">Medical</p>
                  <p className="text-2xl sm:text-3xl font-bold tracking-wide">108</p>
                </div>
                <div className="text-center p-4 rounded-xl bg-gray-50">
                  <FiAlertTriangle className="h-8 w-8 text-red-600 mx-auto mb-2" />
                  <p className="font-semibold text-sm sm:text-base">Fire</p>
                  <p className="text-2xl sm:text-3xl font-bold tracking-wide">101</p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default Safety;
