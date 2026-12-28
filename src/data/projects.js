import quedinePreview from '../assets/projects/quedine.png';
import scansafePreview from '../assets/projects/scansafe.jpg';
import smartFileManagerPreview from '../assets/projects/smart-file-manager.jpg';
import streamflixPreview from '../assets/projects/streamflix.png';
import tunematchPreview from '../assets/projects/tunematch.png';
import workflowxPreview from '../assets/projects/workflowx.png';

export const projects = [
  {
    id: 'workflowx',
    index: '01',
    name: 'WorkFlowX',
    tagline: 'Enterprise Workflow Management System',
    description:
      'An enterprise workflow management platform that helps multiple organizations digitize request processing, configure multi-step approvals, manage role-based permissions, and monitor operational activities through centralized analytics.',
    technologies: [
      'React',
      'Python',
      'FastAPI',
      'SQLAlchemy',
      'MySQL',
      'REST APIs',
      'RBAC',
      'Multi-Tenant',
    ],
    githubUrl: 'https://github.com/meghithsunil/WorkFlowX',
    liveUrl: null,
    featured: true,
    previewType: 'workflowx',
    previewImage: workflowxPreview,
  },
  {
    id: 'tunematch',
    index: '02',
    name: 'TuneMatch',
    tagline: 'Smart Music Recommendation System',
    description:
      'A smart music recommendation system engineered with a fast Python backend, structured ORM data models, and relational database persistence to deliver tailored music discovery.',
    technologies: ['Python', 'FastAPI', 'SQLAlchemy', 'MySQL'],
    githubUrl: 'https://github.com/meghithsunil/TuneMatch',
    liveUrl: null,
    featured: true,
    previewType: 'tunematch',
    previewImage: tunematchPreview,
  },
  {
    id: 'queuedine',
    index: '03',
    name: 'QueueDine',
    tagline: 'Intelligent Restaurant Table Allocation System',
    description:
      'An intelligent restaurant table allocation project designed to streamline dining capacity management, reduce wait friction, and coordinate table availability efficiently.',
    technologies: ['Python', 'Backend Logic', 'Table Allocation'],
    githubUrl: 'https://github.com/meghithsunil/QueueDine',
    liveUrl: null,
    featured: true,
    previewType: 'queuedine',
    previewImage: quedinePreview,
  },
  {
    id: 'scansafe',
    index: '04',
    name: 'ScanSafe',
    tagline: 'QR Phishing Detection System',
    description:
      'A security-focused QR phishing detection system combining Convolutional Neural Networks and on-device TensorFlow Lite inference with an Android client to identify malicious QR payloads.',
    technologies: ['Python', 'CNN', 'Machine Learning', 'TensorFlow Lite', 'Android'],
    githubUrl: 'https://github.com/meghithsunil/ScanSafe',
    liveUrl: null,
    featured: true,
    previewType: 'scansafe',
    previewImage: scansafePreview,
  },
  {
    id: 'smart-file-manager',
    index: '05',
    name: 'Smart File Manager',
    tagline: 'Python Desktop Utility',
    description:
      'A Python Tkinter desktop application built to automatically categorize and organize cluttered local directories into clean, structured folders.',
    technologies: ['Python', 'Tkinter', 'Desktop GUI'],
    githubUrl: 'https://github.com/meghithsunil/SmartFileManager',
    liveUrl: null,
    featured: false,
    previewType: 'filemanager',
    previewImage: smartFileManagerPreview,
  },
  {
    id: 'streamflix',
    index: '06',
    name: 'StreamFlix',
    tagline: 'Movie Streaming Platform',
    description:
      'A modern movie streaming platform focused on clean media discovery, responsive browsing layouts, and structured content presentation.',
    technologies: ['Web Application', 'UI Architecture', 'Media Platform'],
    githubUrl: 'https://github.com/meghithsunil/StreamFlix',
    liveUrl: null,
    featured: false,
    previewType: 'streamflix',
    previewImage: streamflixPreview,
  },
];
