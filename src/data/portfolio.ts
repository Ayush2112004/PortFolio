export type PieceName = 'King' | 'Queen' | 'Rook' | 'Bishop' | 'Knight' | 'Pawn';

export type ProjectId = 'tripsphere' | 'road-damage' | 'blogverse';

export interface ProjectItem {
  id: ProjectId;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  roleNote: string;
  ownershipLabel: string;
  repoUrl: string;
  repoLabel: string;
  summary: string;
  details: string[];
  highlights: { label: string; value: string }[];
  stack: string[];
  architectureNote: string;
  relatedPieces: PieceName[];
}

export interface ChessSkillPiece {
  name: PieceName;
  icon: string;
  start: string;
  title: string;
  discipline: string;
  description: string;
  tags: string[];
  projectId: ProjectId;
  moveHint: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  type: string;
}

export const PROFILE = {
  name: 'Ayush Rathi',
  shortMark: 'AR',
  role: 'Software Engineer',
  email: 'ayushrathi125@gmail.com',
  github: 'https://github.com/Ayush2112004',
  githubHandle: 'Ayush2112004',
  linkedin: 'https://www.linkedin.com/in/ayush-rathi-6132232a6',
  education: {
    institution: 'Vellore Institute of Technology, Bhopal',
    degree: 'Bachelor of Technology in Computer Science and Engineering',
    period: '2023–2027',
    cgpa: '8.56 / 10.0',
  },
  heroTagline: 'Every piece has a purpose.',
  heroIntro:
    'I build full-stack web applications, tested backend services, containerized deployment workflows, and practical machine-learning experiments.',
  aboutLead:
    'I’m a Computer Science and Engineering undergraduate at VIT Bhopal (2023–2027, CGPA 8.56/10) who prefers understanding how every layer of a system behaves before putting it together.',
  aboutParagraphs: [
    'On the application side, that shows up in TripSphere — wiring a React interface to an Express API and MongoDB with server-side price recalculation, Stripe test-mode payments, and a refusal to start the server when the database is down. On the delivery side, I work with Docker, GitHub Actions, Azure, AWS fundamentals, Kubernetes manifests, and deployment documentation.',
    'Alongside web engineering, I explore applied computer vision with TensorFlow, Keras, and Flask. In my road damage detection project, I fine-tuned MobileNetV2 to classify cracks, manholes, and potholes while keeping validation data unaugmented and flagging predictions below 0.60 as uncertain rather than overstating confidence.',
  ],
};

