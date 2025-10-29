import { CheckIcon } from './components/icons/CheckIcon';
import { CrossIcon } from './components/icons/CrossIcon';

export const NAV_LINKS = [
  { name: 'Home', href: 'Home' },
  { name: 'About Us', href: 'About Us' },
  { name: 'Features', href: 'Features' },
  { name: 'Blogs', href: 'Blogs' },
  { name: 'Contact Us', href: 'Contact Us' },
];

export const SOLUTION_FEATURES = [
  {
    icon: 'automation',
    title: 'End-to-end automation',
    description: 'Leveraging latest Al technologies makes API testing a breeze, improving test coverage and accuracy, enhance ef ciency, and ultimately contribute to the delivery of more reliable and secure APIs.',
  },
  {
    icon: 'generation',
    title: 'Test Case Generation',
    description: 'Al can analyze the API to automatically generate test cases, covering both positive and negative scenarios ensuring comprehensive test coverage.',
  },
  {
    icon: 'healing',
    title: 'Self-Healing Tests',
    description: 'Monitor test execution and automatically update test scripts in response to changes in the API reducing maintenance overhead.',
  },
  {
    icon: 'improvement',
    title: 'Continuous Improvement',
    description: 'Analyze testing data over time to identify trends, patterns, and areas for improvement in the testing process. Leverage Al',
  },
];

export const MAINTAIN_FEATURES = [
    {
        title: 'AI, Semantic Profiles',
        description: 'Our Al and heuristics-based patent pending technology builds testcases as close to manual tests as possible.',
    },
    {
        title: 'Shift Left Security',
        description: 'Understand the threat posture and address security defects before deploying to production.',
    },
    {
        title: 'Maintenance',
        description: 'APIs are continuously monitored for changes and tests are automatically updated to keep current.',
    },
    {
        title: 'Deployment',
        description: 'Melds into your QA processes, A/CD and provides comprehensive security scoring, reports.',
    },
    {
        title: 'Integrations',
        description: 'Integrates with existing observability platforms, API management solutions to add testing automation.',
    },
    {
        title: 'Debugging',
        description: 'API Flight Recorder gives you detailed view of entire API journey helping.',
    },
]

export const COMPARISON_DATA = [
  { feature: 'Api Auto Discovery', apiezy: true, kong: false, smartbear: false, postman: false },
  { feature: 'Al Test Auto Generation', apiezy: true, kong: false, smartbear: false, postman: 'partial' },
  { feature: 'Security Test Auto Generation', apiezy: true, kong: false, smartbear: false, postman: false },
  { feature: 'Auto Testcase Maintenance', apiezy: true, kong: false, smartbear: false, postman: false },
  { feature: 'API Flight Recorder™', apiezy: true, kong: false, smartbear: false, postman: false },
  { feature: 'Test Scenario Auto Generation', apiezy: true, kong: false, smartbear: false, postman: false },
  { feature: 'CI/CD Integration', apiezy: true, kong: true, smartbear: true, postman: true },
  { feature: 'Flexible Cloud/On-prem Deployment', apiezy: true, kong: false, smartbear: false, postman: false },
];

export const TEAM_MEMBERS = [
    { name: 'Ram Katru', title: 'CEO, Co-Founder', imageUrl: '/images/ram_katru.png', slug: 'ram-katru' },
    { name: 'Sai Matam', title: 'CTO, Co-Founder', imageUrl: '/images/sai_matam.png', slug: 'sai-matam' },
    { name: 'Ravi Marati', title: 'COO & Co-Founder', imageUrl: '/images/ravi_marati.jpeg', slug: 'ravi-marati' },
    { name: 'Siddarth Reddy', title: 'CBO & Global Strategy and Co-Founder', imageUrl: '/images/siddarth_reddy.png', slug: 'siddarth-reddy' },
];

