import React from 'react';
import { TEAM_BIOS } from '../constants';
import AnimatedBackground from './AnimatedBackground';

interface BioPageProps {
  bioSlug: string;
  onBack: () => void;
}

export const BioPage: React.FC<BioPageProps> = ({ bioSlug, onBack }) => {
  const bio = TEAM_BIOS[bioSlug];

  const handleBackClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onBack();
  };

  if (!bio) {
    return (
      <div className="container mx-auto px-6 flex items-center justify-center min-h-[calc(100vh-160px)]">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-white mb-4">Bio will be updated soon!</h1>
          <a
              href="#"
              onClick={handleBackClick}
              className="font-semibold text-brand-orange hover:text-orange-400"
          >
              &larr; Back to About Us
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-12 bg-brand-dark-blue min-h-screen relative overflow-hidden">
      <AnimatedBackground />
      <div className="relative z-10 container mx-auto px-6 max-w-5xl">
        <a
          href="#"
          onClick={handleBackClick}
          className="inline-block mb-8 font-semibold text-brand-orange hover:text-orange-400 transition-colors"
        >
          &larr; Back to About Us
        </a>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 md:items-center">
          {/* Left Side: Image */}
          <div className="md:col-span-1 flex justify-center">
            <img 
              src={bio.imageUrl} 
              alt={bio.name} 
              className="w-48 h-48 md:w-64 md:h-64 rounded-full shadow-xl object-cover border-4 border-brand-light-blue/30"
            />
          </div>

          {/* Right Side: Content */}
          <div className="md:col-span-2">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 text-center md:text-left">
              {bio.name}
            </h1>
            <article className="text-lg text-slate-300 leading-relaxed space-y-6">
              {bio.content.split('\n').map((paragraph, index) => (
                paragraph.trim() && <p key={index}>{paragraph}</p>
              ))}
            </article>
          </div>
        </div>
      </div>
    </div>
  );
};