export const RESUME_CONFIG = {
  filePath: '/Ayush_Rathi_Resume.pdf',
  downloadName: 'Ayush_Rathi_Resume.pdf',
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'tripsphere',
    index: '01',
    title: 'TripSphere',
    subtitle: 'Travel Booking Platform',
    category: 'Full-stack · CI/CD · Cloud',
    roleNote: 'Solo full-stack build with automated CI/CD',
    ownershipLabel: 'Personal repository',
    repoUrl: 'https://github.com/Ayush2112004/TripSphere',
    repoLabel: 'View on GitHub',
    summary:
      'A travel booking platform built with React, Node.js, Express.js, MongoDB, Docker, Azure, and GitHub Actions, unifying flights, hotels, and holiday packages behind server-verified checkout.',
    details: [
      'Unified checkout across 3 booking flows — flights, hotels, and holiday packages — with server-side price recalculation and Stripe test-mode payments.',
      'Automated a 4-job GitHub Actions pipeline that builds the React frontend, runs 14 backend checks, publishes 2 Docker images to GitHub Container Registry (GHCR), and deploys to an Azure VM.',
      'Verified JWT handling, server-side pricing, multi-night hotel totals, MongoDB outage behavior, HTTP 503 responses when the database is unavailable, CI health checks, and startup/shutdown paths.',
      'Hardened runtime lifecycle so the Express API refuses to bind when MongoDB is unavailable and cleanly closes database connections on shutdown.',
    ],
    highlights: [
      { label: 'CI/CD Pipeline', value: '4 jobs · 2 GHCR images' },
      { label: 'Backend Checks', value: '14 automated checks' },
      { label: 'Booking Flows', value: 'Flights, Hotels, Packages' },
    ],
    stack: [
      'React',
      'Node.js',
      'Express.js',
      'MongoDB',
      'JWT',
      'Stripe (test mode)',
      'Docker',
      'GitHub Actions',
      'Azure VM',
    ],
    architectureNote:
      'Client totals are never trusted at checkout. The backend recalculates every booking server-side before creating a Stripe test-mode payment, and startup health gates prevent serving traffic without an active MongoDB connection.',
    relatedPieces: ['King', 'Queen', 'Rook', 'Bishop'],
  },
  {
    id: 'road-damage',
    index: '02',
    title: 'Road Damage Detection System',
    subtitle: 'Pavement Defect Classification',
    category: 'Machine Learning · Computer Vision',
    roleNote: 'Model fine-tuning, evaluation & Flask API',
    ownershipLabel: 'Personal repository',
    repoUrl: 'https://github.com/Ayush2112004/road-damage-detection-ml',
    repoLabel: 'View on GitHub',
    summary:
      'A computer vision pipeline using Python, TensorFlow, Keras, MobileNetV2, and Flask to classify road images into cracks, manholes, and potholes with uncertainty flagging.',
    details: [
      'Fine-tuned MobileNetV2 in TensorFlow and Keras while keeping the final 20 backbone layers trainable to classify 3 road-image categories: crack, manhole, and pothole.',
      'Applied training augmentation (rotation, shifts, zoom, and horizontal flips) while keeping validation preprocessing strictly separate so evaluation runs on unaugmented images.',
      'Evaluated predictions against true labels using a confusion matrix and accuracy, saving the best model checkpoint based on validation loss.',
      'Served inference through a Flask image-upload API that resizes inputs to 224 × 224, applies MobileNetV2 preprocessing, and flags confidence scores below 0.60 as uncertain in the HTML upload interface.',
    ],
    highlights: [
      { label: 'Architecture', value: 'MobileNetV2 (last 20 trainable)' },
      { label: 'Input Size', value: '224 × 224 px' },
      { label: 'Uncertainty Gate', value: 'Flagged below 0.60' },
    ],
    stack: ['Python', 'TensorFlow', 'Keras', 'MobileNetV2', 'Flask', 'NumPy', 'HTML'],
    architectureNote:
      'No accuracy number is fabricated or overstated here. The focus is disciplined transfer learning: clean separation between augmented training and unaugmented validation sets, checkpointing by validation loss, and conservative uncertainty flags in the web uploader.',
    relatedPieces: ['Pawn'],
  },
  {
    id: 'blogverse',
    index: '03',
    title: 'BlogVerse',
    subtitle: 'Three-Tier Publishing Application',
    category: 'DevOps · Containers · Documentation',
    roleNote: 'Updated project deployment documentation',
    ownershipLabel: 'External team repository',
    repoUrl: 'https://github.com/PriyanshuSingh10114/BlogVerse-three-tier-deployment',
    repoLabel: 'View repository on GitHub',
    summary:
      'A three-tier publishing application pairing a React frontend served by NGINX, a Node.js and Express REST API, and MongoDB, with containerized builds and Kubernetes reference guides.',
    details: [
      'Three-tier architecture separating a React frontend served by NGINX, an Express REST API tier, and MongoDB for application data.',
      'Repository defines 2 multi-stage Docker builds (frontend and API), with both final container images configured to run as non-root users.',
      'My documented contribution in this repository was updating the project deployment documentation — I do not claim ownership of the repository or undocumented deployment work.',
      'Includes Kubernetes manifests and an AWS EKS guide detailing Amazon ECR image publishing and workload setup.',
    ],
    highlights: [
      { label: 'Architecture', value: 'NGINX · Express · MongoDB' },
      { label: 'Docker Builds', value: '2 multi-stage, non-root' },
      { label: 'My Contribution', value: 'Deployment docs update' },
    ],
    stack: ['React', 'NGINX', 'Node.js', 'Express.js', 'MongoDB', 'Docker', 'Kubernetes', 'AWS EKS'],
    architectureNote:
      'This is a collaborative repository hosted under PriyanshuSingh10114. I specifically updated its deployment documentation, while the broader codebase defines the non-root multi-stage Dockerfiles, Kubernetes manifests, and AWS EKS/ECR setup guide.',
    relatedPieces: ['Knight'],
  },
];

