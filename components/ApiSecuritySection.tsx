import React from 'react';
import { SECURITY_POINTS } from '../constants';
import { ChevronRightIcon } from './icons/ChevronRightIcon';

const SecurityListItem: React.FC<{ text: string }> = ({ text }) => (
  <li className="flex items-start space-x-3">
    <div className="flex-shrink-0 mt-1">
        <ChevronRightIcon className="w-5 h-5 text-brand-orange" />
    </div>
    <span className="text-slate-300 text-lg">{text}</span>
  </li>
);

export const ApiSecuritySection: React.FC = () => {
  return (
    <section id="security" className="section py-20 bg-black/20">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="pr-8">
                <h2 className="text-3xl md:text-4xl font-bold text-slate-100">API Security Testing</h2>
                <div className="mt-4 mb-6 w-24 h-1 bg-brand-orange rounded"></div>
                <p className="text-lg text-slate-400 mb-8">
                    Strengthen your applications by identifying and mitigating vulnerabilities early in the development process.
                </p>
                <ul className="space-y-6">
                {SECURITY_POINTS.map((point, index) => (
                    <SecurityListItem key={index} text={point} />
                ))}
                </ul>
            </div>
            <div>
                <img src="/images/apiezy-shield.png" alt="API Security conceptual image" className="rounded-lg shadow-xl" />
            </div>
        </div>
      </div>
    </section>
  );
};
