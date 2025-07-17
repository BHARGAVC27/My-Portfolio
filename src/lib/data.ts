import type { Project, Education, Achievement } from './types';

export const projects: Project[] = [
  {
    id: 'project-1',
    title: 'AI-Powered Research Assistant',
    description: 'A tool that leverages NLP to summarize academic papers and extract key findings.',
    longDescription: 'The AI-Powered Research Assistant is a web application designed to accelerate literature reviews for students and researchers. By uploading a PDF or providing a URL to an academic paper, the tool uses a fine-tuned language model to generate concise summaries, identify key concepts, and extract methodologies and conclusions. This saves users hours of manual reading and helps in quickly assessing the relevance of a paper.',
    technologies: ['Next.js', 'Python', 'Flask', 'Docker', 'Google Cloud', 'Tailwind CSS'],
    imageUrl: 'https://placehold.co/600x400.png',
    outcome: 'Successfully developed a fully functional prototype that reduced paper analysis time by an average of 60%. The project was presented at the university tech fair and received positive feedback for its practical application.',
    liveUrl: '#',
    repoUrl: '#',
    "imageHint": "research paper"
  },
  {
    id: 'project-2',
    title: 'Campus Event Navigator',
    description: 'A mobile-friendly web app to discover and RSVP to university events.',
    longDescription: 'The Campus Event Navigator addresses the challenge of event discovery on a large university campus. It aggregates events from multiple university calendars and department websites into a single, searchable interface. Features include filtering by category, date, and organization, as well as an RSVP system that integrates with users\' personal calendars. The frontend is built with React and the backend with Node.js and a PostgreSQL database.',
    technologies: ['React', 'Node.js', 'Express', 'PostgreSQL', 'JWT', 'Google Maps API'],
    imageUrl: 'https://placehold.co/600x400.png',
    outcome: 'The app was adopted by the student government as the official platform for campus-wide event promotion. It achieved over 2,000 active users within the first semester of launch.',
    liveUrl: '#',
    repoUrl: '#',
    "imageHint": "mobile app screen"
  },
  {
    id: 'project-3',
    title: 'Data Visualization Dashboard',
    description: 'A dashboard for visualizing and interacting with public census data.',
    longDescription: 'This project involved creating an interactive dashboard to make U.S. census data more accessible and understandable to the general public. Using D3.js and React, the application presents demographic, economic, and social data through a series of charts, graphs, and maps. Users can filter data by state and county to explore trends and patterns over time.',
    technologies: ['React', 'D3.js', 'pandas', 'API', 'Data Visualization'],
    imageUrl: 'https://placehold.co/600x400.png',
    outcome: 'Created a powerful tool for data exploration that was featured in a data science blog. The project honed skills in frontend data visualization and handling large datasets efficiently.',
    liveUrl: '#',
    repoUrl: '#',
    "imageHint": "dashboard charts"
  },
  {
    id: 'project-4',
    title: 'Peer-to-Peer Tutoring Platform',
    description: 'A platform connecting students for academic help and skill sharing.',
    longDescription: 'This full-stack application facilitates a marketplace where students can offer or seek tutoring services. It includes user profiles, a search and filtering system for subjects, a scheduling module, and a secure messaging system. The platform aims to make academic support more accessible and affordable within the student community.',
    technologies: ['Vue.js', 'Firebase', 'Firestore', 'Authentication', 'Cloud Functions'],
    imageUrl: 'https://placehold.co/600x400.png',
    outcome: 'Launched a beta version to the computer science department, facilitating over 50 tutoring sessions. The project provided deep experience in full-stack development and managing a live application with real users.',
    liveUrl: '#',
    repoUrl: '#',
    "imageHint": "online learning"
  },
];

export const education: Education[] = [
  {
    id: 'edu-1',
    institution: 'University of Technology',
    degree: 'Bachelor of Science in Computer Science',
    period: '2020 - 2024',
    description: 'Focused on software engineering, artificial intelligence, and data structures. Maintained a 3.9/4.0 GPA while actively participating in coding clubs and hackathons.'
  },
  {
    id: 'edu-2',
    institution: 'Online Learning Consortium',
    degree: 'Certificate in Full-Stack Web Development',
    period: '2022',
    description: 'Completed an intensive 6-month bootcamp covering the MERN stack (MongoDB, Express, React, Node.js), along with modern deployment and DevOps practices.'
  }
];

export const achievements: Achievement[] = [
  {
    id: 'ach-1',
    title: 'Dean\'s List',
    issuer: 'University of Technology',
    date: '2021, 2022, 2023',
    description: 'Awarded for achieving academic excellence with a semester GPA of 3.8 or higher.'
  },
  {
    id: 'ach-2',
    title: 'Innovation Scholarship',
    issuer: 'Tech Innovators Foundation',
    date: '2023',
    description: 'A merit-based scholarship awarded for the proposal of the AI-Powered Research Assistant project, recognizing its potential impact on academic research.'
  },
  {
    id: 'ach-3',
    title: 'First Place, University Hackathon',
    issuer: 'UT-Code',
    date: '2022',
    description: 'Led a team of four to build a prototype for a campus sustainability app within a 24-hour period, winning first prize out of 30 teams.'
  }
];