export const SKILL_PIECES: ChessSkillPiece[] = [
  {
    name: 'King',
    icon: '♚',
    start: 'e2',
    title: 'System thinking',
    discipline: 'Architecture & Reliability',
    description:
      'I map how the frontend, API, database, tests, and deployment pipeline depend on one another — designing failure handling so services refuse to bind on broken state and shut down cleanly.',
    tags: ['System Design', 'MVC', 'API Contracts', 'Failure Handling', 'Health Checks'],
    projectId: 'tripsphere',
    moveHint: 'Moves 1 square in any direction',
  },
  {
    name: 'Queen',
    icon: '♛',
    start: 'e7',
    title: 'Full-stack development',
    discipline: 'End-to-End Applications',
    description:
      'I build across the stack — from React interfaces and state flows to Express REST APIs, MongoDB schemas, JWT auth, and server-side checkout logic verified with automated tests.',
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'Stripe (test)'],
    projectId: 'tripsphere',
    moveHint: 'Slides diagonally, horizontally, or vertically',
  },
  {
    name: 'Rook',
    icon: '♜',
    start: 'b6',
    title: 'Backend and APIs',
    discipline: 'Services & Verification',
    description:
      'I build predictable REST services with Node.js, Express.js, and Flask, backing auth, pricing, and outage paths with automated checks and clean HTTP status semantics such as 503 on database loss.',
    tags: ['Node.js', 'Express.js', 'Flask', 'REST APIs', 'JWT Authentication', 'API Testing'],
    projectId: 'tripsphere',
    moveHint: 'Slides orthogonally along files and ranks',
  },
  {
    name: 'Bishop',
    icon: '♝',
    start: 'g6',
    title: 'Frontend',
    discipline: 'Interfaces & Motion',
    description:
      'I craft responsive, readable interfaces with React.js, Vite, HTML5, CSS3, Tailwind CSS, and purposeful Framer Motion transitions — keeping semantics, keyboard navigation, and contrast intact.',
    tags: ['React.js', 'Vite', 'HTML5', 'CSS3', 'Tailwind CSS', 'Framer Motion'],
    projectId: 'tripsphere',
    moveHint: 'Slides diagonally across matching tiles',
  },
  {
    name: 'Knight',
    icon: '♞',
    start: 'd4',
    title: 'Cloud and DevOps',
    discipline: 'Containers & Delivery',
    description:
      'I bridge code and infrastructure with multi-stage Docker builds, GitHub Actions workflows, Azure VM deployment, AWS fundamentals, Kubernetes manifests, Terraform, Ansible, and Linux tooling.',
    tags: ['Docker', 'Kubernetes', 'GitHub Actions', 'Azure', 'AWS', 'Terraform', 'Ansible', 'Linux'],
    projectId: 'blogverse',
    moveHint: 'Jumps in an L-shape over occupied squares',
  },
  {
    name: 'Pawn',
    icon: '♟',
    start: 'f3',
    title: 'Machine learning',
    discipline: 'Transfer Learning & Evaluation',
    description:
      'I run grounded ML experiments with Python, TensorFlow, Keras, NumPy, Pandas, and scikit-learn — separating training augmentation from validation and surfacing low-confidence predictions transparently.',
    tags: ['Python', 'TensorFlow', 'Keras', 'MobileNetV2', 'NumPy', 'Pandas', 'scikit-learn'],
    projectId: 'road-damage',
    moveHint: 'Advances forward one square',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Languages',
    items: ['Python', 'Java', 'JavaScript', 'C++'],
  },
  {
    category: 'Frontend',
    items: ['React.js', 'Vite', 'HTML5', 'CSS3', 'Tailwind CSS', 'Framer Motion'],
  },
  {
    category: 'Backend',
    items: ['Node.js', 'Express.js', 'Flask', 'REST APIs', 'API Testing', 'JWT Authentication', 'MVC'],
  },
  {
    category: 'Databases',
    items: ['MySQL', 'SQL', 'MongoDB', 'Mongoose'],
  },
  {
    category: 'Cloud',
    items: ['AWS EC2', 'AWS S3', 'AWS IAM', 'AWS VPC', 'Microsoft Azure'],
  },
  {
    category: 'DevOps & Tools',
    items: ['Docker', 'Kubernetes', 'Terraform', 'Ansible', 'GitHub Actions', 'Git', 'Linux'],
  },
  {
    category: 'Machine Learning',
    items: ['TensorFlow', 'Keras', 'NumPy', 'Pandas', 'scikit-learn'],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Microsoft Certified: Azure Fundamentals (AZ-900)',
    issuer: 'Microsoft',
    type: 'Cloud Certification',
  },
  {
    title: 'MP Online Virtual Internship Program — Artificial Intelligence and Machine Learning',
    issuer: 'MP Online',
    type: 'Virtual Internship Program',
  },
  {
    title: 'MP Online Virtual Internship Program — Advanced Software Development',
    issuer: 'MP Online',
    type: 'Virtual Internship Program',
  },
  {
    title: 'NPTEL Elite Certificate — Artificial Intelligence and Machine Learning',
    issuer: 'NPTEL',
    type: 'Elite Certificate',
  },
];

export const getProjectById = (id: ProjectId): ProjectItem =>
  PROJECTS.find((p) => p.id === id) ?? PROJECTS[0];
