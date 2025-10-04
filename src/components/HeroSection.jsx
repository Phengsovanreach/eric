import React, { useState } from 'react';

const HeroSection = () => {
  const [searchData, setSearchData] = useState({
    destination: 'All Provinces',
    experience: 'All Types'
  });

  const handleSearch = () => {
    alert(`Searching for ${searchData.experience} tours in ${searchData.destination}`);
  };

  return (
    <section className="relative flex items-center justify-center min-h-screen overflow-hidden text-white hero-bg">
      <div className="absolute inset-0 bg-black opacity-20"></div>
      <div className="relative z-10 max-w-4xl px-4 mx-auto text-center">
        <h1 className="mb-6 text-5xl font-bold md:text-7xl fade-in">Discover Cambodia's Hidden Gems</h1>
        <p className="mb-8 text-xl md:text-2xl fade-in">Explore ancient temples, pristine nature, and vibrant culture with authentic local experiences</p>

        {/* Quick Search */}
        <div className="max-w-2xl p-6 mx-auto mb-8 bg-white shadow-2xl rounded-2xl floating-card">
          <div className="grid gap-4 md:grid-cols-3">
            <div>
              <label className="block mb-2 text-sm font-medium text-gray-700">Destination</label>
              <select
                value={searchData.destination}
                onChange={(e) => setSearchData({...searchData, destination: e.target.value})}
                className="w-full p-3 text-gray-700 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              >
                <option>All Provinces</option>
                <option>Siem Reap (Angkor)</option>
                <option>Phnom Penh</option>
                <option>Sihanoukville</option>
                <option>Battambang</option>
                <option>Kampot</option>
              </select>
            </div>
            <div>
              <label className="block mb-2 text-sm font-medium text-gray-700">Experience Type</label>
              <select
                value={searchData.experience}
                onChange={(e) => setSearchData({...searchData, experience: e.target.value})}
                className="w-full p-3 text-gray-700 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              >
                <option>All Types</option>
                <option>Cultural & Temples</option>
                <option>Nature & Wildlife</option>
                <option>Adventure</option>
                <option>Food & Markets</option>
              </select>
            </div>
            <div className="flex items-end">
              <button
                onClick={handleSearch}
                className="w-full p-3 font-medium text-white transition-colors rounded-lg bg-amber-600 hover:bg-amber-700"
              >
                🔍 Search Tours
              </button>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex flex-wrap justify-center gap-4">
          <button className="px-6 py-3 text-white transition-all bg-white rounded-full bg-opacity-20 backdrop-blur-sm hover:bg-opacity-30">
            🏛️ Top Destinations
          </button>
          <button className="px-6 py-3 text-white transition-all bg-white rounded-full bg-opacity-20 backdrop-blur-sm hover:bg-opacity-30">
            📖 Featured Stories
          </button>
          <button className="px-6 py-3 text-white transition-all bg-white rounded-full bg-opacity-20 backdrop-blur-sm hover:bg-opacity-30">
            🗺️ Interactive Map
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;