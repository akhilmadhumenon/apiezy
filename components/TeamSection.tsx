import React from 'react';
import { TEAM_MEMBERS } from '../constants';

interface TeamMemberCardProps {
  name: string;
  title: string;
  imageUrl: string;
  slug: string;
  onClick: (slug: string) => void;
}

const TeamMemberCard: React.FC<TeamMemberCardProps> = ({ name, title, imageUrl, slug, onClick }) => (
  <button 
    onClick={() => onClick(slug)} 
    className="text-center transition-transform transform hover:scale-105 duration-500 ease-in-out group focus:outline-none focus:ring-2 focus:ring-brand-orange rounded-lg"
    aria-label={`View bio for ${name}`}
  >
    <img src={imageUrl} alt={name} className="w-32 h-32 rounded-full mx-auto mb-4 shadow-lg object-cover border-4 border-brand-light-blue/30 group-hover:border-brand-orange transition-colors duration-300" />
    <h3 className="text-xl font-bold text-slate-100 group-hover:text-brand-orange transition-colors duration-300">{name}</h3>
    <p className="text-slate-400">{title}</p>
  </button>
);

interface TeamSectionProps {
  onMemberClick?: (slug: string) => void;
}

export const TeamSection: React.FC<TeamSectionProps> = ({ onMemberClick }) => {
  return (
    <section id="team" className="section py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-100">Meet Our Team</h2>
          <p className="text-lg text-slate-400 mt-2">The minds behind the innovation at Apiezy.</p>
          <div className="mt-4 w-24 h-1 bg-brand-orange mx-auto rounded"></div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 max-w-6xl mx-auto">
          {TEAM_MEMBERS.map((member, index) => (
            <TeamMemberCard 
              key={index} 
              name={member.name} 
              title={member.title} 
              imageUrl={member.imageUrl}
              slug={member.slug}
              onClick={onMemberClick || (() => {})}
            />
          ))}
        </div>
      </div>
    </section>
  );
};