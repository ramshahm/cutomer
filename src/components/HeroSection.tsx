import React from 'react';
import SearchBar from './SearchBar';

const HeroSection = () => {
  return (
    <section className="bg-gradient-to-br from-blue-500 via-blue-600 to-blue-700 py-16 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-8 leading-tight">
          How can we help you?
        </h1>
        <SearchBar />
      </div>
    </section>
  );
};

export default HeroSection;