export const TEAM_BIOS: Record<string, { name: string; imageUrl: string; content: string }> = {
  'ram-katru': {
    name: 'Ram Katru',
    imageUrl: '/images/ram_katru.png',
    content: `Ram Katru is a seasoned technology executive with over two decades of experience in driving innovation and leading digital transformation initiatives. He currently serves as the Chief Executive Officer, and in this capacity he oversees the development of cutting-edge AI solutions that empower businesses to thrive in the digital age. As Ex-Citrix, Ex-Avaya, Ex-Sabre, throughout his career, Ram has demonstrated a strong track record in delivering scalable and secure enterprise software solutions across diverse industries including finance, healthcare, and telecommunications. He is passionate about leveraging emerging technologies such as AI and blockchain to create impactful solutions that solve complex business challenges. Ram is known for his strategic vision, exceptional leadership skills, and commitment to fostering a culture of innovation within his teams. He holds a Master’s degree in Computer Science and frequently speaks at industry conferences on topics related to technology trends and digital innovation.`
  },
  'sai-matam': {
    name: 'Sai Matam',
    imageUrl: '/images/sai_matam.png',
    content: `As the Chief Technology Officer, Sai Matam provides technical leadership in the areas of AI, SaaS application development and operations. Previously as VP of enablor Inc., Sai offered consulting services to software companies in cloud computing, architecture review, scaling, and performance optimization. With over 20 years of experience in building and delivering scalable and high-performance web applications, Sai has a deep knowledge of the full-stack technologies, including Java, HTML/CSS, Bootstrap 5, Angular 8, and AWS. Sai is passionate about mentoring and managing geographically distributed teams, as well as serving as a liaison between product management and engineering, with a proven track record of delivering multiple successful products and projects, as well as authoring a book on Pro Apache JMeter. Sai holds the PMP and AWS Certified Architect certifications, and has multiple patents and publications in the field of software engineering.`
  },
  'ravi-marati': {
    name: 'Ravi Marati',
    imageUrl: '/images/ravi_marati.jpeg',
    content: `Alumnus of REC (now NIT), with over two decades of experience spanning Storage, Cloud, Software, and Startup ecosystems.

Storage & Cloud Infrastructure: Over a decade in Xiotech R&D (a Seagate spinout), specializing in SAN, NAS, and Cloud Storage technologies. Later transitioned to Business Development Manager - India, driving market expansion.

Software & Enterprise Solutions: Led technology solutions for EdTech and supply chain industries, including Linde.

Startup Leadership & Mentorship: Founder and mentor in multiple startups, including Interview GPT and Law Copilot , Apiezy INC`
  }
};

export const SECURITY_POINTS = [
  'Shift-left your security testing using apiezy, by testing early and often in development cycle.',
  'apiezy generates hundreds of tests for your APIs based on the latest security exploits (CVEs).',
  'Know your security posture within minutes of deployment.',
  'Comprehensive security scoring (CVSS) and reporting of your entire API inventory.',
];

