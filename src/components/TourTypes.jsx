import React, { useState } from 'react';

const TourTypes = () => {
  const [selectedTour, setSelectedTour] = useState(null);

  const tourTypes = [
    {
      icon: "🏛️",
      title: "Cultural & Temples",
      description: "Ancient temples, traditional villages, and cultural immersion",
      count: "15 tours available"
    },
    {
      icon: "🌿",
      title: "Nature & Wildlife",
      description: "National parks, wildlife spotting, and eco-adventures",
      count: "12 tours available"
    },
    {
      icon: "🚵",
      title: "Adventure",
      description: "Trekking, cycling, kayaking, and adrenaline activities",
      count: "8 tours available"
    },
    {
      icon: "🍜",
      title: "Food & Markets",
      description: "Culinary tours, cooking classes, and local markets",
      count: "10 tours available"
    }
  ];

  return (
    <section id="tours" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Choose Your Adventure</h2>
          <p className="text-xl text-gray-600">Tailored experiences for every traveler</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {tourTypes.map((tour, index) => (
            <div
              key={index}
              className={`bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all cursor-pointer transform hover:scale-105 ${selectedTour === index ? 'ring-2 ring-amber-500' : ''}`}
              onClick={() => setSelectedTour(selectedTour === index ? null : index)}
            >
              <div className="text-4xl mb-4">{tour.icon}</div>
              <h3 className="text-xl font-bold mb-2">{tour.title}</h3>
              <p className="text-gray-600 mb-4">{tour.description}</p>
              <div className="text-sm text-amber-600 font-medium">{tour.count}</div>
              {selectedTour === index && (
                <button className="mt-4 w-full bg-amber-600 text-white py-2 rounded-lg hover:bg-amber-700 transition-colors">
                  View Tours
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TourTypes;