import React from 'react';

export const ProductOverviewSection: React.FC = () => {
  return (
    <section id="overview" className="section py-20 bg-brand-dark-blue">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-100 mb-4">Product Overview</h2>
        <div className="mt-2 mb-8 w-24 h-1 bg-brand-orange mx-auto rounded"></div>
        <p className="text-lg md:text-xl text-slate-300 max-w-4xl mx-auto">
          With <span className="bg-brand-orange/20 text-white px-2 py-1 rounded-md font-medium">little or no code changes</span>, apiezy's patent pending technology automates the discovery of APIs, generation and maintenance of test cases; including security, negative and regression test cases, and test scenarios.
        </p>
      </div>
    </section>
  );
};