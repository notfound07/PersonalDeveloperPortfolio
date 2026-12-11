import resumePdf from '../assets/AmanBhattResume2026.pdf';
import logoImg from '../assets/logo.png';
import figmaImg from '../assets/Figma.jpg';
import developmentImg from '../assets/Website-Development.jpg';
import deploymentImg from '../assets/Website-Deployment.jpg';

// Existing verified project screenshots
import demoPortfolioImg from '../assets/Demo8.png';
import demoVatImg from '../assets/Demo.png';
import demoReserveItImg from '../assets/Demo1.png';
import demoBlogHouseImg from '../assets/Demo2.png';
import demoGymFluencerImg from '../assets/Demo3.png';
import demoPipImg from '../assets/Demo4.png';
import demoDevPortfolioImg from '../assets/Demo5.png';
import demoSimplePortfolioImg from '../assets/Demo6.png';
import demoTriggerImg from '../assets/Demo7.jpg';

// Real screenshots captured from live client & deployed projects
import formedecorImg from '../assets/projects/formedecor.jpg';
import stichyImg from '../assets/projects/stichy.jpg';
import pearlsAndKashmirImg from '../assets/projects/pearlsandkashmir.jpg';
import bdsServeImg from '../assets/projects/bdsserve.jpg';
import theWAcademyImg from '../assets/projects/thewacademy.jpg';
import converterImg from '../assets/projects/converter.jpg';
import bhikhamFoodImg from '../assets/projects/bhikhamfood.jpg';
import letItWeImg from '../assets/projects/letitwetech.jpg';

export const PROFILE = {
  name: 'Aman Bhatt',
  headline: 'Frontend Engineer | Software Engineer',
  additionalTitle: 'Full-Stack Web Developer',
  supportingHeading:
    'Building Responsive Websites, E-commerce Platforms and Full-Stack Web Applications.',
  heroDescription:
    'I build responsive websites and practical web applications with a focus on frontend development, backend integration and user experience.',
  fullSummary:
    "Full-Stack Web Developer with hands-on freelance experience building and maintaining 5 real-world websites and web applications across e-commerce, women's fashion, home décor, luxury products, and online education. Skilled in developing responsive user interfaces, integrating backend APIs, managing databases, implementing e-commerce functionality, and handling website hosting and deployment. Experienced with React.js, Next.js, JavaScript, TypeScript, Node.js, Express.js, MongoDB and MySQL. Focused on writing clean code, solving technical problems, and delivering functional, user-friendly web solutions.",
  specializations: [
    'React.js',
    'Next.js',
    'TypeScript',
    'JavaScript',
    'Node.js',
    'Full-Stack Development',
    'UI Engineering',
  ],
  location: 'Delhi, New Delhi, India',
  email: 'amanbhatt199916@gmail.com',
  phone: '+91 9990106790',
  phoneHref: 'tel:+919990106790',
  linkedin: 'https://www.linkedin.com/in/aman-bhatt-216443306/',
  github: 'https://github.com/notfound07',
  portfolioUrl: 'https://personalportfolio-site.onrender.com/',
  discord: 'https://discord.gg/yxZ9UPBXS2',
  twitter: 'https://x.com/?lang=en',
  instagram: 'https://www.instagram.com/',
  resumePdf,
  logoImg,
};

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'project', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

export const ABOUT_HIGHLIGHTS = [
  {
    title: 'Innovation & Practical Engineering',
    body: "A skilled full-stack developer with experience in creating user-friendly and responsive web applications. Alongside recent client storefronts and online platforms, my work spans blogging platforms, fitness trackers, and restaurant reservation systems focused on solving real-world problems with clean code.",
  },
  {
    title: 'Client Collaboration & End-to-End Delivery',
    body: 'Transparency and clear communication are at the core of every project, ensuring clients stay informed and involved throughout. From intuitive frontend interfaces and Figma UI design to REST APIs, databases, payment integration, and production hosting on Render and Hostinger, every layer is built for reliability.',
  },
];

export const SKILL_CATEGORIES = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    iconKey: 'code',
    skills: [
      { name: 'HTML5', iconKey: 'html5', color: '#FFD43B', anim: { shake: true } },
      { name: 'CSS3', iconKey: 'css3', color: '#38bdf8', anim: { fade: true } },
      { name: 'JavaScript', iconKey: 'js', color: '#ffcd1a', anim: { beat: true } },
      { name: 'TypeScript', iconKey: 'code', color: '#60a5fa', anim: { beatFade: true } },
      { name: 'React.js', iconKey: 'react', color: '#57b6ff', anim: { spin: true } },
      { name: 'Next.js', iconKey: 'layerGroup', color: '#e2e8f0', anim: { bounce: true } },
      { name: 'Vite', iconKey: 'bolt', color: '#facc15', anim: { beat: true } },
      { name: 'React Native', iconKey: 'mobile', color: '#57b6ff', anim: { shake: true }, preserved: true },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    iconKey: 'server',
    skills: [
      { name: 'Node.js', iconKey: 'nodejs', color: '#1ae0a4', anim: { flip: true, spinReverse: true } },
      { name: 'Express.js', iconKey: 'server', color: '#63E6BE', anim: { beatFade: true } },
      { name: 'PHP', iconKey: 'php', color: '#818cf8', anim: { pulse: true } },
      { name: 'REST APIs', iconKey: 'globe', color: '#38bdf8', anim: { spin: true } },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    iconKey: 'database',
    skills: [
      { name: 'MongoDB', iconKey: 'database', color: '#4ade80', anim: { shake: true } },
      { name: 'MySQL', iconKey: 'database', color: '#74C0FC', anim: { beatFade: true } },
      { name: 'SQL', iconKey: 'table', color: '#60a5fa', anim: { fade: true } },
      { name: 'SQLite', iconKey: 'database', color: '#38bdf8', anim: { bounce: true } },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Platforms',
    iconKey: 'wrench',
    skills: [
      { name: 'Git', iconKey: 'git', color: '#f97316', anim: { shake: true } },
      { name: 'GitHub', iconKey: 'github', color: '#e2e8f0', anim: { fade: true } },
      { name: 'WordPress', iconKey: 'wordpress', color: '#38bdf8', anim: { beat: true } },
      { name: 'Linux Fundamentals', iconKey: 'linux', color: '#8157ff', anim: { bounce: true } },
      { name: 'AWS EC2', iconKey: 'aws', color: '#d2a80f', anim: { beat: true } },
      { name: 'Render', iconKey: 'cloud', color: '#63E6BE', anim: { beatFade: true } },
      { name: 'Hosting and Deployment', iconKey: 'server', color: '#34d399', anim: { shake: true } },
      { name: 'Figma', iconKey: 'figma', color: '#9470ff', anim: { fade: true }, preserved: true },
    ],
  },
  {
    id: 'additional',
    title: 'Additional Skills',
    iconKey: 'laptopCode',
    skills: [
      { name: 'Python', iconKey: 'python', color: '#316cd3', anim: { flip: true } },
      { name: 'Pandas', iconKey: 'chartLine', color: '#a78bfa', anim: { beat: true } },
      { name: 'Excel', iconKey: 'table', color: '#328f4a', anim: { shake: true } },
      { name: 'MS Office', iconKey: 'fileLines', color: '#328f4a', anim: { fade: true }, preserved: true },
      { name: 'SEO Fundamentals', iconKey: 'search', color: '#facc15', anim: { beatFade: true } },
      { name: 'React.js Development', iconKey: 'react', color: '#57b6ff', anim: { spin: true } },
      { name: 'Responsive Design', iconKey: 'mobile', color: '#63E6BE', anim: { bounce: true } },
      { name: 'MERN / MEAN Stack', iconKey: 'layerGroup', color: '#1ae0a4', anim: { flip: true }, preserved: true },
      { name: 'Kivy / KivyMD & Buildozer', iconKey: 'mobile', color: '#34d399', anim: { shake: true }, preserved: true },
    ],
  },
];

export const EXPERIENCES = [
  {
    id: 'stitchy',
    role: 'Full Stack Web Developer (Freelance)',
    company: 'Stitchy',
    location: 'New Delhi (Remote)',
    duration: 'June 2026 – Present',
    category: "Women's Fashion E-commerce",
    website: 'https://stichy.co.in/',
    identity:
      "Stitchy is an online clothing store specializing in kurtis, women's tops and trending apparel for girls and women.",
    bullets: [
      "Developed a women's fashion e-commerce website featuring kurtis, tops and trending clothing for girls and women.",
      'Implemented product management, shopping cart, customer authentication and responsive shopping functionality.',
    ],
  },
  {
    id: 'pearls-and-kashmir',
    role: 'Full Stack Web Developer (Freelance)',
    company: 'Pearls & Kashmir',
    location: 'New Delhi (Remote)',
    duration: 'June 2026 – Present',
    category: 'Luxury Handmade Shawls E-commerce',
    website: 'https://pearlsandkashmir.com/',
    identity:
      'Pearls & Kashmir is a luxury online shopping website specializing in handmade Kashmiri shawls and premium traditional products.',
    bullets: [
      'Developed a luxury e-commerce website specializing in handcrafted Kashmiri shawls and premium traditional products.',
      'Implemented product listings, product detail pages, responsive layouts and full-stack website functionality.',
    ],
  },
  {
    id: 'formedecor',
    role: 'Full Stack Web Developer (Freelance)',
    company: 'FormeDecor',
    location: 'New Delhi (Remote)',
    duration: 'May 2026 – Present',
    category: 'Lighting & Home Décor E-commerce',
    website: 'https://formedecor.com/',
    identity:
      'FormeDecor is an e-commerce website specializing in decorative lighting, lamps and home décor products.',
    bullets: [
      'Developed and maintained an e-commerce website specializing in decorative lamps, lighting products and premium home décor.',
      'Implemented product listings, category pages, shopping features and responsive interfaces to improve the customer shopping experience.',
    ],
  },
  {
    id: 'bds-services',
    role: 'Full Stack Web Developer',
    company: 'BDS Services',
    location: 'Noida',
    duration: 'May 2026 – Present',
    category: 'E-commerce Services Website',
    website: 'https://bdsserve.com/',
    relatedUrl: 'https://converter.bdsserve.com/',
    relatedLabel: 'Marketplace Image Converter',
    identity:
      'BDS Services is an e-commerce services website offering online business services, seller solutions and related tools.',
    bullets: [
      'Developed an e-commerce services website offering online business solutions and tools for sellers.',
      'Built the Marketplace Image Converter and implemented responsive service pages, contact features and website deployment.',
    ],
  },
  {
    id: 'thewacademy',
    role: 'Full Stack Web Developer (Freelance)',
    company: 'TheWAcademy',
    location: 'New Delhi (Remote)',
    duration: 'May 2025 – Present',
    category: 'Online Teaching Platform',
    website: 'https://www.thewacademy.com/',
    identity: 'TheWAcademy is an online teaching and virtual classroom website hosted on Hostinger.',
    bullets: [
      'Developed an online teaching and virtual classroom website using TypeScript and the MERN stack, including student dashboards and learning features.',
      'Worked on backend APIs, video and course sections, payment functionality, and website hosting and deployment on Hostinger.',
    ],
  },
];

export const PROJECTS = [
  {
    id: 'formedecor',
    name: 'FormeDecor',
    category: 'Lighting & Home Décor E-commerce',
    filterGroup: 'client',
    featured: true,
    image: formedecorImg,
    imageAlt: 'Screenshot of FormeDecor luxury lighting and home décor storefront',
    description:
      'An e-commerce website specializing in decorative lamps, floor lamps, cordless lighting and premium home décor with category browsing, search, shopping bag and dark/light theming.',
    technologies: ['Next.js', 'React.js', 'REST APIs', 'CSS3', 'Responsive Design'],
    liveUrl: 'https://formedecor.com/',
    liveLabel: 'Live Demo',
  },
  {
    id: 'stitchy',
    name: 'Stitchy',
    category: "Women's Fashion E-commerce",
    filterGroup: 'client',
    featured: true,
    image: stichyImg,
    imageAlt: "Screenshot of Stitchy women's fashion e-commerce storefront",
    description:
      "An online fashion store featuring kurtis, tops, crop tops and trending clothing for girls and women with catalog search, wishlist, shopping bag and customer accounts.",
    technologies: ['Next.js', 'React.js', 'Full-Stack E-commerce', 'Authentication', 'CSS3'],
    liveUrl: 'https://stichy.co.in/',
    liveLabel: 'Live Demo',
  },
  {
    id: 'pearls-and-kashmir',
    name: 'Pearls & Kashmir',
    category: 'Luxury Handmade Products E-commerce',
    filterGroup: 'client',
    featured: true,
    image: pearlsAndKashmirImg,
    imageAlt: 'Screenshot of Pearls & Kashmir luxury Kashmiri shawls storefront',
    description:
      'A luxury online store specializing in handcrafted Kashmiri Pashmina shawls (Sozni, Kani Weave, Kalamkari) with multi-currency display, heritage storytelling and cart flows.',
    technologies: ['React.js', 'Vite', 'REST APIs', 'Responsive Design', 'Full-Stack'],
    liveUrl: 'https://pearlsandkashmir.com/',
    liveLabel: 'Live Demo',
  },
  {
    id: 'bds-services',
    name: 'BDS Services',
    category: 'E-commerce Services',
    filterGroup: 'client',
    featured: true,
    image: bdsServeImg,
    imageAlt: 'Screenshot of BDS Services e-commerce seller growth website',
    description:
      'An e-commerce services website offering marketplace onboarding, cataloging, growth consultation and digital tools for sellers across Amazon, Flipkart, Myntra and more.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design', 'Hostinger'],
    liveUrl: 'https://bdsserve.com/',
    liveLabel: 'Live Demo',
  },
  {
    id: 'thewacademy',
    name: 'TheWAcademy',
    category: 'Online Teaching Platform',
    filterGroup: 'client',
    featured: true,
    image: theWAcademyImg,
    imageAlt: 'Screenshot of TheWAcademy online teaching and virtual classroom website',
    description:
      'An online teaching and virtual classroom platform with student dashboards, course & live session modules, payment integration and backend APIs hosted on Hostinger.',
    technologies: ['TypeScript', 'React.js', 'Node.js', 'Express.js', 'MongoDB', 'Hostinger'],
    liveUrl: 'https://www.thewacademy.com/',
    liveLabel: 'Live Demo',
  },
  {
    id: 'marketplace-image-converter',
    name: 'Marketplace Image Converter',
    category: 'Web Application / Utility Tool',
    filterGroup: 'frontend',
    featured: true,
    image: converterImg,
    imageAlt: 'Screenshot of BDS Services Marketplace Image Converter web application',
    description:
      'A client-side batch image conversion utility with 15+ locked e-commerce marketplace presets (Amazon, Flipkart, Myntra, AJIO, Nykaa, Meesho, Walmart, Blinkit, Zepto) plus custom dimensions, DPI/KB targets, clean filenames and ZIP download.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'HTML5 Canvas', 'Client-side ZIP'],
    liveUrl: 'https://converter.bdsserve.com/',
    liveLabel: 'Live Demo',
  },
  {
    id: 'bhikham-food',
    name: 'Bhikham Food',
    category: 'Food & Organic Snacks E-commerce',
    filterGroup: 'client',
    featured: false,
    image: bhikhamFoodImg,
    imageAlt: 'Screenshot of Bhikham Food organic makhana e-commerce website',
    description:
      'An organic roasted makhana (fox nuts) e-commerce storefront featuring product catalog pages, flavor showcases, pricing displays and brand storytelling deployed on Render.',
    technologies: ['Next.js', 'React.js', 'Tailwind CSS', 'Render'],
    liveUrl: 'https://bhikhamfood.onrender.com/',
    liveLabel: 'Live Demo',
  },
  {
    id: 'letitwe-tech',
    name: 'LetItWe Tech',
    category: 'Tech Outsourcing Website',
    filterGroup: 'frontend',
    featured: false,
    image: letItWeImg,
    imageAlt: 'Screenshot of LetItWe Tech outsourcing services website',
    description:
      'A custom tech outsourcing website presenting web development, web hosting, data analysis and server management services with client showcases and enquiry CTAs.',
    technologies: ['React.js', 'JavaScript', 'CSS3', 'Render'],
    liveUrl: 'https://letitwe-tech.onrender.com/',
    liveLabel: 'Live Demo',
  },
  {
    id: 'personal-developer-portfolio',
    name: 'Personal Developer Portfolio',
    category: 'Full-Stack Portfolio',
    filterGroup: 'fullstack',
    duration: '13 Jan 2025 – Jan 2025',
    image: demoPortfolioImg,
    imageAlt: 'Screenshot of Personal Developer Portfolio project',
    description:
      'Full-stack personal developer portfolio built to showcase skills, project galleries and live Nodemailer contact inquiries backed by Express.js and MongoDB.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Node.js', 'Express.js', 'MongoDB', 'Git'],
    liveUrl: 'https://personalportfolio-site.onrender.com/',
    liveLabel: 'Live Demo',
    codeUrl: 'https://github.com/notfound07/PersonalDeveloperPortfolio',
  },
  {
    id: 'visionaryart-technologies',
    name: 'VisionaryArt Technologies Pvt Ltd - Freelance Project',
    category: 'Freelance E-commerce',
    filterGroup: 'client',
    duration: 'May 2024 – Jan 2025',
    image: demoVatImg,
    imageAlt: 'Screenshot of VisionaryArt Technologies shopping website',
    description:
      'Freelance e-commerce shopping website featuring user accounts, order management, mobile-friendly product browsing and an admin dashboard for site management.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Node.js', 'Express.js', 'MongoDB', 'Git'],
    liveUrl: 'https://visionaryarttech.com/',
    liveLabel: 'Live Demo',
    codeUrl: 'https://github.com/notfound07/VAT',
  },
  {
    id: 'reserveit',
    name: 'ReserveIt - Online Restaurant Table Reservation System',
    category: 'Full-Stack Web App',
    filterGroup: 'fullstack',
    duration: '15 Dec 2023 – 5 Apr 2024',
    image: demoReserveItImg,
    imageAlt: 'Screenshot of ReserveIt online restaurant reservation platform',
    description:
      'Online restaurant table reservation platform supporting restaurant search by location and cuisine, real-time table availability, booking confirmations and email notifications.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Node.js', 'Express.js', 'MongoDB', 'Git'],
    liveUrl: 'https://reserveit-site.onrender.com/',
    liveLabel: 'Live Demo',
    codeUrl: 'https://github.com/notfound07/ReserveIt',
  },
  {
    id: 'bloghouse',
    name: 'BlogHouse - Read And Post Blogs',
    category: 'Full-Stack Web App',
    filterGroup: 'fullstack',
    duration: '10 Nov 2024 – 12 Nov 2024',
    image: demoBlogHouseImg,
    imageAlt: 'Screenshot of BlogHouse blogging platform',
    description:
      'React and MERN-based blogging web application allowing users to create, publish, categorize and read community blog posts in a clean interface.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Node.js', 'Express.js', 'MongoDB', 'Git'],
    liveUrl: 'https://bloghouse-site.onrender.com/',
    liveLabel: 'Live Demo',
    codeUrl: 'https://github.com/notfound07/BlogHouse',
  },
  {
    id: 'gymfluencer',
    name: 'GymFluencer - Track Your Fitness Journey',
    category: 'Frontend Web App',
    filterGroup: 'frontend',
    duration: '15 Dec 2024 – 18 Dec 2024',
    image: demoGymFluencerImg,
    imageAlt: 'Screenshot of GymFluencer fitness tracking web application',
    description:
      'React-based fitness platform offering workout routines, rep and calorie tracking, progress monitoring and accessible health tools.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Git'],
    liveUrl: 'https://gymfluencer-site.onrender.com/',
    liveLabel: 'Live Demo',
    codeUrl: 'https://github.com/notfound07/GymFluencer',
  },
  {
    id: 'developer-portfolio-v2',
    name: 'Developer Portfolio',
    category: 'Frontend Portfolio',
    filterGroup: 'frontend',
    duration: '28 Aug 2024 – 5 Sep 2024',
    image: demoDevPortfolioImg,
    imageAlt: 'Screenshot of earlier Developer Portfolio website',
    description:
      'Responsive personal developer portfolio built with React.js, deployed on GitHub Pages with interactive sections for profile, expertise and contact details.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Git'],
    liveUrl: 'https://notfound07.github.io/DevPortfolio/',
    liveLabel: 'Live Demo',
    codeUrl: 'https://github.com/notfound07/DevPortfolio',
  },
  {
    id: 'picture-in-picture',
    name: 'Picture-in-Picture',
    category: 'Browser API Utility',
    filterGroup: 'frontend',
    duration: '19 Dec 2024 – 21 Dec 2024',
    image: demoPipImg,
    imageAlt: 'Screenshot of Picture-in-Picture React media store demo',
    description:
      "React application demonstrating the browser's Picture-in-Picture API (requestPictureInPicture and exitPictureInPicture) so product videos continue playing in a floating window.",
    technologies: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Git'],
    liveUrl: 'https://picture-in-picture.onrender.com/',
    liveLabel: 'Live Demo',
    codeUrl: 'https://github.com/notfound07/Picture-in-Picture',
  },
  {
    id: 'simple-portfolio',
    name: 'Simple Portfolio',
    category: 'Frontend Portfolio',
    filterGroup: 'frontend',
    duration: '20 Aug 2024 – 21 Aug 2024',
    image: demoSimplePortfolioImg,
    imageAlt: 'Screenshot of Simple Portfolio website',
    description:
      'Clean, minimal portfolio website built with React.js presenting education, freelance overview and direct project links.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Git'],
    liveUrl: 'https://notfound07.github.io/portfolio/',
    liveLabel: 'Live Demo',
    codeUrl: 'https://github.com/notfound07/portfolio',
  },
  {
    id: 'trigger-android-app',
    name: 'Trigger - Android Application',
    category: 'Mobile Application (Python)',
    filterGroup: 'mobile',
    duration: '30 Nov 2021 – 1 Mar 2022',
    image: demoTriggerImg,
    imageAlt: 'Illustration of Trigger Python and Kivy Android application',
    description:
      'Android application built with Python, Kivy, KivyMD and SQLite featuring USSD phone info lookup, location services and YouTube audio download packaged via Buildozer.',
    technologies: ['Python', 'Kivy', 'KivyMD', 'SQLite', 'Buildozer'],
    liveUrl: 'https://github.com/notfound07/Trigger/blob/main/Trigger.apk',
    liveLabel: 'APK Demo',
    codeUrl: 'https://github.com/notfound07/Trigger',
  },
];

export const PROJECT_FILTERS = [
  { id: 'all', label: 'All Projects' },
  { id: 'client', label: 'Client & E-commerce' },
  { id: 'fullstack', label: 'Full-Stack Apps' },
  { id: 'frontend', label: 'Frontend & Tools' },
  { id: 'mobile', label: 'Mobile & Python' },
];

export const SERVICES = [
  {
    id: 'web-development',
    title: 'Website Development',
    image: developmentImg,
    alt: 'Website development workflow illustration showing React, Node.js, Express and MongoDB',
    description:
      'Building responsive, scalable, and modern websites and full-stack e-commerce applications using React.js, Next.js, TypeScript, Node.js and databases.',
    ctaNote: 'You are one ping away from hiring me for freelance projects or engineering roles.',
    mailUrl:
      'https://mail.google.com/mail/?view=cm&fs=1&to=amanbhatt199916@gmail.com&su=Freelance%20or%20Job%20Hiring%20Inquiry%20For%20Website%20Development',
  },
  {
    id: 'ui-ux-design',
    title: 'UI & UX Design Using Figma',
    image: figmaImg,
    alt: 'UI and UX design system tokens and Figma component workspace illustration',
    description:
      'Crafting user-friendly, accessible and visually structured interfaces tailored to your product goals and responsive across devices.',
    ctaNote: 'You are one ping away from hiring me for freelance projects or engineering roles.',
    mailUrl:
      'https://mail.google.com/mail/?view=cm&fs=1&to=amanbhatt199916@gmail.com&su=Freelance%20or%20Job%20Hiring%20Inquiry%20For%20UI%20And%20UX%20Design',
  },
  {
    id: 'website-deployment',
    title: 'Website Deployment',
    image: deploymentImg,
    alt: 'Website hosting, server deployment and performance monitoring illustration',
    description:
      'Ensuring reliable deployment, domain setup and hosting across Render, Hostinger and AWS EC2 with clean performance and production stability.',
    ctaNote: 'You are one ping away from hiring me for freelance projects or engineering roles.',
    mailUrl:
      'https://mail.google.com/mail/?view=cm&fs=1&to=amanbhatt199916@gmail.com&su=Freelance%20or%20Job%20Hiring%20Inquiry%20For%20Website%20Deployment',
  },
];

export const EDUCATION = [
  {
    id: 'mca',
    degree: 'Master of Computer Applications (MCA)',
    institution: 'Indira Gandhi National Open University (IGNOU)',
    location: 'New Delhi',
    field: 'Computer Applications',
    duration: '2022 – 2026',
    detailLabel: 'Status',
    detailValue: 'Completed',
  },
  {
    id: 'bca',
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Guru Gobind Singh Indraprastha University (GGSIPU)',
    location: 'New Delhi',
    field: 'Computer Applications',
    duration: '2019 – 2022',
    detailLabel: 'CGPA',
    detailValue: '8.56',
  },
];

export const CERTIFICATIONS = [
  {
    id: 'python-udemy',
    title: 'Python',
    provider: 'Udemy',
    date: 'October 2021',
    url: 'https://drive.google.com/file/d/15eZ_juNl_a5LaQ6hjy3BHNxtdbZUpYik/view',
  },
];
