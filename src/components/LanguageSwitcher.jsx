import React, { useState } from 'react';

const LanguageSwitcher = () => {
  const [currentLanguage, setCurrentLanguage] = useState('english');
  const [showNotification, setShowNotification] = useState(false);

  const switchLanguage = (language) => {
    setCurrentLanguage(language);
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 3000);
  };

  return (
    <div className="mt-8">
      <h3 className="text-xl font-semibold mb-4 text-white">Languages Supported</h3>
      <div className="flex space-x-4">
        <button
          onClick={() => switchLanguage('english')}
          className={`px-4 py-2 rounded-lg transition-colors ${
              currentLanguage === 'english'
                ? 'bg-amber-600 text-white'
                : 'bg-gray-700 text-white hover:bg-gray-600'
            }`}
        >
          🇺🇸 English
        </button>
        <button
          onClick={() => switchLanguage('khmer')}
          className={`px-4 py-2 rounded-lg transition-colors ${
              currentLanguage === 'khmer'
                ? 'bg-amber-600 text-white'
                : 'bg-gray-700 text-white hover:bg-gray-600'
            }`}
        >
          🇰🇭 ខ្មែរ (Khmer)
        </button>
      </div>

      {showNotification && (
        <div className="fixed top-20 right-4 bg-green-600 text-white px-4 py-2 rounded-lg shadow-lg z-50 animate-pulse">
          Language changed to {currentLanguage === 'english' ? 'English' : 'Khmer'}
        </div>
      )}
    </div>
  );
};

export default LanguageSwitcher;