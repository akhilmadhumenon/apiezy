import React, { useState, useEffect } from 'react';

interface NavLink {
  name: string;
  href: string; // This is now a page identifier
}

interface HeaderProps {
  navLinks: NavLink[];
  currentPage: string;
  onNavClick: (page: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ navLinks, currentPage, onNavClick }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, page: string) => {
    e.preventDefault();
    onNavClick(page);
    setIsMenuOpen(false);
    window.scrollTo(0, 0);
  };

  const baseClasses = 'fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out';
  const scrolledClasses = 'bg-brand-dark-blue/80 backdrop-blur-lg shadow-md';
  const unscrolledClasses = 'bg-transparent';

  return (
    <header className={`${baseClasses} ${isScrolled || currentPage !== 'Home' ? scrolledClasses : unscrolledClasses}`}>
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <a href="#" onClick={(e) => handleLinkClick(e, 'Home')} className="block transition-transform transform hover:scale-105">
          <img src="/images/logo-dark.svg" alt="Apiezy Logo" className="h-8 w-auto" />
        </a>
        <nav className="hidden md:flex space-x-6 items-center">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href="#"
              onClick={(e) => handleLinkClick(e, link.href)}
              className={`text-slate-300 hover:text-brand-orange transition-colors duration-300 ease-in-out ${
                currentPage === link.href ? 'text-brand-orange font-semibold' : ''
              }`}
            >
              {link.name}
            </a>
          ))}
        </nav>
        <div className="md:hidden flex items-center space-x-4">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-slate-300 hover:text-brand-orange focus:outline-none"
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d={isMenuOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'}
              />
            </svg>
          </button>
        </div>
      </div>
      {isMenuOpen && (
        <div className="md:hidden bg-brand-dark-blue/95 shadow-lg">
          <nav className="flex flex-col items-center space-y-4 py-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href="#"
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`text-slate-300 hover:text-brand-orange transition-colors duration-300 ease-in-out ${
                  currentPage === link.href ? 'text-brand-orange font-semibold' : ''
                }`}
              >
                {link.name}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};