export const BLOG_POSTS = [
  {
    slug: 'chicken-or-egg',
    date: 'July 18, 2024',
    title: 'Chicken or Egg?',
    excerpt: 'Cliché, but here we are. Let’s look at it from another angle. Though “chicken or egg” is a causality dilemma as to what came first, I want to turn it into a creator’s dilemma, as to what to make first. Design or Code? As programmers we always struggle with this dilemma. The question we ask […]',
    imageUrl: '/images/chicken_egg.png',
    content: [
      { type: 'paragraph', content: 'Cliché, but here we are. Let’s look at it from another angle. Though “chicken or egg” is a causality dilemma as to what came first, I want to turn it into a creator’s dilemma, as to what to make first. Design or Code? As programmers we always struggle with this dilemma. The question we ask ourselves is how we can build something without its blueprint. The purist in me says Design first! The pragmatist in me, on the other hand, puts the pedal to the metal from the word go! The keen-eyed must have already seen it. Guilty as charged. We always want to do the right thing to design first and then code. But as it always happens, we code first and then circle back to documentation. It’s not by choice – it’s just the nature of the business end of things.' },
      { type: 'paragraph', content: 'It is much more apparent for API design, as we don’t even think of designing the APIs first, and more often than not, we implement them first. And justifiably so. APIs and microservices, by definition, separate out the overall functionality into cohesive objects. Meaning each object specializes in one part of the functionality, because of which we can immediately see the APIs required for that function. Many a programmer have been through the Object-Oriented designing experience, and this makes “APIs plus microservices design” easy for them to visualize. When the time to market and agility are of paramount importance, we forge ahead with coding first. Secondly, implementing or stubbing out APIs gives ability for other teams who use these APIs to start their work in parallel. Of course, the downside is very apparent: it becomes costly to enhance and maintain. The constant code churn puts lot of pressure on other stakeholders like testers and technical writers. All in all, not a good approach in the long run.' },
      { type: 'paragraph', content: 'What if, stay with me here, while APIs are being developed:' },
      { type: 'list', content: [
          'APIs are detected, and documentation is automatically done,',
          'All possible test cases are generated – negative, regression and security,',
          'Business logic scenarios are created with just few clicks or by recording the API sequences,',
          'Latest security attacks are generated as test cases,',
          'All your testing is recorded, and the entire API journey is visualized,',
          'All your microservices are detected, and dependencies are visually mapped,',
          'Everything without having to write any extra code!'
      ]},
      { type: 'paragraph', content: 'Sounds amazing? Introducing apiezy, the API developer’s tool. In the words of Galadriel from the film Lord of the Rings:' },
      { type: 'quote', content: 'Even the smallest person can change the course of the future.' }
    ]
  },
  {
    slug: 'kiss-the-occams-razor',
    date: 'July 18, 2024',
    title: 'K.I.S.S: the Occam’s Razor',
    excerpt: 'The philosophy Occam’s Razor applied to software development says that the correct approach to programming is the simplest one that solves the problem at hand. We, the mere mortals know it very well as the K.I.S.S (Keep it simple stupid!) principle. But behold the cheesy title, there is a point to be made. Back to […]',
    imageUrl: 'images/kiss_occams.png',
    content: [
      { type: 'paragraph', content: 'The philosophy Occam’s Razor applied to software development says that the correct approach to programming is the simplest one that solves the problem at hand. We, the mere mortals know it very well as the K.I.S.S (Keep it simple stupid!) principle. But behold the cheesy title, there is a point to be made. Back to the subject, one of the principles as explained by Tim Berners-Lee used while designing HTTP was the Rule of least power which is a derivative of Occam’s Razor:' },
      { type: 'quote', content: 'Computer Science in the 1960s to 80s spent a lot of effort making languages that were as powerful as possible. Nowadays we have to appreciate the reasons for picking not the most powerful solution but the least powerful. The reason for this is that the less powerful the language, the more you can do with the data stored in that language. If you write it in a simple declarative form, anyone can write a program to analyze it in many ways. The Semantic Web is an attempt, largely, to map large quantities of existing data onto a common language so that the data can be analyzed in ways never dreamed of by its creators.'},
      { type: 'paragraph', content: 'Thus, APIs as designed on top of HTTP adhere to the same principles. They are intended to model the real-world application interactions along with the microservices modeling the different cohesive parts of application itself. There is a lot of semantic meanings embedded into each of these definitions – API names/variables and the microservice partitioning and their dependencies. We will revisit this at a later point. For this discussion, the rationale behind bringing this up is that the evolution has taken place in the application design and implementation, but the whole world of development tools that help us build and develop on the other hand is lagging. We are still using the same old brute-force debugging methods of error logging, manually writing the API definitions in several ways; once for development and another time for testing and yet another for publishing. We still manually write our test cases, manually dig through logs for root-causing. When services are separated out and an API execution goes through several services before returning, the whole “distributed debugging” is still a nightmare for us developers. With different teams working on each of these services, the dreaded red tape makes an appearance. We are building multi-tools with many uses but also with as many ways to cut ourselves with. We can do better, right? We can definitely do better! In the misquoted words of Ray Kinsella from the film Field of Dreams:'},
      { type: 'quote', content: 'If you build it, they will come.'}
    ]
  },
  {
    slug: 'win-some-lose-some',
    date: 'July 18, 2024',
    title: 'Win some, Lose some.',
    excerpt: 'From the world of baseball comes the phrase “You win some, you lose some”, specifically from the shady corner of sports betting of the 1920s. Applied to the ever-changing landscape of technologies, programmers are all too familiar with this feeling when some new paradigm shift comes along, it can also come with all new issues. […]',
    imageUrl: '/images/win_some.png',
    content: [
      { type: 'paragraph', content: 'From the world of baseball comes the phrase “You win some, you lose some”, specifically from the shady corner of sports betting of the 1920s. Applied to the ever-changing landscape of technologies, programmers are all too familiar with this feeling when some new paradigm shift comes along, it can also come with all new issues. One such paradigm shift is the adoption of microservices based architecture. Microservices are highly flexible and foster rapid development through their loosely coupled modular architecture. They not only enhance the development team efficiency and productivity, but they are also very agile, independent so they can be deployed, maintained with ease. With the cloud and container deployment strategies, microservices are built to be scalable and fault tolerant.' },
      { type: 'paragraph', content: 'With all these notable advantages, then what really do we lose? Microservices make a lot of business sense: cost-efficiency during both development and production, highly resilient and scaling on demand. The real issues stem from the increased complexity of the many communication channels between microservices. REST APIs standardize these communications, which means APIs are that much more important to be developed, maintained and tested thoroughly and constantly. APIs should be designed to be immune from all the code churn, tested so that they are rock solid and are secured. We also need new tools to be able to debug the whole distributed nature of the deployment.' },
      { type: 'paragraph', content: 'Narrowing down, then here are the issues once we hone down to the nitty gritty – API testing, management of the APIs, visibility for distributed debugging and security testing. We can make policies, adopt development methodologies to mitigate some of these disadvantages, but really there is need for new development tools that can address these issues. Some of the complexities can be addressed by standardization, documentation and API management software. But that still leaves huge gaps in API testing, API security testing and API debugging. In the words of Cypher from The Matrix:' },
      { type: 'quote', content: 'Buckle your seat belt, Dorothy… because Kansas is going bye-bye!' }
    ]
  },
  {
    slug: 'enter-the-web-apis',
    date: 'May 6, 2024',
    title: 'Enter the Web APIs',
    excerpt: 'Web APIs that were initially designed to allow software applications to perform simple tasks on remote systems, have since evolved into an essential tool that paved the way for digital transformation across variety of businesses. They now can carry out everything from minor operations to complex automation tasks over wider range of systems. REST (Representational […]',
    imageUrl: '/images/enter_web.png',
    content: [
      { type: 'paragraph', content: 'Web APIs that were initially designed to allow software applications to perform simple tasks on remote systems, have since evolved into an essential tool that paved the way for digital transformation across variety of businesses. They now can carry out everything from minor operations to complex automation tasks over wider range of systems. REST (Representational State Transfer) and JSON (Javascript Object Notation) together introduced many advanced features that can be utilized in a flexible and scalable manner. This allows us to build complex, multi-tiered, multiservice approach that is well suited for deploying into the cloud. Coinciding with the rise of cloud computing and growing demand for infrastructure optimization, it only further accelerated the use of APIs.' },
      { type: 'paragraph', content: 'Today, modern microservices design allows a complex application to be broken down into small, independent, and cohesive services a la object models. Microservices can be developed in any language and can be deployed anywhere and can be developed independently, deployed independently, upgraded independently. The breaking down of complex applications into smaller, manageable components makes it easier for organizations to scale at a rapid pace and be agile. The increase in use of microservices drove adoption of APIs. Another key benefit of APIs is that they can leverage existing legacy infrastructure and systems and allowing for a smoother transition from older systems to newer over time.' },
      { type: 'paragraph', content: 'Mobile applications and web applications alike demand a highly scalable, reliable, real-time, responsive user experience. Microservices and APIs go hand in hand to meet these requirements and more. But with this proliferation of microservices and APIs come the complexities in practicality. Next, we will discuss these issues and more and how we can leverage latest technologies to tackle most if not all. In the words of Chief Brody from Jaws:' },
      { type: 'quote', content: 'You’re gonna need a bigger boat!' }
    ]
  },
];