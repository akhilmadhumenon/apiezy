import React from 'react';
import { MAINTAIN_FEATURES } from '../constants';

const FeatureCard: React.FC<{ title: string; description: string; icon: React.ReactNode }> = ({ title, description, icon }) => (
  <div className="flex items-start space-x-4 p-4">
    <div className="flex-shrink-0 bg-brand-light-blue/10 text-brand-light-blue rounded-full p-3">
        {icon}
    </div>
    <div>
      <h3 className="text-lg font-bold text-slate-100 mb-1">{title}</h3>
      <p className="text-slate-300">{description}</p>
    </div>
  </div>
);

const FeatureIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M12 6V3m0 18v-3m6-7h-3m-6 0H6" />
    </svg>
)

export const MaintainSection: React.FC = () => {
  return (
    <section id="features" className="section py-20 bg-black/20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-100">Features</h2>
          <p className="text-lg text-slate-400 mt-2">Everything you need to automate your API lifecycle.</p>
          <div className="mt-4 w-24 h-1 bg-brand-orange mx-auto rounded"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
          {MAINTAIN_FEATURES.map((feature, index) => (
            <FeatureCard key={index} title={feature.title} description={feature.description} icon={<FeatureIcon />} />
          ))}
        </div>
      </div>
    </section>
  );
};