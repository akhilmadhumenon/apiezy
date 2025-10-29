import React from 'react';
import { FacebookIcon, LinkedInIcon, XIcon } from './icons/SocialIcons';

interface FooterProps {
  onNavClick: (page: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavClick }) => {

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, page: string) => {
    e.preventDefault();
    onNavClick(page);
    window.scrollTo(0, 0);
  };

  return (
    <footer className="bg-black/40 text-slate-300 border-t border-brand-light-blue/20">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <a href="#" onClick={(e) => handleLinkClick(e, 'Home')} className="text-2xl font-bold text-white mb-2 block">
              <img src="/images/logo-dark.svg" alt="Apiezy Logo" className="h-8 w-auto" />
            </a>
            <p className="text-slate-400">AI-Powered API Testing Platform.</p>
          </div>
          
          <div>
            <h3 className="font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="#" onClick={(e) => handleLinkClick(e, 'Home')} className="hover:text-brand-orange transition-colors duration-300">Home</a></li>
              <li><a href="#" onClick={(e) => handleLinkClick(e, 'About Us')} className="hover:text-brand-orange transition-colors duration-300">About Us</a></li>
              <li><a href="#" onClick={(e) => handleLinkClick(e, 'Features')} className="hover:text-brand-orange transition-colors duration-300">Features</a></li>
              <li><a href="#" onClick={(e) => handleLinkClick(e, 'Blogs')} className="hover:text-brand-orange transition-colors duration-300">Blogs</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">
              <a href="#" onClick={(e) => handleLinkClick(e, 'Contact Us')} className="hover:text-brand-orange transition-colors duration-300">Contact Us</a>
            </h3>
            <address className="not-italic text-slate-400 space-y-3">
              <p className="flex items-start gap-3">
                <MapPinIcon className="w-5 h-5 text-brand-orange flex-shrink-0 mt-1" />
                <a 
                  href="https://www.google.com/maps/search/?api=1&query=3968+Fairlands+Dr,Pleasanton+CA-94588" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-brand-orange transition-colors duration-300"
                >
                  3968 Fairlands Dr.,<br />Pleasanton CA-94588.
                </a>
              </p>
              <p>
                <a href="tel:+12144991572" className="hover:text-brand-orange transition-colors duration-300 flex items-center gap-3">
                  <PhoneIcon className="w-5 h-5 text-brand-orange" />
                  +1 214 499-1572
                </a>
              </p>
              <p>
                <a href="mailto:info@apizey.com" className="hover:text-brand-orange transition-colors duration-300 flex items-center gap-3">
                  <EnvelopeIcon className="w-5 h-5 text-brand-orange" />
                  info@apizey.com
                </a>
              </p>
            </address>
            <div className="flex space-x-4 mt-4">
              <a href="#" aria-label="Facebook" className="text-slate-400 hover:text-brand-orange transition-transform transform hover:scale-110 duration-300">
                <FacebookIcon className="w-6 h-6" />
              </a>
              <a href="#" aria-label="LinkedIn" className="text-slate-400 hover:text-brand-orange transition-transform transform hover:scale-110 duration-300">
                <LinkedInIcon className="w-6 h-6" />
              </a>
              <a href="#" aria-label="X" className="text-slate-400 hover:text-brand-orange transition-transform transform hover:scale-110 duration-300">
                <XIcon className="w-6 h-6" />
              </a>
            </div>
          </div>

        </div>
        <div className="mt-12 border-t border-brand-light-blue/20 pt-8 text-center text-slate-400 text-sm">
          <p>&copy; {new Date().getFullYear()} Apiezy. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

const PhoneIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
);

const EnvelopeIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor"><path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" /><path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" /></svg>
);

const MapPinIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10 2a6 6 0 00-6 6c0 4.418 6 10 6 10s6-5.582 6-10a6 6 0 00-6-6zm0 8a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
    </svg>
);