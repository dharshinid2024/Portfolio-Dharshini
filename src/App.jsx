import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import profileImg from "./assets/profile.jpg";
import expoAward from "./assets/expo_award.jpg";
import leetcodeRank from "./assets/leetcode_rank.jpg";
import institutionRank from "./assets/institution_rank.jpg";
import{
  Mail, 
  ExternalLink, 
  FileText, 
  Award, 
  BookOpen, 
  Briefcase, 
  Code, 
  Database, 
  Terminal, 
  Cpu, 
  Phone, 
  MapPin, 
  User, 
  ChevronRight, 
  Menu, 
  X, 
  GraduationCap, 
  Calendar, 
  Trophy, 
  CheckCircle2, 
  ArrowRight,
  Send
} from 'lucide-react';

// Custom SVGs for Brands and Coding Platforms
const GithubIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={props.className} {...props}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={props.className} {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const LeetCodeIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={props.className} {...props}>
    <path d="M13.483 0a1.374 1.374 0 0 0-.961.414l-9.52 9.52a1.376 1.376 0 0 0-.025 1.917l1.79 1.831a1.378 1.378 0 0 0 1.968-.014l8.32-8.309a.98.98 0 0 1 1.385.014c.39.39.39 1.02.01 1.401l-8.31 8.303a3.33 3.33 0 0 0 0 4.714l1.179 1.179a3.33 3.33 0 0 0 4.714 0l9.516-9.52a1.376 1.376 0 0 0 .023-1.921L22.09.414A1.37 1.37 0 0 0 21.127 0h-7.644zm.012 3.167h5.811l.019 5.825-5.83 5.83a2.38 2.38 0 0 1-3.366 0l-.58-.58a2.38 2.38 0 0 1 0-3.366l3.946-3.946a.333.333 0 0 0-.236-.569h-3.957l-1.63-1.63 5.823-5.823z" />
  </svg>
);

const HackerRankIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={props.className} {...props}>
    <path d="M12 0a12 12 0 0 0-12 12c0 6.627 5.373 12 12 12s12-5.373 12-12a12 12 0 0 0-12-12zm4.184 16.712l-1.042.602v-1.204a3.14 3.14 0 0 0-.584-1.808 3.14 3.14 0 0 0-1.558-1.124v3.136l-1.002.578v-6.837l1.002-.579v-6.837l1.002-.579v3.14a3.14 3.14 0 0 0 1.558-1.124 3.14 3.14 0 0 0 .584-1.808V8.656l1.042.602zm-8.368 0v-7.454l1.042-.602v1.204a3.14 3.14 0 0 0 .584 1.808c.378.502.92.894 1.558 1.124V9.697l1.002-.578v6.837l-1.002.579v-3.14a3.14 3.14 0 0 0-1.558 1.124 3.14 3.14 0 0 0-.584 1.808v1.204z" />
  </svg>
);

const CodeChefIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={props.className} {...props}>
    <path d="M6 18h12a2 2 0 0 0 2-2v-3a6 6 0 0 0-12 0v3a2 2 0 0 0 2 2z" />
    <path d="M9 18v3" />
    <path d="M15 18v3" />
    <path d="M12 6V3" />
    <circle cx="12" cy="3" r="1" fill="currentColor" />
  </svg>
);

const SkillRackIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={props.className} {...props}>
    <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
    <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
    <line x1="6" y1="6" x2="6.01" y2="6" />
    <line x1="6" y1="18" x2="6.01" y2="18" />
    <line x1="10" y1="6" x2="18" y2="6" />
    <line x1="10" y1="18" x2="18" y2="18" />
  </svg>
);

// Fallback Image Component to render clean SVG panels if local images aren't on disk yet
 const ImageWithFallback = ({ src, alt, fallbackType, className }) => {
  const [error, setError] = useState(false);

 useEffect(() => {
  setError(false);
}, [src]);

  if (error) {
    return (
      <div className={`relative flex items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-bgSecondary to-slate-900 border border-white/5 select-none ${className}`}>
        {/* Glow Effects */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(139,92,246,0.08),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_70%,rgba(34,211,238,0.08),transparent_50%)]" />
        
        {fallbackType === 'award' && (
          <div className="flex flex-col items-center text-center p-4">
            <div className="relative mb-3 rounded-full p-4 bg-accentGold/10 border border-accentGold/20 text-accentGold animate-pulse">
              <Trophy className="w-12 h-12" />
            </div>
            <span className="text-sm font-semibold uppercase tracking-wider text-accentGold">Mini Project Expo</span>
            <span className="text-xs text-textSecondary mt-1">First Prize Award Ceremony</span>
          </div>
        )}
        
        {fallbackType === 'leetcode' && (
          <div className="flex flex-col items-center text-center p-4">
            <div className="relative mb-3 rounded-full p-4 bg-accentPurple/10 border border-accentPurple/20 text-accentPurple animate-pulse">
              <Code className="w-12 h-12" />
            </div>
            <span className="text-sm font-semibold uppercase tracking-wider text-accentPurple">LeetCode Excellence</span>
            <span className="text-xs text-textSecondary mt-1">Department Rank 1</span>
          </div>
        )}

        {fallbackType === 'institution' && (
          <div className="flex flex-col items-center text-center p-4">
            <div className="relative mb-3 rounded-full p-4 bg-accentCyan/10 border border-accentCyan/20 text-accentCyan animate-pulse">
              <Award className="w-12 h-12" />
            </div>
            <span className="text-sm font-semibold uppercase tracking-wider text-accentCyan">Institution Top 10</span>
            <span className="text-xs text-textSecondary mt-1">Ranked #10 Overall</span>
          </div>
        )}
      </div>
    );
  }

  return (
    <img 
      src={src} 
      alt={alt} 
      className={className} 
      onError={() => setError(true)} 
    />
  );
};

// Background Particle component for high performance premium floating dust
const BackgroundParticles = () => {
  const particles = [
    { size: 'w-2 h-2', top: '15%', left: '10%', anim: 'animate-float-slow', color: 'bg-accentPurple/20' },
    { size: 'w-3 h-3', top: '40%', left: '80%', anim: 'animate-float-medium', color: 'bg-accentCyan/20' },
    { size: 'w-1.5 h-1.5', top: '75%', left: '25%', anim: 'animate-float-fast', color: 'bg-accentGold/20' },
    { size: 'w-4 h-4', top: '85%', left: '70%', anim: 'animate-float-slow', color: 'bg-accentPurple/10' },
    { size: 'w-2.5 h-2.5', top: '25%', left: '85%', anim: 'animate-float-medium', color: 'bg-accentCyan/10' }
  ];

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {particles.map((p, i) => (
        <div 
          key={i}
          className={`absolute rounded-full blur-[1px] ${p.size} ${p.color} ${p.anim}`}
          style={{ top: p.top, left: p.left }}
        />
      ))}
      <div className="absolute top-[20%] left-[10%] w-[35vw] h-[35vw] bg-accentPurple/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[10%] w-[40vw] h-[40vw] bg-accentCyan/5 rounded-full blur-[150px] pointer-events-none" />
    </div>
  );
};

