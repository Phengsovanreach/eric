import React, { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import HeroSection from './components/HeroSection';
import FeaturedDestinations from './components/FeaturedDestinations';
import TourTypes from './components/TourTypes';
import ContactForm from './components/ContactForm';
import LanguageSwitcher from './components/LanguageSwitcher';

const CambodiaExplorerApp = () => {
  const [activeSection, setActiveSection] = useState('destinations');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['destinations', 'tours', 'practical', 'stories', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="bg-gray-50">
      <Navigation activeSection={activeSection} setActiveSection={setActiveSection} />
      <HeroSection />
      <FeaturedDestinations />
      <TourTypes />

      {/* Practical Information Section */}
      <section id="practical" className="py-20 bg-gray-50">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-4xl font-bold text-gray-900">Plan Your Journey</h2>
            <p className="text-xl text-gray-600">Everything you need to know for a smooth trip</p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            <div className="p-8 bg-white shadow-lg rounded-xl">
              <div className="mb-4 text-4xl">📋</div>
              <h3 className="mb-4 text-2xl font-bold">Visa & Entry</h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start">
                  <span className="mr-2 text-green-500">✓</span>
                  <span>Visa on arrival available ($30 USD)</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 text-green-500">✓</span>
                  <span>E-visa option online</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 text-green-500">✓</span>
                  <span>Passport valid 6+ months</span>
                </li>
              </ul>
              <button className="w-full py-3 mt-6 text-white transition-colors rounded-lg bg-amber-600 hover:bg-amber-700">
                Visa Guide
              </button>
            </div>
            {/* The rest of the practical info cards go here... */}
          </div>
        </div>
      </section>

      {/* Stories Section (Placeholder) */}
      <section id="stories" className="py-20 bg-white min-h-[400px] flex items-center justify-center">
        <h2 className="text-4xl font-bold text-gray-900">Stories & Blog (Content Placeholder)</h2>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-900">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-4xl font-bold text-white">Ready to Explore?</h2>
            <p className="text-xl text-gray-400">Get in touch to start planning your custom tour.</p>
          </div>
          <div className="grid items-start gap-12 md:grid-cols-2">
            <ContactForm />
            <div>
              <div className="space-y-4 text-white">
                <p className="text-lg">
                  📞 Call us: <span className="font-semibold text-amber-400">+855 962 843 166</span>
                </p>
                <p className="text-lg">
                  ✉️ Email us: <span className="font-semibold text-amber-400">ericmorgan@gmail.com</span>
                </p>
                <p className="text-lg">
                  📍 Head Office: <span className="font-semibold text-amber-400">Siem Reap, Cambodia</span>
                </p>
              </div>
              <LanguageSwitcher />
            </div>
          </div>
        </div>
      </section>

      {/* Footer (New Component for completion) */}
      <footer className="py-8 text-white bg-gray-800">
        <div className="px-4 mx-auto text-sm text-center text-gray-400 max-w-7xl sm:px-6 lg:px-8">
          &copy; {new Date().getFullYear()} Cambodia Explorer. All rights reserved. | Privacy Policy | Terms of Use
        </div>
      </footer>

    </div>
  );
};

export default CambodiaExplorerApp;