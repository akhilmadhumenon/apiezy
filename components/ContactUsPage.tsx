import React from 'react';
import { FacebookIcon, LinkedInIcon, XIcon } from './icons/SocialIcons';
import AnimatedBackground from './AnimatedBackground';

const allCountryCodes = [
  { name: 'Afghanistan', code: '+93' }, { name: 'Albania', code: '+355' }, { name: 'Algeria', code: '+213' },
  { name: 'American Samoa', code: '+1-684' }, { name: 'Andorra', code: '+376' }, { name: 'Angola', code: '+244' },
  { name: 'Anguilla', code: '+1-264' }, { name: 'Antarctica', code: '+672' }, { name: 'Antigua and Barbuda', code: '+1-268' },
  { name: 'Argentina', code: '+54' }, { name: 'Armenia', code: '+374' }, { name: 'Aruba', code: '+297' },
  { name: 'Australia', code: '+61' }, { name: 'Austria', code: '+43' }, { name: 'Azerbaijan', code: '+994' },
  { name: 'Bahamas', code: '+1-242' }, { name: 'Bahrain', code: '+973' }, { name: 'Bangladesh', code: '+880' },
  { name: 'Barbados', code: '+1-246' }, { name: 'Belarus', code: '+375' }, { name: 'Belgium', code: '+32' },
  { name: 'Belize', code: '+501' }, { name: 'Benin', code: '+229' }, { name: 'Bermuda', code: '+1-441' },
  { name: 'Bhutan', code: '+975' }, { name: 'Bolivia', code: '+591' }, { name: 'Bosnia and Herzegovina', code: '+387' },
  { name: 'Botswana', code: '+267' }, { name: 'Brazil', code: '+55' }, { name: 'British Indian Ocean Territory', code: '+246' },
  { name: 'British Virgin Islands', code: '+1-284' }, { name: 'Brunei', code: '+673' }, { name: 'Bulgaria', code: '+359' },
  { name: 'Burkina Faso', code: '+226' }, { name: 'Burundi', code: '+257' }, { name: 'Cambodia', code: '+855' },
  { name: 'Cameroon', code: '+237' }, { name: 'Canada', code: '+1' }, { name: 'Cape Verde', code: '+238' },
  { name: 'Cayman Islands', code: '+1-345' }, { name: 'Central African Republic', code: '+236' }, { name: 'Chad', code: '+235' },
  { name: 'Chile', code: '+56' }, { name: 'China', code: '+86' }, { name: 'Christmas Island', code: '+61' },
  { name: 'Cocos Islands', code: '+61' }, { name: 'Colombia', code: '+57' }, { name: 'Comoros', code: '+269' },
  { name: 'Cook Islands', code: '+682' }, { name: 'Costa Rica', code: '+506' }, { name: 'Croatia', code: '+385' },
  { name: 'Cuba', code: '+53' }, { name: 'Curacao', code: '+599' }, { name: 'Cyprus', code: '+357' },
  { name: 'Czech Republic', code: '+420' }, { name: 'Democratic Republic of the Congo', code: '+243' }, { name: 'Denmark', code: '+45' },
  { name: 'Djibouti', code: '+253' }, { name: 'Dominica', code: '+1-767' }, { name: 'Dominican Republic', code: '+1-809' },
  { name: 'East Timor', code: '+670' }, { name: 'Ecuador', code: '+593' }, { name: 'Egypt', code: '+20' },
  { name: 'El Salvador', code: '+503' }, { name: 'Equatorial Guinea', code: '+240' }, { name: 'Eritrea', code: '+291' },
  { name: 'Estonia', code: '+372' }, { name: 'Ethiopia', code: '+251' }, { name: 'Falkland Islands', code: '+500' },
  { name: 'Faroe Islands', code: '+298' }, { name: 'Fiji', code: '+679' }, { name: 'Finland', code: '+358' },
  { name: 'France', code: '+33' }, { name: 'French Polynesia', code: '+689' }, { name: 'Gabon', code: '+241' },
  { name: 'Gambia', code: '+220' }, { name: 'Georgia', code: '+995' }, { name: 'Germany', code: '+49' },
  { name: 'Ghana', code: '+233' }, { name: 'Gibraltar', code: '+350' }, { name: 'Greece', code: '+30' },
  { name: 'Greenland', code: '+299' }, { name: 'Grenada', code: '+1-473' }, { name: 'Guam', code: '+1-671' },
  { name: 'Guatemala', code: '+502' }, { name: 'Guernsey', code: '+44-1481' }, { name: 'Guinea', code: '+224' },
  { name: 'Guinea-Bissau', code: '+245' }, { name: 'Guyana', code: '+592' }, { name: 'Haiti', code: '+509' },
  { name: 'Honduras', code: '+504' }, { name: 'Hong Kong', code: '+852' }, { name: 'Hungary', code: '+36' },
  { name: 'Iceland', code: '+354' }, { name: 'India', code: '+91' }, { name: 'Indonesia', code: '+62' },
  { name: 'Iran', code: '+98' }, { name: 'Iraq', code: '+964' }, { name: 'Ireland', code: '+353' },
  { name: 'Isle of Man', code: '+44-1624' }, { name: 'Israel', code: '+972' }, { name: 'Italy', code: '+39' },
  { name: 'Ivory Coast', code: '+225' }, { name: 'Jamaica', code: '+1-876' }, { name: 'Japan', code: '+81' },
  { name: 'Jersey', code: '+44-1534' }, { name: 'Jordan', code: '+962' }, { name: 'Kazakhstan', code: '+7' },
  { name: 'Kenya', code: '+254' }, { name: 'Kiribati', code: '+686' }, { name: 'Kosovo', code: '+383' },
  { name: 'Kuwait', code: '+965' }, { name: 'Kyrgyzstan', code: '+996' }, { name: 'Laos', code: '+856' },
  { name: 'Latvia', code: '+371' }, { name: 'Lebanon', code: '+961' }, { name: 'Lesotho', code: '+266' },
  { name: 'Liberia', code: '+231' }, { name: 'Libya', code: '+218' }, { name: 'Liechtenstein', code: '+423' },
  { name: 'Lithuania', code: '+370' }, { name: 'Luxembourg', code: '+352' }, { name: 'Macau', code: '+853' },
  { name: 'Macedonia', code: '+389' }, { name: 'Madagascar', code: '+261' }, { name: 'Malawi', code: '+265' },
  { name: 'Malaysia', code: '+60' }, { name: 'Maldives', code: '+960' }, { name: 'Mali', code: '+223' },
  { name: 'Malta', code: '+356' }, { name: 'Marshall Islands', code: '+692' }, { name: 'Mauritania', code: '+222' },
  { name: 'Mauritius', code: '+230' }, { name: 'Mayotte', code: '+262' }, { name: 'Mexico', code: '+52' },
  { name: 'Micronesia', code: '+691' }, { name: 'Moldova', code: '+373' }, { name: 'Monaco', code: '+377' },
  { name: 'Mongolia', code: '+976' }, { name: 'Montenegro', code: '+382' }, { name: 'Montserrat', code: '+1-664' },
  { name: 'Morocco', code: '+212' }, { name: 'Mozambique', code: '+258' }, { name: 'Myanmar', code: '+95' },
  { name: 'Namibia', code: '+264' }, { name: 'Nauru', code: '+674' }, { name: 'Nepal', code: '+977' },
  { name: 'Netherlands', code: '+31' }, { name: 'New Caledonia', code: '+687' }, { name: 'New Zealand', code: '+64' },
  { name: 'Nicaragua', code: '+505' }, { name: 'Niger', code: '+227' }, { name: 'Nigeria', code: '+234' },
  { name: 'Niue', code: '+683' }, { name: 'Norfolk Island', code: '+672' }, { name: 'North Korea', code: '+850' },
  { name: 'Northern Mariana Islands', code: '+1-670' }, { name: 'Norway', code: '+47' }, { name: 'Oman', code: '+968' },
  { name: 'Pakistan', code: '+92' }, { name: 'Palau', code: '+680' }, { name: 'Palestine', code: '+970' },
  { name: 'Panama', code: '+507' }, { name: 'Papua New Guinea', code: '+675' }, { name: 'Paraguay', code: '+595' },
  { name: 'Peru', code: '+51' }, { name: 'Philippines', code: '+63' }, { name: 'Pitcairn', code: '+64' },
  { name: 'Poland', code: '+48' }, { name: 'Portugal', code: '+351' }, { name: 'Puerto Rico', code: '+1-787' },
  { name: 'Qatar', code: '+974' }, { name: 'Republic of the Congo', code: '+242' }, { name: 'Reunion', code: '+262' },
  { name: 'Romania', code: '+40' }, { name: 'Russia', code: '+7' }, { name: 'Rwanda', code: '+250' },
  { name: 'Saint Barthelemy', code: '+590' }, { name: 'Saint Helena', code: '+290' }, { name: 'Saint Kitts and Nevis', code: '+1-869' },
  { name: 'Saint Lucia', code: '+1-758' }, { name: 'Saint Martin', code: '+590' }, { name: 'Saint Pierre and Miquelon', code: '+508' },
  { name: 'Saint Vincent and the Grenadines', code: '+1-784' }, { name: 'Samoa', code: '+685' }, { name: 'San Marino', code: '+378' },
  { name: 'Sao Tome and Principe', code: '+239' }, { name: 'Saudi Arabia', code: '+966' }, { name: 'Senegal', code: '+221' },
  { name: 'Serbia', code: '+381' }, { name: 'Seychelles', code: '+248' }, { name: 'Sierra Leone', code: '+232' },
  { name: 'Singapore', code: '+65' }, { name: 'Sint Maarten', code: '+1-721' }, { name: 'Slovakia', code: '+421' },
  { name: 'Slovenia', code: '+386' }, { name: 'Solomon Islands', code: '+677' }, { name: 'Somalia', code: '+252' },
  { name: 'South Africa', code: '+27' }, { name: 'South Korea', code: '+82' }, { name: 'South Sudan', code: '+211' },
  { name: 'Spain', code: '+34' }, { name: 'Sri Lanka', code: '+94' }, { name: 'Sudan', code: '+249' },
  { name: 'Suriname', code: '+597' }, { name: 'Svalbard and Jan Mayen', code: '+47' }, { name: 'Swaziland', code: '+268' },
  { name: 'Sweden', code: '+46' }, { name: 'Switzerland', code: '+41' }, { name: 'Syria', code: '+963' },
  { name: 'Taiwan', code: '+886' }, { name: 'Tajikistan', code: '+992' }, { name: 'Tanzania', code: '+255' },
  { name: 'Thailand', code: '+66' }, { name: 'Togo', code: '+228' }, { name: 'Tokelau', code: '+690' },
  { name: 'Tonga', code: '+676' }, { name: 'Trinidad and Tobago', code: '+1-868' }, { name: 'Tunisia', code: '+216' },
  { name: 'Turkey', code: '+90' }, { name: 'Turkmenistan', code: '+993' }, { name: 'Turks and Caicos Islands', code: '+1-649' },
  { name: 'Tuvalu', code: '+688' }, { name: 'U.S. Virgin Islands', code: '+1-340' }, { name: 'Uganda', code: '+256' },
  { name: 'Ukraine', code: '+380' }, { name: 'United Arab Emirates', code: '+971' }, { name: 'United Kingdom', code: '+44' },
  { name: 'United States', code: '+1' }, { name: 'Uruguay', code: '+598' }, { name: 'Uzbekistan', code: '+998' },
  { name: 'Vanuatu', code: '+678' }, { name: 'Vatican', code: '+379' }, { name: 'Venezuela', code: '+58' },
  { name: 'Vietnam', code: '+84' }, { name: 'Wallis and Futuna', code: '+681' }, { name: 'Western Sahara', code: '+212' },
  { name: 'Yemen', code: '+967' }, { name: 'Zambia', code: '+260' }, { name: 'Zimbabwe', code: '+263' }
];

