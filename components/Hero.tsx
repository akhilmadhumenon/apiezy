import React, { useRef, useCallback, useEffect } from 'react';
import AnimatedBackground from './AnimatedBackground';

interface HeroProps {
  onNavClick: (page: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavClick }) => {
  const scrollRef = useRef<number | null>(null);

  const cancelScroll = useCallback(() => {
    if (scrollRef.current) {
      cancelAnimationFrame(scrollRef.current);
      scrollRef.current = null;
    }
    window.removeEventListener('wheel', cancelScroll);
    window.removeEventListener('touchstart', cancelScroll);
    window.removeEventListener('mousedown', cancelScroll);
  }, []);

  useEffect(() => {
    return () => {
      cancelScroll();
    };
  }, [cancelScroll]);

  const handleGetStartedClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    cancelScroll();

    const duration = 15000; // 15 seconds for a slow scroll
    const startPosition = window.scrollY;
    const distance = document.documentElement.scrollHeight - window.innerHeight - startPosition;
    let startTime: number | null = null;

    if (distance <= 0) return;

    const animation = (currentTime: number) => {
      if (startTime === null) startTime = currentTime;
      const timeElapsed = currentTime - startTime;
      const run = Math.min(timeElapsed / duration, 1);
      
      const ease = run < 0.5 ? 4 * run * run * run : 1 - Math.pow(-2 * run + 2, 3) / 2;
      
      window.scrollTo(0, startPosition + distance * ease);

      if (timeElapsed < duration) {
        scrollRef.current = requestAnimationFrame(animation);
      } else {
        cancelScroll();
      }
    };
    
    window.addEventListener('wheel', cancelScroll, { passive: true });
    window.addEventListener('touchstart', cancelScroll, { passive: true });
    window.addEventListener('mousedown', cancelScroll, { passive: true });

    scrollRef.current = requestAnimationFrame(animation);
  };
  
  const handleLearnMoreClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onNavClick('Features');
  };
  
  const rotatingWords = [
    "API Testing Platform",
    "API Discovery",
    "Test Generation",
    "Security Testing",
    "API Maintenance",
    "Security Posturing",
    "API Flight Recorder",
  ];
  // Add the first item to the end for a seamless loop
  const loopedWords = [...rotatingWords, rotatingWords[0]];
  // Find the longest word to prevent layout shifts
  const longestWord = rotatingWords.reduce(
    (a, b) => (a.length > b.length ? a : b),
    ""
  );

  return (
    <section id="home" className="section relative min-h-screen flex items-center justify-center bg-brand-dark-blue overflow-hidden">
      <AnimatedBackground />
      <div className="container mx-auto px-6 text-center z-10">
        <h1 className="text-3xl sm:text-4xl md:text-6xl font-extrabold text-white leading-tight mb-4 flex flex-col justify-center items-center gap-y-2">
          <span>AI-Powered</span>
          <span className="relative inline-block text-brand-orange h-[1.25em] overflow-hidden">
            <span className="absolute inset-0 animate-rotate-words">
              {loopedWords.map((word, index) => (
                <span key={index} className="block h-[1.25em] leading-tight whitespace-nowrap">
                  {word}
                </span>
              ))}
            </span>
            <span className="invisible whitespace-nowrap">{longestWord}</span>
          </span>
        </h1>
        <p className="text-lg md:text-xl text-slate-300 max-w-3xl mx-auto mb-8 animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
          With <span className="bg-brand-orange/20 text-white px-2 py-1 rounded-md font-medium">little or no code changes</span>, apiezy's patent pending technology automates the discovery of APIs, generation and maintenance of test cases.
        </p>
        <div className="animate-fade-in-up flex flex-col sm:flex-row justify-center items-center gap-4 max-w-xs mx-auto sm:max-w-none" style={{ animationDelay: '1.2s' }}>
            <a
              href="#"
              onClick={handleGetStartedClick}
              className="w-full sm:w-auto text-center bg-brand-orange text-white px-8 py-3 rounded-lg font-semibold hover:bg-orange-500 transition-transform transform hover:scale-105 duration-500 ease-in-out shadow-lg"
            >
              Get Started
            </a>
            <a
              href="#"
              onClick={handleLearnMoreClick}
              className="w-full sm:w-auto text-center bg-brand-dark-blue/50 text-brand-light-blue px-8 py-3 rounded-lg font-semibold hover:bg-slate-700 transition-transform transform hover:scale-105 duration-300 ease-in-out border border-slate-600 shadow-lg"
            >
              Explore Features
            </a>
        </div>
      </div>
       <style>{`
        @keyframes rotate-words {
          0%, 9.52% { transform: translateY(0); }
          14.28%, 23.8% { transform: translateY(-1.25em); }
          28.56%, 38.08% { transform: translateY(-2.5em); }
          42.84%, 52.36% { transform: translateY(-3.75em); }
          57.12%, 66.64% { transform: translateY(-5em); }
          71.4%, 80.92% { transform: translateY(-6.25em); }
          85.68%, 95.2% { transform: translateY(-7.5em); }
          100% { transform: translateY(-8.75em); }
        }
        .animate-rotate-words {
          animation: rotate-words 10.5s infinite;
        }
        .animate-rotate-words > span {
          display: flex;
          align-items: center;
          justify-content: center;
        }
        @keyframes fade-in-up {
          from {
            transform: translateY(20px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.6s ease-out forwards;
          opacity: 0;
        }
      `}</style>
    </section>
  );
};