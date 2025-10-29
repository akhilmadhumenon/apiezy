import React, { useState } from 'react';
import AnimatedBackground from './AnimatedBackground';
import { ImageLightbox } from './ImageLightbox';

const FEATURES_CONTENT: { title: string; description: React.ReactNode; list?: string[]; imageUrl: string; }[] = [
  {
    title: 'API Auto Discovery',
    description: (
      <>
        Using <span className="bg-brand-orange/20 text-white px-2 py-1 rounded-md font-medium">Zero-code instrumentation</span>, apiezy can instantly learn the API definitions from the application. All the variable names, body contents and the json definitions are gathered. Apiezy also gathers the service dependency information and can display a full dependency graph of a multi-service application.
      </>
    ),
    imageUrl: '/images/api_discovery.png'
  },
  {
    title: 'AI Based Test Generation',
    description: <>Using patent-pending AI technology, apiezy can generate test cases including:</>,
    list: [
        'Negative testcases',
        'Regression testcases',
        'Security testcases',
        'Test scenarios'
    ],
    imageUrl: '/images/testcases.png'
  },
  {
    title: 'Security Testing, Grading',
    description: <>Apiezy generates all the latest security threats published by CVE.org and OWASP API top 10, tests tailored to the API definitions. Using CVSS scoring, gives Security Grades.</>,
    imageUrl: '/images/security_grade.png'
  },
  {
    title: 'Security Posturing',
    description: <>Determines Security Posture of APIs and gives Recommendations to harden your APIs, based on industry standards published by organizations like OWASP Header Project.</>,
    imageUrl: '/images/security_posture.png'
  },
  {
    title: 'API Flight Recorder™',
    description: <>The API Flight Recorder is an invaluable tool during debugging the test runs and also can capture any API traffic and show the full API journey in a visual manner.</>,
    imageUrl: '/images/flight_recorder.png'
  },
  {
    title: 'APM Features',
    description: <>Get visibility into all your API execution metrics and over time, and fix your bottle necks in development phase itself.</>,
    imageUrl: '/images/apm_execution_line.png'
  },
  {
    title: 'Datasets',
    description: <>Using datasets feature run all your regression tests with just simple configurations and providing data in any formats like csv, excel or database.</>,
    imageUrl: '/images/datasets.png'
  },
];

interface FeatureSectionProps {
  title: string;
  description: React.ReactNode;
  list?: string[];
  imageUrl: string;
  reverse?: boolean;
  onImageClick: (imageUrl: string) => void;
}

const FeatureSection: React.FC<FeatureSectionProps> = ({ title, description, list, imageUrl, reverse, onImageClick }) => {
  const textContent = (
    <div className="md:w-1/2">
      <h2 className="text-2xl md:text-3xl font-bold text-brand-orange mb-4">{title}</h2>
      <p className="text-lg text-slate-300 leading-relaxed mb-4">
        {description}
      </p>
      {list && (
        <ul className="list-disc list-inside space-y-2 text-lg text-slate-300">
            {list.map((item, index) => <li key={index}>{item}</li>)}
        </ul>
      )}
    </div>
  );

  const imageContent = (
    <div className="md:w-1/2 flex items-center justify-center mt-8 md:mt-0">
        <img 
          src={imageUrl} 
          alt={`${title} screenshot`} 
          className="rounded-lg shadow-xl w-full h-auto object-contain border-2 border-brand-light-blue/20 cursor-pointer transition-transform transform hover:scale-105 duration-300"
          onClick={() => onImageClick(imageUrl)}
        />
    </div>
  );

  return (
    <div className={`flex flex-col md:flex-row items-center gap-12 ${reverse ? 'md:flex-row-reverse' : ''}`}>
      {textContent}
      {imageContent}
    </div>
  );
};

export const FeaturesPage: React.FC = () => {
  const [enlargedImage, setEnlargedImage] = useState<string | null>(null);

  const handleImageClick = (imageUrl: string) => {
    setEnlargedImage(imageUrl);
  };

  const handleCloseLightbox = () => {
    setEnlargedImage(null);
  };
  
  return (
    <div className="pt-24 pb-12 bg-black/20 relative overflow-hidden min-h-screen">
      <AnimatedBackground />
      <div className="relative z-10">
        <section id="features-page" className="section py-12">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                Features
              </h1>
              <div className="mt-4 w-24 h-1 bg-brand-orange mx-auto rounded"></div>
            </div>
            <div className="max-w-6xl mx-auto space-y-24">
              {FEATURES_CONTENT.map((feature, index) => (
                <FeatureSection
                  key={feature.title}
                  title={feature.title}
                  description={feature.description}
                  list={feature.list}
                  imageUrl={feature.imageUrl}
                  reverse={index % 2 !== 0}
                  onImageClick={handleImageClick}
                />
              ))}
            </div>
          </div>
        </section>
      </div>
      {enlargedImage && (
        <ImageLightbox imageUrl={enlargedImage} onClose={handleCloseLightbox} />
      )}
    </div>
  );
};