const FormInput: React.FC<{ id: string; label: string; type: string; placeholder: string; required: boolean; pattern?: string; title?: string; }> = ({ id, label, type, placeholder, required, pattern, title }) => {
    const handleInput = (e: React.FormEvent<HTMLInputElement>) => {
        if (pattern && type !== 'email') {
            const regexChars = pattern.match(/^\^?\[([^\]]+)\]/);
            if (regexChars && regexChars[1]) {
                 const sanitizer = new RegExp(`[^${regexChars[1]}]`, 'g');
                 e.currentTarget.value = e.currentTarget.value.replace(sanitizer, '');
            }
        }
    };
    
    return (
        <div>
            <label htmlFor={id} className="block text-sm font-medium text-slate-300 mb-2">
                {label} {required && <span className="text-red-500">*</span>}
            </label>
            <input
                type={type}
                id={id}
                name={id}
                placeholder={placeholder}
                required={required}
                pattern={pattern}
                title={title}
                onInput={handleInput}
                className="w-full bg-brand-dark-blue/50 border border-slate-600 rounded-md px-4 py-3 text-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-orange focus:border-transparent transition-all duration-300"
            />
        </div>
    );
};

const FormTextarea: React.FC<{ id: string; label: string; placeholder: string; required: boolean; rows: number; }> = ({ id, label, placeholder, required, rows }) => (
    <div>
        <label htmlFor={id} className="block text-sm font-medium text-slate-300 mb-2">
            {label} {required && <span className="text-red-500">*</span>}
        </label>
        <textarea
            id={id}
            name={id}
            placeholder={placeholder}
            required={required}
            rows={rows}
            className="w-full bg-brand-dark-blue/50 border border-slate-600 rounded-md px-4 py-3 text-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-orange focus:border-transparent transition-all duration-300"
        ></textarea>
    </div>
);

