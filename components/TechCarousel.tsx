import React from 'react';

const logos = [
    { src: '/icons/4.svg', name: 'Python' },
    { src: '/icons/3.svg', name: 'Java' },
    { src: '/icons/5.svg', name: 'Docker' },
    { src: '/icons/9.svg', name: 'AWS' },
    { src: '/icons/11.svg', name: 'Kafka' },
    { src: '/icons/13.svg', name: 'PHP' },
    { src: '/icons/2.svg', name: 'Node.js' },
    { src: '/icons/12.svg', name: 'Kubernetes' },
    { src: '/icons/6.svg', name: 'Microsoft' },
];

export const TechCarousel: React.FC = () => {
  const extendedLogos = [...logos, ...logos];

  return (
    <section className="py-20 bg-brand-dark-blue overflow-hidden">
        <div className="container mx-auto px-6 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-100 mb-4">Any language, any platform, any cloud.</h2>
             <div className="mt-2 mb-12 w-24 h-1 bg-brand-orange mx-auto rounded"></div>
             <div className="relative h-24 flex items-center" style={{ maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)' }}>
                <div className="flex animate-scroll">
                    {extendedLogos.map(({ src, name }, index) => (
                        <div key={index} className="w-47.9 flex-shrink-0 flex justify-center items-center mx-4" title={name}>
                            <img src={src} alt={name} className="h-20 w-auto" />
                        </div>
                    ))}
                </div>
             </div>
        </div>
        <style>{`
            @keyframes scroll {
                0% { transform: translateX(0); }
                100% { transform: translateX(-50%); }
            }
            .animate-scroll {
                animation: scroll 10s linear infinite;
            }
        `}</style>
    </section>
  );
};