export default function App() {
  const [navOpen, setNavOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [skillCategory, setSkillCategory] = useState('All');
  const [projectCategory, setProjectCategory] = useState('All');
  
  // Contact Form State
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formStatus, setFormStatus] = useState(null); // 'sending', 'success', 'error'

  const sections = ['home', 'about', 'education', 'achievements', 'internships', 'projects', 'skills', 'profiles', 'contact'];

  // ScrollSpy to track active navbar section
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;
      
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id) => {
    setNavOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    
    setFormStatus('sending');
    setTimeout(() => {
      setFormStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setFormStatus(null), 5000);
    }, 1500);
  };

  // Skill Items
  const skillsData = [
    { name: 'Java', level: 90, category: 'Languages' },
    { name: 'Python', level: 75, category: 'Languages' },
    { name: 'C', level: 80, category: 'Languages' },
    { name: 'Data Structures & Algorithms', level: 85, category: 'Core Concepts' },
    { name: 'Object Oriented Programming', level: 85, category: 'Core Concepts' },
    { name: 'Problem Solving', level: 90, category: 'Core Concepts' },
    { name: 'HTML', level: 95, category: 'Frontend' },
    { name: 'CSS', level: 85, category: 'Frontend' },
    { name: 'JavaScript', level: 85, category: 'Frontend' },
    { name: 'React.js', level: 80, category: 'Frontend' },
    { name: 'Tailwind CSS', level: 90, category: 'Frontend' },
    { name: 'Spring Boot', level: 85, category: 'Backend' },
    { name: 'Node.js', level: 75, category: 'Backend' },
    { name: 'Express.js', level: 75, category: 'Backend' },
    { name: 'REST APIs', level: 85, category: 'Backend' },
    { name: 'SQL', level: 80, category: 'Databases' },
    { name: 'MongoDB', level: 75, category: 'Databases' },
    { name: 'PostgreSQL', level: 80, category: 'Databases' },
    { name: 'Git', level: 85, category: 'Tools' },
    { name: 'GitHub', level: 90, category: 'Tools' },
    { name: 'Postman', level: 80, category: 'Tools' },
    { name: 'VS Code', level: 90, category: 'Tools' },
    { name: 'IntelliJ IDEA', level: 85, category: 'Tools' }
  ];

  // Projects Items
  const projectsData = [
    {
      id: 'voting',
      title: 'Online Voting System',
      tech: ['Spring Boot', 'React.js', 'PostgreSQL', 'REST APIs'],
      status: 'Ongoing',
      badge: 'In Progress',
      desc: 'A secure and transparent online voting platform designed to streamline election processes.',
      features: [
        'Voter Registration', 'Secure Authentication', 'Role-Based Access', 
        'Vote Casting', 'Election Management', 'Real-Time Result Generation', 
        'Database Integration', 'Admin Dashboard'
      ],
      color: 'border-accentPurple/20 hover:border-accentPurple/50'
    },
    {
      id: 'ecommerce',
      title: 'E-Commerce Web Application',
      tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
      status: 'Completed',
      desc: 'Developed a complete e-commerce platform that enables users to browse products, manage shopping carts, place orders, and securely access personalized accounts.',
      features: [
        'User Authentication', 'Product Catalog', 'Product Search', 
        'Cart Management', 'Order Processing', 'Responsive Design', 
        'Backend API Integration', 'Database Management'
      ],
      outcome: 'Enhanced understanding of full-stack development and real-world application workflows.',
      color: 'border-accentCyan/20 hover:border-accentCyan/50'
    },
    {
      id: 'captcha',
      title: 'CAPTCHA Generator',
      tech: ['Python', 'Django', 'HTML', 'CSS', 'JavaScript'],
      status: 'Completed',
      desc: 'Designed and developed a CAPTCHA generation system to prevent automated bot attacks and improve web application security.',
      features: [
        'Dynamic CAPTCHA Generation', 'Distorted Text Rendering', 
        'Human Verification Mechanism', 'Spam Prevention', 
        'Secure Validation Process', 'User-Friendly Interface'
      ],
      outcome: 'Improved application security and reduced automated spam submissions.',
      color: 'border-accentGold/20 hover:border-accentGold/50'
    }
  ];

  const filteredSkills = skillCategory === 'All' 
    ? skillsData 
    : skillsData.filter(s => s.category === skillCategory);

  const filteredProjects = projectCategory === 'All'
    ? projectsData
    : projectCategory === 'Ongoing'
      ? projectsData.filter(p => p.status === 'Ongoing')
      : projectsData.filter(p => p.status === 'Completed');

  return (
    <div className="relative min-h-screen bg-bgPrimary text-textPrimary selection:bg-accentPurple/30 selection:text-accentCyan overflow-x-hidden font-sans">
      <BackgroundParticles />

      {/* HEADER / NAVIGATION */}
      <header className="sticky top-0 z-50 glass-nav transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center space-x-2 cursor-pointer"
            onClick={() => handleNavClick('home')}
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-accentPurple to-accentCyan flex items-center justify-center text-bgPrimary font-bold text-lg shadow-lg shadow-accentPurple/20">
              DD
            </div>
            <span className="font-extrabold text-xl tracking-wider uppercase bg-clip-text text-transparent bg-gradient-to-r from-textPrimary via-textPrimary to-accentPurple">
              Dharshini D
            </span>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {sections.map((section) => (
              <button
                key={section}
                onClick={() => handleNavClick(section)}
                className={`text-sm font-semibold uppercase tracking-wider transition-colors duration-200 ${
                  activeSection === section 
                    ? 'text-accentPurple font-bold glow-text-purple' 
                    : 'text-textSecondary hover:text-textPrimary'
                }`}
              >
                {section}
              </button>
            ))}
          </nav>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden">
            <button 
              onClick={() => setNavOpen(!navOpen)} 
              className="text-textSecondary hover:text-textPrimary focus:outline-none"
            >
              {navOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {navOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden fixed top-16 left-0 right-0 z-40 bg-bgSecondary/95 backdrop-blur-xl border-b border-white/5 py-6 px-6 flex flex-col space-y-4"
          >
            {sections.map((section) => (
              <button
                key={section}
                onClick={() => handleNavClick(section)}
                className={`text-left text-base font-semibold uppercase tracking-wider py-2 border-b border-white/5 transition-colors ${
                  activeSection === section ? 'text-accentPurple' : 'text-textSecondary'
                }`}
              >
                {section}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <main className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-12 space-y-36">
        
        {/* HERO SECTION */}
        <section id="home" className="min-h-[80vh] flex flex-col justify-center pt-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Intro Text */}
            <div className="lg:col-span-7 space-y-6">
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-accentPurple/10 border border-accentPurple/20 text-accentPurple text-xs font-semibold uppercase tracking-wider"
              >
                <span>Available for Internship & Placements</span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="space-y-2"
              >
                <span className="text-textSecondary font-semibold text-lg">Hello, I am</span>
                <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white leading-none">
                  DHARSHINI D
                </h1>
                <h2 className="text-xl md:text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-accentCyan via-accentPurple to-accentGold mt-3">
                  Java Full Stack Developer | Spring Boot Developer | React Developer | Problem Solver
                </h2>
              </motion.div>

              <motion.p 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-textSecondary text-base md:text-lg max-w-xl leading-relaxed"
              >
                Building scalable web applications with Java, Spring Boot, React, and modern web technologies.
              </motion.p>

              {/* Action Buttons */}
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="flex flex-wrap gap-4 pt-4"
              >
                <button 
                  onClick={() => handleNavClick('projects')}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-accentPurple to-accentCyan text-bgPrimary font-extrabold text-sm tracking-wider uppercase hover:opacity-90 shadow-lg shadow-accentPurple/20 hover:scale-105 transition duration-300 pointer-events-auto"
                >
                  View Projects
                </button>
                <button 
                  onClick={() => handleNavClick('contact')}
                  className="px-6 py-3 rounded-xl bg-bgSecondary border border-white/10 hover:border-accentPurple/40 text-textPrimary font-extrabold text-sm tracking-wider uppercase hover:scale-105 transition duration-300 pointer-events-auto"
                >
                  Contact Me
                </button>
                <a 
                  href="/resume.pdf"
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="px-6 py-3 rounded-xl bg-accentGold/10 border border-accentGold/20 hover:border-accentGold/50 text-accentGold font-extrabold text-sm tracking-wider uppercase hover:scale-105 transition duration-300 flex items-center space-x-2 pointer-events-auto"
                >
                  <FileText className="w-4 h-4" />
                  <span>View Resume</span>
                </a>
              </motion.div>

              {/* Social Links */}
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="flex items-center space-x-4 pt-6"
              >
                <a href="https://github.com/dharshinid2024" target="_blank" rel="noopener noreferrer" className="p-3 rounded-xl bg-bgSecondary border border-white/5 text-textSecondary hover:text-white hover:border-white/10 hover:scale-110 transition duration-200">
                  <GithubIcon className="w-5 h-5" />
                </a>
                <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer" className="p-3 rounded-xl bg-bgSecondary border border-white/5 text-textSecondary hover:text-white hover:border-white/10 hover:scale-110 transition duration-200">
                  <LinkedinIcon className="w-5 h-5" />
                </a>
                <a href="https://leetcode.com/u/Dharshinj/" target="_blank" rel="noopener noreferrer" className="p-3 rounded-xl bg-bgSecondary border border-white/5 text-textSecondary hover:text-accentGold hover:border-accentGold/20 hover:scale-110 transition duration-200">
                  <LeetCodeIcon className="w-5 h-5" />
                </a>
                <a href="https://www.skillrack.com/faces/resume.xhtml?id=515224&key=9f80ca34c8c043424dc7bc4ef1bc14ed66f128f6" target="_blank" rel="noopener noreferrer" className="p-3 rounded-xl bg-bgSecondary border border-white/5 text-textSecondary hover:text-accentCyan hover:border-accentCyan/20 hover:scale-110 transition duration-200">
                  <SkillRackIcon className="w-5 h-5" />
                </a>
                <a href="https://www.codechef.com/users/dharshinid" target="_blank" rel="noopener noreferrer" className="p-3 rounded-xl bg-bgSecondary border border-white/5 text-textSecondary hover:text-accentPurple hover:border-accentPurple/20 hover:scale-110 transition duration-200">
                  <CodeChefIcon className="w-5 h-5" />
                </a>
                <a href="https://www.hackerrank.com/profile/dharshinidhanab2" target="_blank" rel="noopener noreferrer" className="p-3 rounded-xl bg-bgSecondary border border-white/5 text-textSecondary hover:text-accentCyan hover:border-accentCyan/20 hover:scale-110 transition duration-200">
                  <HackerRankIcon className="w-5 h-5" />
                </a>
              </motion.div>
            </div>

            {/* Profile Avatar Card */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="lg:col-span-5 flex justify-center"
            >
              <div className="relative group w-72 h-72 md:w-80 md:h-80 rounded-3xl overflow-hidden glass-card p-2 border-white/5 shadow-glass duration-500 hover:border-accentPurple/30">
                <div className="absolute inset-0 bg-gradient-to-tr from-accentPurple/10 via-transparent to-accentCyan/10 rounded-3xl group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Visual Avatar Graphic */}
                <div className="w-full h-full rounded-2xl overflow-hidden border border-white/5">
  <img
    src={profileImg}
    alt="Dharshini D"
    className="w-full h-full object-cover"
  />
</div>
</div>
            </motion.div>

          </div>
        </section>

        {/* ABOUT ME SECTION */}
        <section id="about" className="scroll-mt-24">
          <div className="space-y-12">
            <div className="text-center max-w-xl mx-auto space-y-2">
              <h2 className="text-xs uppercase tracking-widest text-accentPurple font-bold">Biography</h2>
              <h3 className="text-3xl md:text-4xl font-extrabold text-white">About Me</h3>
              <div className="w-12 h-1 bg-accentPurple mx-auto rounded-full mt-2" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
              <div className="space-y-6 flex flex-col justify-between">
                <div className="p-6 rounded-2xl glass-card border-white/5 space-y-4">
                  <p className="text-textSecondary leading-relaxed text-sm md:text-base">
                    I am <strong className="text-white">Dharshini D</strong>, an Electronics and Communication Engineering student at Sri Eshwar College of Engineering with a strong passion for software development and problem solving.
                  </p>
                  <p className="text-textSecondary leading-relaxed text-sm md:text-base">
                    My primary interests lie in Java Full Stack Development, Data Structures & Algorithms, Backend Development, and Modern Web Technologies.
                  </p>
                </div>
                
                <div className="p-6 rounded-2xl glass-card border-white/5 space-y-4">
                  <p className="text-textSecondary leading-relaxed text-sm md:text-base">
                    I enjoy building real-world applications that solve practical problems while continuously improving my programming, system design, and development skills.
                  </p>
                  <p className="text-textSecondary leading-relaxed text-sm md:text-base">
                    I have hands-on experience with MERN Stack and Java Full Stack Development through internships, projects, coding platforms, and academic initiatives.
                  </p>
                </div>
              </div>

              <div className="p-8 rounded-2xl glass-card border-accentPurple/10 flex flex-col justify-center space-y-6 bg-gradient-to-br from-bgSecondary via-bgSecondary to-accentPurple/5 relative">
                <div className="absolute top-4 right-4 text-accentPurple opacity-20"><Cpu className="w-16 h-16" /></div>
                
                <h4 className="text-xl font-bold text-white">Continuous Improvement</h4>
                <p className="text-textSecondary leading-relaxed text-sm md:text-base">
                  I actively practice Data Structures and Algorithms and continuously improve my problem-solving skills through coding platforms such as LeetCode, SkillRack, CodeChef, and HackerRank.
                </p>

                <div className="grid grid-cols-2 gap-4 pt-4">
                  <div className="p-4 rounded-xl bg-bgPrimary/60 border border-white/5">
                    <span className="block text-2xl font-bold text-accentGold">850+</span>
                    <span className="text-xs text-textSecondary">SkillRack Solved</span>
                  </div>
                  <div className="p-4 rounded-xl bg-bgPrimary/60 border border-white/5">
                    <span className="block text-2xl font-bold text-accentPurple">140+</span>
                    <span className="text-xs text-textSecondary">LeetCode Solved</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* EDUCATION SECTION */}
        <section id="education" className="scroll-mt-24">
          <div className="space-y-12">
            <div className="text-center max-w-xl mx-auto space-y-2">
              <h2 className="text-xs uppercase tracking-widest text-accentCyan font-bold">Academic Journey</h2>
              <h3 className="text-3xl md:text-4xl font-extrabold text-white">Education</h3>
              <div className="w-12 h-1 bg-accentCyan mx-auto rounded-full mt-2" />
            </div>

            <div className="max-w-4xl mx-auto space-y-8 relative">
              <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-white/5" />

              {/* College Card */}
              <div className="relative flex flex-col md:flex-row items-stretch md:justify-between group">
                <div className="absolute left-4 md:left-1/2 w-8 h-8 rounded-full bg-bgPrimary border-2 border-accentCyan -translate-x-1/2 flex items-center justify-center text-accentCyan z-10">
                  <GraduationCap className="w-4 h-4" />
                </div>
                
                <div className="w-full md:w-[45%] pl-12 md:pl-0 md:text-right" />
                
                <div className="w-full md:w-[45%] pl-12 md:pl-8">
                  <div className="p-6 rounded-2xl glass-card border-white/5 hover:border-accentCyan/30 transition-all duration-300">
                    <div className="flex items-center space-x-2 text-accentCyan mb-2">
                      <Calendar className="w-4 h-4" />
                      <span className="text-xs font-semibold uppercase tracking-wider">2024 – 2028</span>
                    </div>
                    <h4 className="text-lg font-bold text-white group-hover:text-accentCyan transition-colors">
                      Sri Eshwar College of Engineering
                    </h4>
                    <p className="text-sm text-textSecondary font-medium mt-1">
                      B.E. Electronics and Communication Engineering
                    </p>
                    <div className="inline-block px-3 py-1 bg-accentCyan/10 text-accentCyan border border-accentCyan/20 text-xs font-semibold rounded-lg mt-4">
                      Current CGPA: 7.71
                    </div>
                  </div>
                </div>
              </div>

              {/* HSE Card */}
              <div className="relative flex flex-col md:flex-row items-stretch md:justify-between group">
                <div className="absolute left-4 md:left-1/2 w-8 h-8 rounded-full bg-bgPrimary border-2 border-accentPurple -translate-x-1/2 flex items-center justify-center text-accentPurple z-10">
                  <BookOpen className="w-4 h-4" />
                </div>
                
                <div className="w-full md:w-[45%] pl-12 md:pl-0 md:text-right">
                  <div className="p-6 rounded-2xl glass-card border-white/5 hover:border-accentPurple/30 transition-all duration-300">
                    <div className="flex items-center justify-start md:justify-end space-x-2 text-accentPurple mb-2">
                      <Calendar className="w-4 h-4" />
                      <span className="text-xs font-semibold uppercase tracking-wider">2023 – 2024</span>
                    </div>
                    <h4 className="text-lg font-bold text-white group-hover:text-accentPurple transition-colors">
                      Higher Secondary Education
                    </h4>
                    <p className="text-sm text-textSecondary font-medium mt-1">
                      London Krishnamoorthi Matric Higher Secondary School
                    </p>
                    <div className="inline-block px-3 py-1 bg-accentPurple/10 text-accentPurple border border-accentPurple/20 text-xs font-semibold rounded-lg mt-4">
                      Percentage: 88%
                    </div>
                  </div>
                </div>

                <div className="w-full md:w-[45%] pl-12 md:pl-8" />
              </div>

              {/* SSLC Card */}
              <div className="relative flex flex-col md:flex-row items-stretch md:justify-between group">
                <div className="absolute left-4 md:left-1/2 w-8 h-8 rounded-full bg-bgPrimary border-2 border-accentGold -translate-x-1/2 flex items-center justify-center text-accentGold z-10">
                  <BookOpen className="w-4 h-4" />
                </div>
                
                <div className="w-full md:w-[45%] pl-12 md:pl-0" />
                
                <div className="w-full md:w-[45%] pl-12 md:pl-8">
                  <div className="p-6 rounded-2xl glass-card border-white/5 hover:border-accentGold/30 transition-all duration-300">
                    <div className="flex items-center space-x-2 text-accentGold mb-2">
                      <Calendar className="w-4 h-4" />
                      <span className="text-xs font-semibold uppercase tracking-wider">2021 – 2022</span>
                    </div>
                    <h4 className="text-lg font-bold text-white group-hover:text-accentGold transition-colors">
                      SSLC
                    </h4>
                    <p className="text-sm text-textSecondary font-medium mt-1">
                      London Krishnamoorthi Matric Higher Secondary School
                    </p>
                    <div className="inline-block px-3 py-1 bg-accentGold/10 text-accentGold border border-accentGold/20 text-xs font-semibold rounded-lg mt-4">
                      Percentage: 95.4%
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* ACHIEVEMENTS SECTION */}
        <section id="achievements" className="scroll-mt-24">
          <div className="space-y-12">
            <div className="text-center max-w-xl mx-auto space-y-2">
              <h2 className="text-xs uppercase tracking-widest text-accentGold font-bold">Awards & Honors</h2>
              <h3 className="text-3xl md:text-4xl font-extrabold text-white">Achievements</h3>
              <div className="w-12 h-1 bg-accentGold mx-auto rounded-full mt-2" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              
              {/* Expo Award */}
              <div className="p-6 rounded-2xl glass-card border-white/5 hover:border-accentGold/30 transition-all duration-300 flex flex-col justify-between space-y-4">
                <img 
  src={expoAward}
  alt="Mini Project Expo Award"
  className="w-full h-48 object-cover rounded-xl"
/>
                <div className="space-y-2">
                  <h4 className="text-lg font-bold text-white flex items-center space-x-2">
                    <span className="text-xl">🏆</span>
                    <span>First Prize – Mini Project Expo 2026</span>
                  </h4>
                  <p className="text-sm text-textSecondary leading-relaxed">
                    Won First Prize in Mini Project Expo 2026 for developing an innovative project solution as part of a team. Demonstrated technical implementation, problem-solving ability, and project presentation skills.
                  </p>
                </div>
              </div>

              {/* Department Rank 1 */}
              <div className="p-6 rounded-2xl glass-card border-white/5 hover:border-accentPurple/30 transition-all duration-300 flex flex-col justify-between space-y-4">
                <img 
  src={leetcodeRank}
  alt="LeetCode Coding Excellence"
  className="w-full h-48 object-cover rounded-xl"
/>
                <div className="space-y-2">
                  <h4 className="text-lg font-bold text-white flex items-center space-x-2">
                    <span className="text-xl">🥇</span>
                    <span>Department Rank 1 – LeetCode Coding Excellence</span>
                  </h4>
                  <p className="text-sm text-textSecondary leading-relaxed">
                    Secured First Place in the Electronics and Communication Engineering Department on the Global Coding Platform LeetCode through consistent problem-solving and coding practice.
                  </p>
                </div>
              </div>

              {/* Institution Rank 10 */}
              <div className="p-6 rounded-2xl glass-card border-white/5 hover:border-accentCyan/30 transition-all duration-300 flex flex-col justify-between space-y-4">
                <img 
  src={institutionRank}
  alt="Institution Rank 10"
  className="w-full h-48 object-cover rounded-xl"
/>
                <div className="space-y-2">
                  <h4 className="text-lg font-bold text-white flex items-center space-x-2">
                    <span className="text-xl">🏅</span>
                    <span>Institution Rank 10</span>
                  </h4>
                  <p className="text-sm text-textSecondary leading-relaxed">
                    Secured Top 10 Position across the entire institution through coding performance and problem-solving achievements.
                  </p>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* INTERNSHIPS SECTION */}
        <section id="internships" className="scroll-mt-24">
          <div className="space-y-12">
            <div className="text-center max-w-xl mx-auto space-y-2">
              <h2 className="text-xs uppercase tracking-widest text-accentPurple font-bold">Professional Experience</h2>
              <h3 className="text-3xl md:text-4xl font-extrabold text-white">Internships</h3>
              <div className="w-12 h-1 bg-accentPurple mx-auto rounded-full mt-2" />
            </div>

            <div className="max-w-4xl mx-auto space-y-12">
              
              {/* Internship 2 */}
              <div className="relative p-8 rounded-2xl glass-card border-accentPurple/20 bg-gradient-to-br from-bgSecondary via-bgSecondary to-accentPurple/5 group">
                <div className="absolute top-4 right-4 px-3 py-1 bg-accentPurple/20 text-accentPurple border border-accentPurple/30 text-xs font-bold rounded-lg animate-pulse">
                  Ongoing
                </div>
                
                <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-white/5 pb-4 mb-6">
                  <div className="space-y-1">
                    <h4 className="text-2xl font-bold text-white group-hover:text-accentPurple transition-colors duration-300">
                      Java Full Stack Developer Intern
                    </h4>
                    <span className="text-base text-textSecondary font-semibold">2026</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                  <div className="md:col-span-8 space-y-4">
                    <p className="text-textSecondary leading-relaxed text-sm md:text-base">
                      Currently undergoing a Java Full Stack Internship focused on developing scalable enterprise web applications using Spring Boot and React.
                    </p>
                    <div className="space-y-2">
                      <span className="block text-sm font-semibold text-white uppercase tracking-wider">Key Area of Work:</span>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-textSecondary">
                        <li className="flex items-center space-x-2">
                          <CheckCircle2 className="w-4 h-4 text-accentPurple" />
                          <span>Spring Boot Backend Dev</span>
                        </li>
                        <li className="flex items-center space-x-2">
                          <CheckCircle2 className="w-4 h-4 text-accentPurple" />
                          <span>REST API Design</span>
                        </li>
                        <li className="flex items-center space-x-2">
                          <CheckCircle2 className="w-4 h-4 text-accentPurple" />
                          <span>Database Management</span>
                        </li>
                        <li className="flex items-center space-x-2">
                          <CheckCircle2 className="w-4 h-4 text-accentPurple" />
                          <span>React Frontend Development</span>
                        </li>
                        <li className="flex items-center space-x-2">
                          <CheckCircle2 className="w-4 h-4 text-accentPurple" />
                          <span>Auth & Auth Integration</span>
                        </li>
                        <li className="flex items-center space-x-2">
                          <CheckCircle2 className="w-4 h-4 text-accentPurple" />
                          <span>Full Stack Integration</span>
                        </li>
                      </ul>
                    </div>
                  </div>

                  <div className="md:col-span-4 space-y-4">
                    <span className="block text-xs font-bold text-white uppercase tracking-wider">Skills Acquired:</span>
                    <div className="flex flex-wrap gap-2">
                      {['Java', 'Spring Boot', 'React.js', 'SQL', 'PostgreSQL', 'REST APIs', 'MVC Architecture', 'Git'].map(s => (
                        <span key={s} className="px-3 py-1 bg-bgPrimary border border-white/5 text-textSecondary text-xs rounded-lg hover:border-accentPurple hover:text-white duration-200">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Internship 1 */}
              <div className="relative p-8 rounded-2xl glass-card border-white/5 hover:border-accentCyan/20 bg-gradient-to-br from-bgSecondary via-bgSecondary to-transparent group transition-all duration-300">
                <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-white/5 pb-4 mb-6">
                  <div className="space-y-1">
                    <h4 className="text-2xl font-bold text-white group-hover:text-accentCyan transition-colors duration-300">
                      MERN Stack Developer Intern
                    </h4>
                    <span className="text-base text-textSecondary font-semibold">2025</span>
                  </div>
                  
                  <a 
                    href="https://drive.google.com/file/d/1940Q0BKw8GGa8MD_8nYq_sN7E9ARNPsx/view?usp=drivesdk" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 px-4 py-2 mt-4 md:mt-0 rounded-xl bg-accentCyan/10 border border-accentCyan/20 hover:border-accentCyan text-accentCyan text-sm font-semibold tracking-wide uppercase transition duration-300"
                  >
                    <span>View Certificate</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                  <div className="md:col-span-8 space-y-4">
                    <p className="text-textSecondary leading-relaxed text-sm md:text-base">
                      Completed a MERN Stack Internship where I developed full-stack web applications using MongoDB, Express.js, React.js, and Node.js.
                    </p>
                    <div className="space-y-2">
                      <span className="block text-sm font-semibold text-white uppercase tracking-wider">Key Area of Work:</span>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-textSecondary">
                        <li className="flex items-center space-x-2">
                          <CheckCircle2 className="w-4 h-4 text-accentCyan" />
                          <span>REST API Development</span>
                        </li>
                        <li className="flex items-center space-x-2">
                          <CheckCircle2 className="w-4 h-4 text-accentCyan" />
                          <span>Database Integration</span>
                        </li>
                        <li className="flex items-center space-x-2">
                          <CheckCircle2 className="w-4 h-4 text-accentCyan" />
                          <span>User Authentication</span>
                        </li>
                        <li className="flex items-center space-x-2">
                          <CheckCircle2 className="w-4 h-4 text-accentCyan" />
                          <span>Responsive Frontend Design</span>
                        </li>
                        <li className="flex items-center space-x-2">
                          <CheckCircle2 className="w-4 h-4 text-accentCyan" />
                          <span>Backend Development</span>
                        </li>
                        <li className="flex items-center space-x-2">
                          <CheckCircle2 className="w-4 h-4 text-accentCyan" />
                          <span>Application Deployment</span>
                        </li>
                      </ul>
                    </div>
                  </div>

                  <div className="md:col-span-4 space-y-4">
                    <span className="block text-xs font-bold text-white uppercase tracking-wider">Skills Acquired:</span>
                    <div className="flex flex-wrap gap-2">
                      {['MongoDB', 'Express.js', 'React.js', 'Node.js', 'REST APIs', 'Git', 'GitHub', 'Postman'].map(s => (
                        <span key={s} className="px-3 py-1 bg-bgPrimary border border-white/5 text-textSecondary text-xs rounded-lg hover:border-accentCyan hover:text-white duration-200">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section id="projects" className="scroll-mt-24">
          <div className="space-y-12">
            <div className="text-center max-w-xl mx-auto space-y-2">
              <h2 className="text-xs uppercase tracking-widest text-accentCyan font-bold">Innovations</h2>
              <h3 className="text-3xl md:text-4xl font-extrabold text-white">Projects</h3>
              <div className="w-12 h-1 bg-accentCyan mx-auto rounded-full mt-2" />
            </div>

            <div className="flex justify-center space-x-4">
              {['All', 'Ongoing', 'Completed'].map(cat => (
                <button
                  key={cat}
                  onClick={() => setProjectCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider border transition-all duration-300 ${
                    projectCategory === cat 
                      ? 'bg-accentCyan text-bgPrimary border-accentCyan shadow-lg shadow-accentCyan/10' 
                      : 'bg-bgSecondary border-white/5 text-textSecondary hover:border-accentCyan/30 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {filteredProjects.map((p) => (
                <div 
                  key={p.id}
                  className={`p-6 rounded-2xl glass-card border ${p.color} transition-all duration-300 flex flex-col justify-between space-y-6 group`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex flex-wrap gap-1.5">
                        {p.tech.slice(0, 3).map(t => (
                          <span key={t} className="px-2 py-0.5 bg-white/5 text-textSecondary text-[10px] rounded font-semibold uppercase">
                            {t}
                          </span>
                        ))}
                      </div>
                      
                      {p.status === 'Ongoing' ? (
                        <span className="px-2 py-0.5 bg-accentPurple/20 text-accentPurple border border-accentPurple/30 text-[10px] font-bold rounded">
                          {p.badge}
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 bg-accentCyan/20 text-accentCyan border border-accentCyan/30 text-[10px] font-bold rounded">
                          Completed
                        </span>
                      )}
                    </div>

                    <h4 className="text-xl font-bold text-white group-hover:text-accentCyan transition-colors">
                      {p.title}
                    </h4>

                    <p className="text-sm text-textSecondary leading-relaxed">
                      {p.desc}
                    </p>

                    <div className="space-y-2 pt-2">
                      <span className="block text-xs font-bold text-white uppercase tracking-wider">Features:</span>
                      <ul className="space-y-1.5">
                        {p.features.slice(0, 4).map((f, i) => (
                          <li key={i} className="flex items-center space-x-2 text-xs text-textSecondary">
                            <span className="w-1.5 h-1.5 rounded-full bg-accentCyan" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {p.outcome && (
                    <div className="p-3 bg-bgPrimary/60 border border-white/5 rounded-xl text-xs text-textSecondary italic">
                      {p.outcome}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SKILLS SECTION */}
        <section id="skills" className="scroll-mt-24">
          <div className="space-y-12">
            <div className="text-center max-w-xl mx-auto space-y-2">
              <h2 className="text-xs uppercase tracking-widest text-accentPurple font-bold">Tech Stack</h2>
              <h3 className="text-3xl md:text-4xl font-extrabold text-white">Skills</h3>
              <div className="w-12 h-1 bg-accentPurple mx-auto rounded-full mt-2" />
            </div>

            <div className="flex flex-wrap justify-center gap-2 max-w-3xl mx-auto">
              {['All', 'Languages', 'Core Concepts', 'Frontend', 'Backend', 'Databases', 'Tools'].map(cat => (
                <button
                  key={cat}
                  onClick={() => setSkillCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider border transition-all duration-300 ${
                    skillCategory === cat 
                      ? 'bg-accentPurple text-textPrimary border-accentPurple shadow-lg shadow-accentPurple/10' 
                      : 'bg-bgSecondary border-white/5 text-textSecondary hover:border-accentPurple/30 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {filteredSkills.map((s) => (
                <div 
                  key={s.name}
                  className="p-5 rounded-2xl glass-card border-white/5 hover:border-accentPurple/20 transition-all duration-300 space-y-3 group"
                >
                  <div className="flex justify-between items-center text-sm font-semibold">
                    <span className="text-textSecondary group-hover:text-white duration-200">{s.name}</span>
                    <span className="text-accentPurple text-xs">{s.level}%</span>
                  </div>
                  
                  <div className="w-full h-2 bg-bgPrimary border border-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${s.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease: 'easeOut' }}
                      className="h-full bg-gradient-to-r from-accentPurple to-accentCyan rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CODING PROFILES SECTION */}
        <section id="profiles" className="scroll-mt-24">
          <div className="space-y-12">
            <div className="text-center max-w-xl mx-auto space-y-2">
              <h2 className="text-xs uppercase tracking-widest text-accentGold font-bold">Algorithms & Solving</h2>
              <h3 className="text-3xl md:text-4xl font-extrabold text-white">Coding Profiles</h3>
              <div className="w-12 h-1 bg-accentGold mx-auto rounded-full mt-2" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              
              {/* LeetCode */}
              <div className="p-6 rounded-2xl glass-card border-white/5 hover:border-accentGold/30 transition-all duration-300 flex flex-col justify-between h-72 group">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="p-3 rounded-xl bg-accentGold/10 border border-accentGold/20 text-accentGold group-hover:scale-110 duration-300">
                      <LeetCodeIcon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-bold text-accentGold uppercase tracking-wider px-2 py-0.5 rounded bg-accentGold/10">Active</span>
                  </div>
                  <h4 className="text-lg font-bold text-white">LeetCode</h4>
                  
                  <div className="space-y-1.5 text-sm text-textSecondary">
                    <div className="flex justify-between"><span className="text-xs">Problems Solved:</span><span className="font-semibold text-white">140+</span></div>
                    <div className="flex justify-between"><span className="text-xs">Contests:</span><span className="font-semibold text-white">13</span></div>
                    <div className="flex justify-between"><span className="text-xs">Rating:</span><span className="font-semibold text-accentGold">1415</span></div>
                  </div>
                </div>

                <a 
                  href="https://leetcode.com/u/Dharshinj/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-full text-center py-2.5 rounded-xl bg-bgSecondary border border-white/5 hover:border-accentGold/30 text-xs font-bold text-textPrimary uppercase tracking-wider duration-300 mt-4 flex items-center justify-center space-x-2"
                >
                  <span>Visit Profile</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* SkillRack */}
              <div className="p-6 rounded-2xl glass-card border-white/5 hover:border-accentCyan/30 transition-all duration-300 flex flex-col justify-between h-72 group">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="p-3 rounded-xl bg-accentCyan/10 border border-accentCyan/20 text-accentCyan group-hover:scale-110 duration-300">
                      <SkillRackIcon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-bold text-accentCyan uppercase tracking-wider px-2 py-0.5 rounded bg-accentCyan/10">Primary</span>
                  </div>
                  <h4 className="text-lg font-bold text-white">SkillRack</h4>
                  
                  <div className="space-y-1.5 text-sm text-textSecondary">
                    <div className="flex justify-between"><span className="text-xs">Problems Solved:</span><span className="font-semibold text-white">850+</span></div>
                    <div className="flex justify-between"><span className="text-xs">Bronze Medals:</span><span className="font-semibold text-accentCyan">180+</span></div>
                    <div className="flex justify-between"><span className="text-xs">Certificates:</span><span className="font-semibold text-white">3</span></div>
                  </div>
                </div>

                <a 
                  href="https://www.skillrack.com/faces/resume.xhtml?id=515224&key=9f80ca34c8c043424dc7bc4ef1bc14ed66f128f6" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-full text-center py-2.5 rounded-xl bg-bgSecondary border border-white/5 hover:border-accentCyan/30 text-xs font-bold text-textPrimary uppercase tracking-wider duration-300 mt-4 flex items-center justify-center space-x-2"
                >
                  <span>Visit Profile</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* CodeChef */}
              <div className="p-6 rounded-2xl glass-card border-white/5 hover:border-accentPurple/30 transition-all duration-300 flex flex-col justify-between h-72 group">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="p-3 rounded-xl bg-accentPurple/10 border border-accentPurple/20 text-accentPurple group-hover:scale-110 duration-300">
                      <CodeChefIcon className="w-6 h-6" />
                    </div>
                  </div>
                  <h4 className="text-lg font-bold text-white">CodeChef</h4>
                  <p className="text-xs text-textSecondary leading-relaxed">
                    Participating in periodic challenges to optimize code run-times and complex algorithm logic.
                  </p>
                </div>

                <a 
                  href="https://www.codechef.com/users/dharshinid" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-full text-center py-2.5 rounded-xl bg-bgSecondary border border-white/5 hover:border-accentPurple/30 text-xs font-bold text-textPrimary uppercase tracking-wider duration-300 mt-4 flex items-center justify-center space-x-2"
                >
                  <span>Visit Profile</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* HackerRank */}
              <div className="p-6 rounded-2xl glass-card border-white/5 hover:border-accentCyan/30 transition-all duration-300 flex flex-col justify-between h-72 group">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="p-3 rounded-xl bg-accentCyan/10 border border-accentCyan/20 text-accentCyan group-hover:scale-110 duration-300">
                      <HackerRankIcon className="w-6 h-6" />
                    </div>
                  </div>
                  <h4 className="text-lg font-bold text-white">HackerRank</h4>
                  <p className="text-xs text-textSecondary leading-relaxed">
                    Practicing module assessments in Databases, SQL, Core Java, and Problem Solving.
                  </p>
                </div>

                <a 
                  href="https://www.hackerrank.com/profile/dharshinidhanab2" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-full text-center py-2.5 rounded-xl bg-bgSecondary border border-white/5 hover:border-accentCyan/30 text-xs font-bold text-textPrimary uppercase tracking-wider duration-300 mt-4 flex items-center justify-center space-x-2"
                >
                  <span>Visit Profile</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

            </div>
          </div>
        </section>

        {/* CERTIFICATIONS SECTION */}
        <section id="certifications" className="scroll-mt-24">
          <div className="space-y-12">
            <div className="text-center max-w-xl mx-auto space-y-2">
              <h2 className="text-xs uppercase tracking-widest text-accentPurple font-bold">Verifications</h2>
              <h3 className="text-3xl md:text-4xl font-extrabold text-white">Certifications</h3>
              <div className="w-12 h-1 bg-accentPurple mx-auto rounded-full mt-2" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {[
                { title: 'The Complete Introduction to C', provider: 'SoloLearn', badge: 'C Programing' },
                { title: 'Mastering Data Structures and Algorithms Using C and C++', provider: 'Udemy', badge: 'DSA' },
                { title: 'C Training', provider: 'IIT Bombay', badge: 'C Programing' },
                { title: 'C++ Training', provider: 'IIT Bombay', badge: 'CPP Programing' },
                { title: 'SQL (Basics)', provider: 'HackerRank', badge: 'Databases' },
                { title: 'LeetCode Certificate of Appreciation', provider: 'LeetCode', badge: 'Appreciation' },
                { title: 'MERN Stack Internship Completion Certificate', provider: 'Developer Intern', badge: 'Web Stack' }
              ].map((cert, i) => (
                <div 
                  key={i}
                  className="p-6 rounded-2xl glass-card border-white/5 hover:border-accentPurple/20 transition-all duration-300 flex flex-col justify-between space-y-4 group"
                >
                  <div className="space-y-3">
                    <span className="inline-block px-2.5 py-0.5 bg-bgPrimary border border-white/5 text-textSecondary text-[10px] font-semibold uppercase tracking-wider rounded">
                      {cert.badge}
                    </span>
                    <h4 className="text-base font-bold text-white group-hover:text-accentPurple transition-colors duration-300">
                      {cert.title}
                    </h4>
                  </div>
                  <div className="flex items-center justify-between text-xs text-textSecondary border-t border-white/5 pt-3">
                    <span className="font-semibold">{cert.provider}</span>
                    <Award className="w-4 h-4 text-accentPurple group-hover:rotate-12 transition-transform duration-300" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="scroll-mt-24">
          <div className="space-y-12">
            <div className="text-center max-w-xl mx-auto space-y-2">
              <h2 className="text-xs uppercase tracking-widest text-accentCyan font-bold">Get In Touch</h2>
              <h3 className="text-3xl md:text-4xl font-extrabold text-white">Let's Connect</h3>
              <div className="w-12 h-1 bg-accentCyan mx-auto rounded-full mt-2" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-6xl mx-auto">
              
              <div className="lg:col-span-5 space-y-6">
                
                {/* Email Box */}
                <div className="p-6 rounded-2xl glass-card border-white/5 space-y-4">
                  <div className="flex items-center space-x-4">
                    <div className="p-3.5 rounded-xl bg-accentCyan/10 border border-accentCyan/20 text-accentCyan">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="block text-xs uppercase tracking-widest text-textSecondary font-semibold">Email</span>
                      <a href="mailto:dharshini.d2024ece@sece.ac.in" className="text-sm font-bold text-white hover:text-accentCyan hover:underline break-all">
                        dharshini.d2024ece@sece.ac.in
                      </a>
                    </div>
                  </div>
                </div>

                {/* Call Box */}
                <div className="p-6 rounded-2xl glass-card border-white/5 space-y-4">
                  <div className="flex items-center space-x-4">
                    <div className="p-3.5 rounded-xl bg-accentPurple/10 border border-accentPurple/20 text-accentPurple">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="block text-xs uppercase tracking-widest text-textSecondary font-semibold">Call Me</span>
                      <a href="tel:8248634047" className="text-sm font-bold text-white hover:text-accentPurple hover:underline">
                        8248634047
                      </a>
                    </div>
                  </div>
                </div>

                <div className="p-6 rounded-2xl bg-gradient-to-br from-bgSecondary to-slate-900 border border-white/5 space-y-4">
                  <h4 className="text-base font-bold text-white">Let's build something scalable!</h4>
                  <p className="text-xs text-textSecondary leading-relaxed">
                    I am actively seeking software development internships, full-time associate roles, and project collaborations. Feel free to contact me directly via phone or email, or drop a message in the form!
                  </p>
                  
                  <div className="pt-2">
                    <a 
                      href="mailto:dharshini.d2024ece@sece.ac.in"
                      className="w-full inline-flex items-center justify-center space-x-2 py-3 rounded-xl bg-accentCyan text-bgPrimary font-extrabold text-xs tracking-wider uppercase hover:opacity-90 duration-300"
                    >
                      <span>Direct Email</span>
                      <Mail className="w-4 h-4" />
                    </a>
                  </div>
                </div>

              </div>

              <div className="lg:col-span-7">
                <form onSubmit={handleContactSubmit} className="p-8 rounded-2xl glass-card border-white/5 space-y-6">
                  
                  <div className="space-y-2">
                    <label htmlFor="form-name" className="text-xs font-bold text-textSecondary uppercase tracking-wider">Your Name</label>
                    <input 
                      id="form-name"
                      type="text" 
                      required
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-bgPrimary border border-white/5 focus:border-accentCyan/60 text-white placeholder-slate-600 text-sm focus:outline-none transition"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="form-email" className="text-xs font-bold text-textSecondary uppercase tracking-wider">Your Email</label>
                    <input 
                      id="form-email"
                      type="email" 
                      required
                      placeholder="johndoe@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-bgPrimary border border-white/5 focus:border-accentCyan/60 text-white placeholder-slate-600 text-sm focus:outline-none transition"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="form-message" className="text-xs font-bold text-textSecondary uppercase tracking-wider">Message</label>
                    <textarea 
                      id="form-message"
                      rows="4"
                      required
                      placeholder="Tell me about your project or vacancy..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-bgPrimary border border-white/5 focus:border-accentCyan/60 text-white placeholder-slate-600 text-sm focus:outline-none transition resize-none"
                    />
                  </div>

                  {formStatus === 'success' && (
                    <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-400 text-xs font-semibold flex items-center space-x-2 animate-pulse">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Thank you! Your message was sent successfully.</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={formStatus === 'sending'}
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-accentPurple to-accentCyan text-bgPrimary font-extrabold text-sm tracking-wider uppercase hover:opacity-90 shadow-lg shadow-accentPurple/20 disabled:opacity-50 transition duration-300 flex items-center justify-center space-x-2"
                  >
                    <span>{formStatus === 'sending' ? 'Sending Message...' : 'Send Message'}</span>
                    <Send className="w-4 h-4" />
                  </button>

                </form>
              </div>

            </div>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="relative z-10 border-t border-white/5 bg-bgSecondary/60 py-12 mt-24">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <p className="text-sm font-semibold text-textSecondary">
              &copy; {new Date().getFullYear()} Dharshini D. All Rights Reserved.
            </p>
            <p className="text-xs text-slate-500">
              Designed and Developed by Dharshini D
            </p>
          </div>

          <div className="flex items-center space-x-4">
            <a href="https://github.com/dharshinid2024" target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-bgPrimary border border-white/5 text-textSecondary hover:text-white hover:border-white/10 transition">
              <GithubIcon className="w-4 h-4" />
            </a>
            <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-bgPrimary border border-white/5 text-textSecondary hover:text-white hover:border-white/10 transition">
              <LinkedinIcon className="w-4 h-4" />
            </a>
            <a href="https://leetcode.com/u/Dharshinj/" target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-bgPrimary border border-white/5 text-textSecondary hover:text-accentGold hover:border-accentGold/20 transition">
              <LeetCodeIcon className="w-4 h-4" />
            </a>
            <a href="mailto:dharshini.d2024ece@sece.ac.in" className="p-2 rounded-lg bg-bgPrimary border border-white/5 text-textSecondary hover:text-accentCyan hover:border-accentCyan/20 transition">
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>
      </footer>

    </div>
  );
}
