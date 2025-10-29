import React from 'react';
import { TeamSection } from './TeamSection';
import AnimatedBackground from './AnimatedBackground';

interface AboutUsPageProps {
  onMemberClick: (slug: string) => void;
}

export const AboutUsPage: React.FC<AboutUsPageProps> = ({ onMemberClick }) => {
  return (
    <div className="pt-24 pb-12 bg-black/20 relative overflow-hidden min-h-screen">
      <AnimatedBackground />
      <div className="relative z-10">
        <section id="about" className="section py-12">
          <div className="container mx-auto px-6">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                Welcome to Apiezy
              </h1>
              <div className="mt-4 w-24 h-1 bg-brand-orange mx-auto rounded"></div>
            </div>

            <div className="max-w-4xl mx-auto space-y-12">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-brand-orange mb-4">Mission</h2>
                <p className="text-lg text-slate-300 leading-relaxed">
                  Provide Al based intelligent and complete test automation for all aspects of API testing including security testing, API development and debugging in a quick and simple, easy to use environment with blazing fast onboarding. you debug issues across services.
                </p>
              </div>
              
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-brand-orange mb-4">People</h2>
                <p className="text-lg text-slate-300 leading-relaxed">
                  Passionate about easing developer’s life in an API-first world. We are ex-Citrix, ex-Avaya, open-source contributors, worked with Fortune 500 companies like Visa, Macys, Waste Management, authored a book on Java testing, experts in Al, cloud, security, networking, extensive startup experience and creators of highly successful enterprise software for many years.
                </p>
              </div>
            </div>
          </div>
        </section>
        
        <TeamSection onMemberClick={onMemberClick} />
      </div>
    </div>
  );
};
