import React, { useState } from 'react';

const DestinationCard = ({ destination }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="group cursor-pointer transform hover:scale-105 transition-all duration-300"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => alert(`Exploring ${destination.name}!`)}
    >
      <div className="relative overflow-hidden rounded-2xl shadow-xl">
        <div className={`h-80 ${destination.gradient} flex items-center justify-center`}>
          <div className="text-center text-white">
            <div className="text-6xl mb-4">{destination.icon}</div>
            <h3 className="text-2xl font-bold">{destination.name}</h3>
            <p className="mt-2 opacity-90">{destination.description}</p>
          </div>
        </div>
        <div className={`absolute inset-0 bg-black transition-opacity ${isHovered ? 'opacity-20' : 'opacity-0'}`}></div>
        <div className={`absolute bottom-4 left-4 right-4 text-white transition-opacity ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
          <div className="bg-black bg-opacity-50 rounded-lg p-4">
            <p className="text-sm">{destination.details}</p>
            <div className="flex justify-between items-center mt-2">
              <span className="text-xs">{destination.price}</span>
              <span className="text-xs">{destination.rating}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DestinationCard;