import React from 'react';

const ProcessStep: React.FC<{ title: string; icon: React.ReactNode }> = ({ title, icon }) => (
    <div className="flex flex-col items-center text-center p-4">
        <div className="w-24 h-24 rounded-full bg-brand-orange/10 flex items-center justify-center border-2 border-brand-orange/30 mb-4 transition-transform transform hover:scale-110 duration-500 ease-in-out">
            {icon}
        </div>
        <h3 className="text-xl font-semibold text-slate-200">{title}</h3>
    </div>
);

const HorizontalArrow: React.FC = () => (
    <div className="flex-auto self-center hidden md:block mt-[-2rem]">
        <svg className="w-full h-8 text-brand-light-blue/40" viewBox="0 0 100 20" preserveAspectRatio="none">
            <path d="M0,10 C20,10 20,0 40,0 C60,0 60,10 80,10 S100,10 100,10" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />
        </svg>
    </div>
);

const VerticalArrow: React.FC = () => (
    <div className="self-center block md:hidden my-4">
        <svg className="w-8 h-8 text-brand-light-blue/40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
             <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
    </div>
);


export const ProcessSection: React.FC = () => {
    const steps = [
        { title: "Discover", icon: <IconSearch /> },
        { title: "Generate", icon: <IconSparkles /> },
        { title: "Run", icon: <IconPlay /> },
        { title: "Maintain", icon: <IconCog /> },
    ];
    
    return (
        <section className="py-20 bg-black/20">
            <div className="container mx-auto px-6">
                 <div className="flex flex-col md:flex-row justify-between items-stretch">
                    {steps.map((step, index) => (
                        <React.Fragment key={step.title}>
                            <ProcessStep title={step.title} icon={step.icon} />
                            {index < steps.length - 1 && (
                                <>
                                    <HorizontalArrow />
                                    <VerticalArrow />
                                </>
                            )}
                        </React.Fragment>
                    ))}
                </div>
            </div>
        </section>
    );
}


const IconSearch = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-brand-orange" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>;
const IconSparkles = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-brand-orange" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6.343 17.657l-2.828 2.828M17.657 6.343l2.828-2.828m0 14.142l-2.828-2.828M3 21h18M12 3v4m0 4v4m0 4v4M4 11h16" /></svg>;
const IconPlay = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-brand-orange" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" /><path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
const IconCog = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-brand-orange" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>;