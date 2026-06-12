const mongoose = require('mongoose');
require('dotenv').config();
const Project = require('./models/Project');

const sampleProjects = [
  {
    title: 'Aetherial Aesthetics',
    description: 'A high-end luxury e-commerce experience for curated homeware and design objects. Built with fluid WebGL transitions, customized animations, and a seamless Stripe-powered checkout flow.',
    techStack: ['Next.js', 'Tailwind CSS', 'Framer Motion', 'Stripe API', 'GraphQL'],
    imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop',
    githubUrl: 'https://github.com/example/aetherial',
    liveUrl: 'https://aetherial-aesthetics.example.com',
    featured: true,
    order: 1
  },
  {
    title: 'Chronos Digital Agency',
    description: 'An immersive digital experience designed for a boutique creative consultancy. Featuring editorial grids, horizontal scroll sections, dynamic custom mouse cursors, and custom canvas-based cursor physics.',
    techStack: ['React', 'Three.js', 'GSAP', 'CSS Modules', 'Express.js'],
    imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop',
    githubUrl: 'https://github.com/example/chronos',
    liveUrl: 'https://chronos-agency.example.com',
    featured: true,
    order: 2
  },
  {
    title: 'Zenith Developer Cloud',
    description: 'A robust cloud infrastructure monitoring console providing real-time CPU analytics, cluster metrics, and live error reporting using server-sent events. Built for speed and maximum developer productivity.',
    techStack: ['Node.js', 'Express', 'MongoDB', 'Socket.io', 'ChartJS'],
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop',
    githubUrl: 'https://github.com/example/zenith',
    liveUrl: 'https://zenith-cloud.example.com',
    featured: false,
    order: 3
  },
  {
    title: 'Solitude Journal',
    description: 'A clean, distraction-free markdown note-taking workspace designed for novelists and screenwriters. Emphasizes typography, organic animations, local autosaving, and exports to PDF/EPUB.',
    techStack: ['Next.js', 'Tailwind CSS', 'Mongoose', 'SlateJS', 'Zustand'],
    imageUrl: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?q=80&w=800&auto=format&fit=crop',
    githubUrl: 'https://github.com/example/solitude',
    liveUrl: 'https://solitude-journal.example.com',
    featured: true,
    order: 4
  }
];

const seedDB = async () => {
  try {
    const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/portfolio';
    console.log('Connecting to database...');
    await mongoose.connect(MONGO_URI);
    console.log('Database connected. Clearing existing projects...');
    await Project.deleteMany({});
    console.log('Inserting seed projects...');
    await Project.insertMany(sampleProjects);
    console.log('Database successfully seeded with 4 premium projects!');
    process.exit(0);
  } catch (err) {
    console.error('Error seeding database:', err);
    process.exit(1);
  }
};

seedDB();
