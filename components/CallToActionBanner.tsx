import React from 'react';

export const CallToActionBanner: React.FC = () => {
  return (
    <section className="bg-brand-orange">
      <div className="container mx-auto px-6 py-8 text-center">
        <h2 className="text-xl md:text-2xl font-bold text-white">
          Savings of 80% of your API Testing Costs - <span className="bg-black/20 px-3 py-1 rounded-lg">No Coding Required.</span>
        </h2>
      </div>
    </section>
  );
};