export const ContactUsPage: React.FC = () => {
    const handleFormSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert('Thank you for your message! We will get back to you shortly.');
    };

    return (
        <div className="pt-24 pb-12 bg-black/20 min-h-[calc(100vh-160px)] relative overflow-hidden">
            <AnimatedBackground />
            <div className="relative z-10">
                <section className="py-12">
                    <div className="container mx-auto px-6">
                        <div className="text-center mb-16">
                            <p className="text-brand-orange font-semibold tracking-wider">GET IN TOUCH</p>
                            <h1 className="text-4xl md:text-5xl font-bold text-white mt-2 mb-4">Contact Us</h1>
                            <div className="mt-4 w-24 h-1 bg-brand-orange mx-auto rounded"></div>
                        </div>

                        <div className="max-w-6xl mx-auto">
                            {/* Form Section */}
                            <div className="bg-brand-dark-blue/40 p-8 rounded-lg shadow-xl border border-brand-light-blue/10 mb-12">
                                <h3 className="text-3xl font-bold text-brand-light-blue mb-8 text-center">We’d Love to Hear From You</h3>
                                <form onSubmit={handleFormSubmit} className="space-y-5">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                        <FormInput id="firstName" label="First Name" type="text" placeholder="John" required={true} pattern="[A-Za-z ]+" title="Only letters and spaces are allowed." />
                                        <FormInput id="lastName" label="Last Name" type="text" placeholder="Doe" required={true} pattern="[A-Za-z ]+" title="Only letters and spaces are allowed." />
                                    </div>
                                    <FormInput id="email" label="Email" type="email" placeholder="john.doe@example.com" required={true} />
                                    <div>
                                        <label htmlFor="mobile" className="block text-sm font-medium text-slate-300 mb-2">
                                            Mobile Number <span className="text-red-500">*</span>
                                        </label>
                                        <div className="flex items-center space-x-2">
                                            <select 
                                                name="countryCode"
                                                className="bg-brand-dark-blue/50 border border-slate-600 rounded-md px-3 py-3 text-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-orange focus:border-transparent transition-all duration-300"
                                                aria-label="Country Code"
                                                defaultValue="+1"
                                            >
                                                {allCountryCodes.map(c => <option key={c.name} value={c.code}>{c.name} ({c.code})</option>)}
                                            </select>
                                            <input
                                                type="tel"
                                                id="mobile"
                                                name="mobile"
                                                placeholder="5551234567"
                                                required={true}
                                                pattern="[0-9]*"
                                                title="Only numbers are allowed."
                                                onInput={(e: React.FormEvent<HTMLInputElement>) => {
                                                    e.currentTarget.value = e.currentTarget.value.replace(/[^0-9]/g, '');
                                                }}
                                                className="w-full bg-brand-dark-blue/50 border border-slate-600 rounded-md px-4 py-3 text-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-orange focus:border-transparent transition-all duration-300"
                                            />
                                        </div>
                                    </div>
                                    <FormTextarea id="requirement" label="Requirement" placeholder="Tell us about your project..." required={false} rows={5} />
                                    <div>
                                        <button
                                            type="submit"
                                            className="w-full mt-2 bg-brand-orange text-white px-8 py-3 rounded-lg font-semibold hover:bg-orange-500 transition-transform transform hover:scale-105 duration-300 ease-in-out shadow-lg"
                                        >
                                            Send Message
                                        </button>
                                    </div>
                                </form>
                            </div>
                            
                            {/* Info Section */}
                            <div className="bg-brand-dark-blue/40 p-8 rounded-lg shadow-xl border border-brand-light-blue/10">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                                    {/* Left: Address & Map */}
                                    <div className="space-y-6">
                                        <div className="w-full h-64 rounded-lg overflow-hidden border-2 border-brand-light-blue/20">
                                            <iframe
                                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3156.402435133641!2d-121.91237468468453!3d37.69530497977286!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x808fe40c496f8361%3A0xb35a905213e4b786!2s3968%20Fairlands%20Dr%2C%20Pleasanton%2C%20CA%2094588%2C%20USA!5e0!3m2!1sen!2s!4v1672532821480!5m2!1sen!2s"
                                                width="100%"
                                                height="100%"
                                                style={{ border: 0 }}
                                                allowFullScreen={true}
                                                loading="lazy"
                                                referrerPolicy="no-referrer-when-downgrade"
                                            ></iframe>
                                        </div>
                                    </div>

                                    {/* Right: Contact & Social */}
                                    <div className="flex flex-col justify-center space-y-8">
                                        <div className="space-y-4">
                                            <p className="text-lg text-slate-300">
                                                <a href="tel:+12144991572" className="hover:text-brand-orange transition-colors duration-300 flex items-center gap-3">
                                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-brand-orange" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                                                    +1 214 499-1572
                                                </a>
                                            </p>
                                            <p className="text-lg text-slate-300">
                                                <a href="mailto:info@apizey.com" className="hover:text-brand-orange transition-colors duration-300 flex items-center gap-3">
                                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-brand-orange" viewBox="0 0 20 20" fill="currentColor"><path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" /><path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" /></svg>
                                                    info@apizey.com
                                                </a>
                                            </p>
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-bold text-brand-light-blue mb-4">Follow Us</h3>
                                            <div className="flex space-x-5">
                                                <a href="#" aria-label="Facebook" className="text-slate-400 hover:text-brand-orange transition-transform transform hover:scale-110 duration-300">
                                                    <FacebookIcon className="w-8 h-8" />
                                                </a>
                                                <a href="#" aria-label="LinkedIn" className="text-slate-400 hover:text-brand-orange transition-transform transform hover:scale-110 duration-300">
                                                    <LinkedInIcon className="w-8 h-8" />
                                                </a>
                                                <a href="#" aria-label="X" className="text-slate-400 hover:text-brand-orange transition-transform transform hover:scale-110 duration-300">
                                                    <XIcon className="w-8 h-8" />
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
};