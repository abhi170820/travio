import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer.jsx";


// Pages

import Community from "./pages/Community.jsx";

import ExploreTrip from "./pages/ExploreTrip.jsx";
import MyTrips from "./pages/MyTrips.jsx";
import Nearby from "./pages/Nearby.jsx";
import Profile from "./pages/Profile.jsx";
import Safety from "./pages/Safety.jsx";
import TripCard from "./pages/TripCard.jsx";
import Home from "./pages/Home.jsx";
import CreateTrip from "./pages/CreateTrip.jsx";
import UserProfilePage from "./pages/UserProfilePage.jsx";

const App = () => {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">

        <Navbar/>

        <main className="flex-grow mt-[15px]">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/community" element={<Community />} />
            <Route path="/createtrip" element={<CreateTrip/>} />
            <Route path="/exploretrip" element={<ExploreTrip/>} />
            <Route path="/myTrips" element={<MyTrips />} />
            <Route path="/nearby" element={<Nearby />} />
             <Route path="/safety" element={<Safety />} />
            <Route path="/tripcard" element={<TripCard />} />
            <Route path="/profile" element={<UserProfilePage />} />
          </Routes>
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </Router>
  );
};

export default App;