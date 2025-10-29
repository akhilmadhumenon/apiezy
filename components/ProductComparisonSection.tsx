import React from 'react';
import { COMPARISON_DATA } from '../constants';
import { CheckIcon } from './icons/CheckIcon';
import { CrossIcon } from './icons/CrossIcon';
import { HalfCircleIcon } from './icons/HalfCircleIcon';

const renderComparisonIcon = (value: boolean | 'partial') => {
  if (value === 'partial') {
    return (
      <div className="flex items-center justify-center">
        <HalfCircleIcon className="w-6 h-6 text-yellow-500" />
      </div>
    );
  }
  return (
    <div className="flex items-center justify-center">
      {value ? <CheckIcon className="w-6 h-6 text-green-500" /> : <CrossIcon className="w-6 h-6 text-red-500" />}
    </div>
  );
};

export const ProductComparisonSection: React.FC = () => {
  return (
    <section id="comparison" className="section py-20 bg-brand-dark-blue">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-100">Product Comparison</h2>
          <p className="text-lg text-slate-400 mt-2">See how Apiezy stacks up against the competition.</p>
          <div className="mt-4 w-24 h-1 bg-brand-orange mx-auto rounded"></div>
        </div>
        <div className="max-w-6xl mx-auto overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-brand-dark-blue/50">
                <th className="py-4 px-6 font-bold uppercase text-sm text-slate-300 border-b border-brand-light-blue/20">Feature</th>
                <th className="py-4 px-6 font-bold uppercase text-sm text-slate-300 border-b border-brand-light-blue/20 text-center">Apiezy</th>
                <th className="py-4 px-6 font-bold uppercase text-sm text-slate-300 border-b border-brand-light-blue/20 text-center">Postman</th>
                <th className="py-4 px-6 font-bold uppercase text-sm text-slate-300 border-b border-brand-light-blue/20 text-center">Kong</th>
                <th className="py-4 px-6 font-bold uppercase text-sm text-slate-300 border-b border-brand-light-blue/20 text-center">Smartbear</th>
              </tr>
            </thead>
            <tbody className="text-slate-300">
              {COMPARISON_DATA.map((item) => (
                <tr key={item.feature} className="even:bg-brand-orange/20 hover:bg-brand-orange/30 transition-colors duration-300 ease-in-out">
                  <td className="py-4 px-6 border-b border-brand-light-blue/20 font-medium">{item.feature}</td>
                  <td className="py-4 px-6 border-b border-brand-light-blue/20 text-center">
                    {renderComparisonIcon(item.apiezy)}
                  </td>
                  <td className="py-4 px-6 border-b border-brand-light-blue/20 text-center">
                    {renderComparisonIcon(item.postman as boolean | 'partial')}
                  </td>
                  <td className="py-4 px-6 border-b border-brand-light-blue/20 text-center">
                    {renderComparisonIcon(item.kong)}
                  </td>
                  <td className="py-4 px-6 border-b border-brand-light-blue/20 text-center">
                    {renderComparisonIcon(item.smartbear)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mt-4 flex justify-end items-center text-sm text-slate-400">
            <HalfCircleIcon className="w-4 h-4 text-yellow-500 mr-2" />
            <span>Limited to new test asserts only</span>
          </div>
        </div>
      </div>
    </section>
  );
};