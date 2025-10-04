import React from 'react';
import DestinationCard from './DestinationCard';

const FeaturedDestinations = () => {
  const destinations = [
    {
      name: "Angkor Wat Complex",
      description: "Ancient Khmer Empire temples",
      icon: "🏛️",
      gradient: "bg-gradient-to-br from-amber-400 to-orange-600",
      details: "Explore the world's largest religious monument and UNESCO World Heritage site",
      price: "From $45/day",
      rating: "⭐ 4.9 (2,847 reviews)"
    },
    {
      name: "Phnom Penh",
      description: "Capital city & Royal Palace",
      icon: "🏙️",
      gradient: "bg-gradient-to-br from-blue-400 to-purple-600",
      details: "Discover the vibrant capital with its rich history and modern culture",
      price: "From $35/day",
      rating: "⭐ 4.7 (1,923 reviews)"
    },
    {
      name: "Coastal Paradise",
      description: "Beaches & island adventures",
      icon: "🏖️",
      gradient: "bg-gradient-to-br from-teal-400 to-blue-600",
      details: "Pristine beaches, tropical islands, and coastal adventures await",
      price: "From $55/day",
      rating: "⭐ 4.8 (1,456 reviews)"
    }
  ];

  return (
    <section id="destinations" className="py-20 bg-white">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-bold text-gray-900">Iconic Destinations</h2>
          <p className="text-xl text-gray-600">From ancient wonders to natural paradises</p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {destinations.map((destination, index) => (
            <DestinationCard key={index} destination={destination} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedDestinations;