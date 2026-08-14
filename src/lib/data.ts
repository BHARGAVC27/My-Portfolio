import type { Project, Education, Achievement, Experience } from './types';

export const projects: Project[] = [
  {
    id: 'project-1',
    order: 0,
    title: 'Movie App',
    description: 'A modern application for browsing and discovering movies.',
    longDescription: 'A sleek and responsive application that allows users to browse, search, and view details about movies. It leverages an external API to fetch the latest movie data, including summaries, ratings, and cast information, providing a comprehensive cinematic experience.',
    technologies: ['React', 'API', 'JavaScript', 'CSS'],
    imageUrl: '/images/movie-app.png',
    outcome: 'Developed a user-friendly interface for movie enthusiasts to explore a vast library of films, especially our proud TFI-ians. This project sharpened skills in API integration, state management, and frontend development.',
    liveUrl: 'https://tfi-movie-app.vercel.app/',
    repoUrl: 'https://github.com/BHARGAVC27/Movie-App',
    imageHint: 'movie posters collage'
  },
  {
    id: 'project-2',
    order: 1,
    title: 'Full-Stack Property Renting Platform',
    description: 'A full-stack property rental platform built with the MERN stack.',
    longDescription: 'A complete property rental platform built with the MERN stack (MongoDB, Express, React, Node.js). It features user authentication, property listings, a booking system, and a responsive UI, allowing users to list and rent properties seamlessly.',
    technologies: ['MongoDB', 'Express', 'React', 'Node.js', 'JavaScript'],
    imageUrl: '/images/place-holder.svg',
    outcome: 'Created a fully functional, end-to-end rental marketplace. This project provided extensive experience in building and deploying full-stack applications, managing databases, and handling user authentication.',
    liveUrl: '#',
    repoUrl: '#',
    imageHint: 'modern apartment interior'
  },
  {
    id: 'project-3',
    order: 2,
    title: 'FinLog Expense Tracker',
    description: 'An application to track personal expenses, built with the MERN stack.',
    longDescription: 'This application helps users track their daily and monthly expenses. Built using the MERN stack, it provides features for adding, categorizing, and visualizing spending habits to help manage personal finances effectively.',
    technologies: ['MongoDB', 'Express', 'React', 'Node.js', 'JavaScript'],
    imageUrl: '/images/finlog.png',
    outcome: 'Successfully built a practical tool for financial management, demonstrating proficiency in CRUD operations and data visualization within a MERN architecture.',
    liveUrl: '#',
    repoUrl: '#',
    imageHint: 'financial charts graphs'
  },
  {
    id: 'project-4',
    order: 3,
    title: 'Growvault',
    description: 'A comprehensive trading platform, inspired by Zerodha.',
    longDescription: 'Growvault is a full-featured trading platform designed to simulate the experience of leading brokerage sites like Zerodha. It provides users with real-time stock data, portfolio management, and advanced charting tools to practice trading strategies without financial risk.',
    technologies: ['React', 'Node.js', 'WebSocket', 'Tailwind CSS', 'TypeScript'],
    imageUrl: '/images/place-holder.svg',
    outcome: 'This project demonstrates advanced frontend development skills, real-time data handling with WebSockets, and a deep understanding of financial technology application architecture. It showcases the ability to build complex, data-intensive user interfaces.',
    liveUrl: '#',
    repoUrl: '#',
    imageHint: 'stock market dashboard'
  },
  {
    id: 'project-5',
    order: 4,
    title: 'Image Background Remover',
    description: 'A SaaS web app for removing backgrounds from images using AI.',
    longDescription: 'A full-stack MERN application that functions as a SaaS platform. It leverages AI to automatically remove the background from user-uploaded images, providing a clean and professional result. This project demonstrates skills in building scalable web services and integrating AI models.',
    technologies: ['MongoDB', 'Express', 'React', 'Node.js','API', 'SaaS'],
    imageUrl: '/images/bg-erase.png',
    outcome: 'Successfully developed a functional SaaS application that integrates an AI model for background removal. This project involved building a robust backend, a user-friendly frontend, and handling image processing tasks.',
    liveUrl: 'https://bg-erase1.vercel.app/',
    repoUrl: 'https://github.com/BHARGAVC27/Background-Removal-App',
    imageHint: 'photo editing interface'
  },
  {
    id: 'project-6',
    order: 5,
    title: 'Image Recognition App',
    description: 'An AI-powered image recognition app using Next.js and TensorFlow.',
    longDescription: 'This project showcases the integration of a TensorFlow machine learning model into a Next.js application. Users can upload an image, and the application will identify the objects within it, demonstrating a practical application of computer vision on the web.',
    technologies: ['Next.js', 'TensorFlow.js', 'React', 'TypeScript', 'Tailwind CSS'],
    imageUrl: '/images/place-holder.svg',
    imageHint: 'abstract neural network',
    outcome: 'Successfully deployed a machine learning model in a web environment, providing real-time image analysis. This project highlights skills in both frontend development and the application of AI, particularly in handling model loading and inference within a modern web framework.',
    liveUrl: '#',
    repoUrl: '#'
  },
  {
    id: 'project-7',
    order: 6,
    title: 'Headless CMS with Next.js',
    description: 'A flexible and scalable Content Management System built with Next.js.',
    longDescription: 'This project is a powerful Headless CMS built using Next.js, providing a modern alternative to traditional monolithic systems. It allows content creators to manage and deliver content seamlessly across different platforms and devices. The system features a clean and intuitive interface for content management and a robust API for content delivery.',
    technologies: ['Next.js', 'React', 'TypeScript', 'GraphQL', 'PostgreSQL', 'Tailwind CSS'],
    imageUrl: '/images/place-holder.svg',
    imageHint: 'content management dashboard',
    outcome: 'Developed a highly performant and scalable CMS that decouples content management from presentation. This project showcases expertise in building complex back-end systems, API design with GraphQL, and creating dynamic, data-driven front-ends with Next.js.',
    liveUrl: '#',
    repoUrl: '#'
  },
  {
    id: 'project-8',
    order: 7,
    title: 'Next.js Job Portal',
    description: 'A comprehensive job portal for connecting employers and job seekers.',
    longDescription: 'A feature-rich job portal built with Next.js, connecting talent with opportunities. The platform allows employers to post job listings and manage applications, while job seekers can search for openings, apply for positions, and track their application status. It includes features like advanced search filters, user profiles, and an intuitive dashboard for both parties.',
    technologies: ['Next.js', 'React', 'Prisma', 'PostgreSQL', 'Tailwind CSS', 'TypeScript'],
    imageUrl: '/images/place-holder.svg',
    imageHint: 'professional job search',
    outcome: 'Built a full-featured job portal that demonstrates proficiency in creating complex, multi-user applications with Next.js. This project highlights skills in database management with Prisma, user authentication, and building interactive, responsive user interfaces for a two-sided marketplace.',
    liveUrl: '#',
    repoUrl: '#'
  }
];

export const education: Education[] = [
  {
    id: 'edu-1',
    order: 0,
    institution: 'PES University',
    degree: 'Bachelors in Technology (CSE)',
    period: 'Aug 2023 - Present',
    description: 'CGPA: 9.10 (Semester 4 SGPA: 9.46)'
  },
  {
    id: 'edu-2',
    order: 1,
    institution: 'Narayana Junior Colleges',
    degree: 'Intermediate Education (MPC)',
    period: '2021 - 2023',
    description: 'Academic Performance: 98.7%'
  },
  {
    id: 'edu-3',
    order: 2,
    institution: 'LRG Vidyalayam',
    degree: '10th SSC',
    period: 'Completed 2021',
    description: 'Academic Performance: 592/600'
  }
];

export const achievements: Achievement[] = [
  {
    id: 'ach-1',
    order: 0,
    title: 'MRD Scholarship',
    issuer: 'PES University',
    date: '2021-current',
    description: 'Awarded for academic merit, resulting in a 50% reduction in annual tuition fees in fourth semester.'
  },
  {
    id: 'ach-2',
    order: 1,
    title: 'CNR Scholarship',
    issuer: 'PES University',
    date: '2021-current',
    description: 'Awarded for academic merit, resulting in a 40% reduction in annual tuition fees for three consecutive semesters.'
  },
  {
    id: 'ach-3',
    order: 2,
    title: 'First Prize, Design Thinking',
    issuer: 'College Bootstrap Initiative',
    date: '2021',
    description: 'Led a team to win first place in a university-wide design thinking competition for our innovative project concept.'
  },
];

export const experience: Experience[] = [];
