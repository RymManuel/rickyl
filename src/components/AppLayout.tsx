import React, { useState, useEffect, useRef } from 'react';

const AppLayout: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [theme, setTheme] = useState<'light' | 'dark' | 'sepia'>('light');
  const [isScrolled, setIsScrolled] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [typedText, setTypedText] = useState('');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxImage, setLightboxImage] = useState('');
  const [lightboxTitle, setLightboxTitle] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [sparkles, setSparkles] = useState<Array<{ id: number; x: number; y: number; opacity: number }>>([]);
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const heroCardRef = useRef<HTMLDivElement>(null);
  const resumeRef = useRef<HTMLDivElement>(null);
  const sparkleIdRef = useRef(0);

  const fullText = "BSIT Student | Filamer Christian University";

  // Theme colors
  const themes = {
    light: {
      bg: 'bg-gradient-to-br from-pink-50 via-purple-50 to-rose-50',
      card: 'bg-white/80',
      text: 'text-gray-800',
      textMuted: 'text-gray-600',
      accent: 'from-pink-400 to-purple-500',
      border: 'border-pink-200',
      nav: 'bg-white/90',
      button: 'bg-gradient-to-r from-pink-400 to-purple-500 text-white',
      input: 'bg-white border-pink-200',
    },
    dark: {
      bg: 'bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900',
      card: 'bg-gray-800/80',
      text: 'text-gray-100',
      textMuted: 'text-gray-400',
      accent: 'from-purple-400 to-pink-500',
      border: 'border-purple-700',
      nav: 'bg-gray-900/90',
      button: 'bg-gradient-to-r from-purple-500 to-pink-500 text-white',
      input: 'bg-gray-700 border-purple-600 text-white',
    },
    sepia: {
      bg: 'bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50',
      card: 'bg-amber-50/80',
      text: 'text-amber-900',
      textMuted: 'text-amber-700',
      accent: 'from-amber-400 to-orange-500',
      border: 'border-amber-300',
      nav: 'bg-amber-50/90',
      button: 'bg-gradient-to-r from-amber-500 to-orange-500 text-white',
      input: 'bg-amber-50 border-amber-300',
    },
  };

  const currentTheme = themes[theme];

  // Typing effect
  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index <= fullText.length) {
        setTypedText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(interval);
      }
    }, 80);
    return () => clearInterval(interval);
  }, []);

  // Scroll handling
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      setShowBackToTop(window.scrollY > 400);

      const sections = ['home', 'about', 'skills', 'projects', 'certificates', 'contact'];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 150 && rect.bottom >= 150) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Mouse tracking for sparkles and card tilt
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });

      // Add sparkle
      if (Math.random() > 0.92) {
        const newSparkle = {
          id: sparkleIdRef.current++,
          x: e.clientX,
          y: e.clientY,
          opacity: 1,
        };
        setSparkles(prev => [...prev.slice(-15), newSparkle]);
      }

      // Card tilt effect
      if (heroCardRef.current) {
        const rect = heroCardRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const rotateX = (e.clientY - centerY) / 20;
        const rotateY = (centerX - e.clientX) / 20;
        heroCardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Fade sparkles
  useEffect(() => {
    const interval = setInterval(() => {
      setSparkles(prev =>
        prev
          .map(s => ({ ...s, opacity: s.opacity - 0.05 }))
          .filter(s => s.opacity > 0)
      );
    }, 50);
    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  const openLightbox = (image: string, title: string) => {
    setLightboxImage(image);
    setLightboxTitle(title);
    setLightboxOpen(true);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (contactForm.name && contactForm.email && contactForm.message) {
      setFormSubmitted(true);
      setTimeout(() => {
        setFormSubmitted(false);
        setContactForm({ name: '', email: '', message: '' });
      }, 3000);
    }
  };

  // Download CV function - generates and downloads a PDF-style resume
  const downloadCV = () => {
    const resumeContent = `
RICKYL BELLOSSILLO
BSIT Student | Filamer Christian University
================================================================================

CONTACT INFORMATION
-------------------
LinkedIn: linkedin.com/in/rickyl-bellosillo-496204328
Messenger: messenger.com/e2ee/t/24929223433447062
Email: rickyl.bellossillo@email.com

================================================================================

PROFILE
-------
Passionate BSIT student at Filamer Christian University, dedicated to creating 
meaningful digital experiences. My journey in technology is driven by curiosity 
and a desire to solve real-world problems through innovative solutions.

As an Outstanding Work Student Assistant at the CCJE Department, I've developed 
strong organizational and leadership skills while balancing academic excellence 
with practical experience.

================================================================================

EDUCATION
---------
Bachelor of Science in Information Technology (BSIT)
Filamer Christian University
Roxas Avenue, Roxas City, Capiz, Philippines

================================================================================

EXPERIENCE
----------
Work Student Assistant
CCJE Department, Filamer Christian University
Academic Year 2024-2025

- Provided administrative support to the department
- Assisted in organizing academic activities and events
- Demonstrated excellent organizational and communication skills
- Awarded as Outstanding Work Student Assistant

================================================================================

TECHNICAL SKILLS
----------------
• HTML                    - 90%
• CSS                     - 85%
• JavaScript              - 75%
• Python                  - 70%
• Database Management     - 80%
• UI/UX Design            - 75%
• Web Development         - 85%
• Problem Solving         - 88%

================================================================================

PROJECTS
--------

1. CapizXplore
   A tourism website showcasing the beauty of Capiz, Philippines - the Seafood 
   Capital. Features attractions, cuisine guide, and travel information.
   Technologies: HTML, CSS, JavaScript, Tailwind CSS

2. CapizXplore - Attractions
   Interactive gallery featuring top tourist destinations including Santa Monica 
   Parish Church, Baybay Beach, and Mantalinga Island.
   Technologies: Web Design, Tourism, Responsive Design

3. CapizXplore - Cuisine
   A gastronomic adventure page featuring local seafood dishes like Diwal, Talaba, 
   and traditional specialties like Baye-baye.
   Technologies: Content Design, Food & Culture

4. CapizXplore - Contact
   Fully functional contact page with form validation and social media integration 
   for visitor inquiries.
   Technologies: Forms, UX, Communication

5. Terra Luxe Hotel Management System
   A comprehensive hotel management system designed to streamline booking, guest 
   management, and administrative operations.
   Technologies: System Design, Management

================================================================================

CERTIFICATIONS
--------------

1. Cybersecurity Foundations
   Issuer: LinkedIn Learning
   Date: January 8, 2026
   Skills: Cybersecurity

2. Critical Thinking for Better Judgment and Decision-Making
   Issuer: LinkedIn Learning
   Date: December 19, 2025
   Skills: Critical Thinking, Decision-Making

3. Outstanding Work Student Assistant
   Issuer: Filamer Christian University
   Date: June 28, 2025
   Recognition: Academic Year 2024-2025, CCJE Department

================================================================================

REFERENCES
----------
Available upon request.

================================================================================

Generated from Rickyl Bellossillo's Portfolio
© 2025 All Rights Reserved
    `.trim();

    // Create a Blob with the resume content
    const blob = new Blob([resumeContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    
    // Create download link
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Rickyl_Bellossillo_CV.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // Print resume as PDF
  const printResume = () => {
    setResumeModalOpen(true);
    setTimeout(() => {
      window.print();
    }, 300);
  };

  const skills = [
    { name: 'HTML', level: 90, icon: '🌐' },
    { name: 'CSS', level: 85, icon: '🎨' },
    { name: 'JavaScript', level: 75, icon: '⚡' },
    { name: 'Python', level: 70, icon: '🐍' },
    { name: 'Database Management', level: 80, icon: '🗄️' },
    { name: 'UI/UX Design', level: 75, icon: '✨' },
    { name: 'Web Development', level: 85, icon: '💻' },
    { name: 'Problem Solving', level: 88, icon: '🧩' },
  ];

  const projects = [
    {
      title: 'CapizXplore',
      description: 'A tourism website showcasing the beauty of Capiz, Philippines - the Seafood Capital. Features attractions, cuisine guide, and travel information.',
      image: 'https://d64gsuwffb70l.cloudfront.net/696869b298cfd7771dd0d347_1768451396890_b730ec0e.jpg',
      tags: ['HTML', 'CSS', 'JavaScript', 'Tailwind CSS'],
    },
    {
      title: 'CapizXplore - Attractions',
      description: 'Interactive gallery featuring top tourist destinations including Santa Monica Parish Church, Baybay Beach, and Mantalinga Island.',
      image: 'https://d64gsuwffb70l.cloudfront.net/696869b298cfd7771dd0d347_1768451419306_9d8aae86.jpg',
      tags: ['Web Design', 'Tourism', 'Responsive'],
    },
    {
      title: 'CapizXplore - Cuisine',
      description: 'A gastronomic adventure page featuring local seafood dishes like Diwal, Talaba, and traditional specialties like Baye-baye.',
      image: 'https://d64gsuwffb70l.cloudfront.net/696869b298cfd7771dd0d347_1768451425568_827d182f.jpg',
      tags: ['Content Design', 'Food', 'Culture'],
    },
    {
      title: 'CapizXplore - Contact',
      description: 'Fully functional contact page with form validation and social media integration for visitor inquiries.',
      image: 'https://d64gsuwffb70l.cloudfront.net/696869b298cfd7771dd0d347_1768451433136_2eb42f67.jpg',
      tags: ['Forms', 'UX', 'Communication'],
    },
    {
      title: 'Terra Luxe Hotel Management',
      description: 'A comprehensive hotel management system designed to streamline booking, guest management, and administrative operations.',
      image: 'https://d64gsuwffb70l.cloudfront.net/696869b298cfd7771dd0d347_1768451671261_941e0277.jpg',
      tags: ['System Design', 'Management', 'Presentation'],
    },
  ];

  const certificates = [
    {
      title: 'Cybersecurity Foundations',
      issuer: 'LinkedIn Learning',
      date: 'January 8, 2026',
      image: 'https://d64gsuwffb70l.cloudfront.net/696869b298cfd7771dd0d347_1768451092356_69127f3a.jpg',
      skills: ['Cybersecurity'],
    },
    {
      title: 'Cybersecurity Foundations',
      issuer: 'LinkedIn Learning',
      date: 'January 8, 2026',
      image: 'https://d64gsuwffb70l.cloudfront.net/696869b298cfd7771dd0d347_1768451095140_b30dfeef.jpg',
      skills: ['Cybersecurity'],
    },
    {
      title: 'Critical Thinking for Better Judgment',
      issuer: 'LinkedIn Learning',
      date: 'December 19, 2025',
      image: 'https://d64gsuwffb70l.cloudfront.net/696869b298cfd7771dd0d347_1768451152000_42a17de4.png',
      skills: ['Critical Thinking', 'Decision-Making'],
    },
    {
      title: 'Outstanding Work Student Assistant',
      issuer: 'Filamer Christian University',
      date: 'June 28, 2025',
      image: 'https://d64gsuwffb70l.cloudfront.net/696869b298cfd7771dd0d347_1768451303853_9bbe704a.jpg',
      skills: ['Leadership', 'Excellence'],
    },
  ];

  const navItems = ['home', 'about', 'skills', 'projects', 'certificates', 'contact'];

  return (
    <div className={`min-h-screen ${currentTheme.bg} transition-all duration-500`}>
      {/* Print styles */}
      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }
          .print-resume, .print-resume * {
            visibility: visible;
          }
          .print-resume {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            background: white !important;
            color: black !important;
          }
          .no-print {
            display: none !important;
          }
        }
      `}</style>

      {/* Sparkle cursor effect */}
      {sparkles.map(sparkle => (
        <div
          key={sparkle.id}
          className="fixed pointer-events-none z-50 no-print"
          style={{
            left: sparkle.x,
            top: sparkle.y,
            opacity: sparkle.opacity,
            transform: 'translate(-50%, -50%)',
          }}
        >
          <svg width="12" height="12" viewBox="0 0 12 12" className="text-pink-400">
            <path
              fill="currentColor"
              d="M6 0l1.5 4.5L12 6l-4.5 1.5L6 12l-1.5-4.5L0 6l4.5-1.5z"
            />
          </svg>
        </div>
      ))}

      {/* Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 no-print ${
          isScrolled ? `${currentTheme.nav} backdrop-blur-md shadow-lg` : 'bg-transparent'
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <button
            onClick={() => scrollToSection('home')}
            className={`font-serif text-2xl font-bold bg-gradient-to-r ${currentTheme.accent} bg-clip-text text-transparent`}
          >
            Rickyl
          </button>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map(item => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className={`capitalize transition-all duration-300 relative ${
                  activeSection === item ? currentTheme.text : currentTheme.textMuted
                } hover:scale-105`}
              >
                {item}
                {activeSection === item && (
                  <span className={`absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r ${currentTheme.accent} rounded-full`} />
                )}
              </button>
            ))}
          </div>

          {/* Theme Switcher */}
          <div className="hidden md:flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full p-1">
            {(['light', 'dark', 'sepia'] as const).map(t => (
              <button
                key={t}
                onClick={() => setTheme(t)}
                className={`w-8 h-8 rounded-full transition-all duration-300 flex items-center justify-center ${
                  theme === t ? 'bg-white shadow-md scale-110' : 'hover:bg-white/50'
                }`}
              >
                {t === 'light' && (
                  <svg className="w-4 h-4 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
                  </svg>
                )}
                {t === 'dark' && (
                  <svg className="w-4 h-4 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                  </svg>
                )}
                {t === 'sepia' && (
                  <svg className="w-4 h-4 text-amber-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M4 2a2 2 0 00-2 2v11a3 3 0 106 0V4a2 2 0 00-2-2H4zm1 14a1 1 0 100-2 1 1 0 000 2zm5-1.757l4.9-4.9a2 2 0 000-2.828L13.485 5.1a2 2 0 00-2.828 0L10 5.757v8.486zM16 18H9.071l6-6H16a2 2 0 012 2v2a2 2 0 01-2 2z" clipRule="evenodd" />
                  </svg>
                )}
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`md:hidden ${currentTheme.text} p-2`}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className={`md:hidden ${currentTheme.card} backdrop-blur-md border-t ${currentTheme.border}`}>
            <div className="px-4 py-4 space-y-3">
              {navItems.map(item => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className={`block w-full text-left capitalize py-2 ${
                    activeSection === item ? currentTheme.text : currentTheme.textMuted
                  }`}
                >
                  {item}
                </button>
              ))}
              <div className="flex gap-2 pt-2">
                {(['light', 'dark', 'sepia'] as const).map(t => (
                  <button
                    key={t}
                    onClick={() => setTheme(t)}
                    className={`px-3 py-1 rounded-full text-sm capitalize ${
                      theme === t ? currentTheme.button : `${currentTheme.card} ${currentTheme.text}`
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-1 z-50 no-print">
        <div
          className={`h-full bg-gradient-to-r ${currentTheme.accent} transition-all duration-150`}
          style={{
            width: `${(navItems.indexOf(activeSection) + 1) / navItems.length * 100}%`,
          }}
        />
      </div>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center px-4 pt-20 no-print">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="order-2 md:order-1 text-center md:text-left">
            <p className={`${currentTheme.textMuted} text-lg mb-2 animate-fade-in`}>Hello, I'm</p>
            <h1 className={`text-5xl md:text-7xl font-serif font-bold ${currentTheme.text} mb-4`}>
              Rickyl
              <span className={`block bg-gradient-to-r ${currentTheme.accent} bg-clip-text text-transparent`}>
                Bellossillo
              </span>
            </h1>
            <div className={`${currentTheme.textMuted} text-xl mb-8 h-8`}>
              {typedText}
              <span className="animate-pulse">|</span>
            </div>
            <div className="flex flex-wrap gap-4 justify-center md:justify-start">
              <button
                onClick={() => scrollToSection('contact')}
                className={`${currentTheme.button} px-8 py-3 rounded-full font-medium shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300`}
              >
                Get In Touch
              </button>
              <button
                onClick={() => scrollToSection('projects')}
                className={`${currentTheme.card} ${currentTheme.text} border ${currentTheme.border} px-8 py-3 rounded-full font-medium hover:shadow-lg transform hover:scale-105 transition-all duration-300`}
              >
                View Projects
              </button>
              <button
                onClick={() => setResumeModalOpen(true)}
                className={`flex items-center gap-2 ${currentTheme.card} ${currentTheme.text} border ${currentTheme.border} px-8 py-3 rounded-full font-medium hover:shadow-lg transform hover:scale-105 transition-all duration-300`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Download CV
              </button>
            </div>
          </div>

          {/* Profile Card */}
          <div className="order-1 md:order-2 flex justify-center">
            <div
              ref={heroCardRef}
              className={`relative ${currentTheme.card} backdrop-blur-sm rounded-3xl p-6 shadow-2xl border ${currentTheme.border} transition-transform duration-100`}
              style={{ transformStyle: 'preserve-3d' }}
            >
              <div className="relative">
                <div className={`absolute -inset-4 bg-gradient-to-r ${currentTheme.accent} rounded-3xl blur-xl opacity-30`} />
                <img
                  src="https://d64gsuwffb70l.cloudfront.net/696869b298cfd7771dd0d347_1768451050096_31702540.jpg"
                  alt="Rickyl Bellossillo"
                  className="relative w-64 h-80 object-cover rounded-2xl shadow-lg"
                />
              </div>
              <div className="mt-4 text-center">
                <p className={`font-serif text-xl font-bold ${currentTheme.text}`}>Rickyl Bellossillo</p>
                <p className={`${currentTheme.textMuted} text-sm`}>BSIT Student</p>
              </div>
              {/* Floating badges */}
              <div className="absolute -top-3 -right-3 bg-gradient-to-r from-pink-400 to-purple-500 text-white px-4 py-1 rounded-full text-sm font-medium shadow-lg">
                Available
              </div>
              <div className={`absolute -bottom-3 -left-3 ${currentTheme.card} ${currentTheme.text} px-4 py-1 rounded-full text-sm font-medium shadow-lg border ${currentTheme.border}`}>
                FCU 2025
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-4 no-print">
        <div className="max-w-6xl mx-auto">
          <h2 className={`text-4xl md:text-5xl font-serif font-bold text-center ${currentTheme.text} mb-16`}>
            About <span className={`bg-gradient-to-r ${currentTheme.accent} bg-clip-text text-transparent`}>Me</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className={`${currentTheme.card} backdrop-blur-sm rounded-3xl p-8 shadow-xl border ${currentTheme.border}`}>
              <h3 className={`text-2xl font-serif font-bold ${currentTheme.text} mb-4`}>Who I Am</h3>
              <p className={`${currentTheme.textMuted} leading-relaxed mb-6`}>
                I'm a passionate BSIT student at Filamer Christian University, dedicated to creating meaningful digital experiences. 
                My journey in technology is driven by curiosity and a desire to solve real-world problems through innovative solutions.
              </p>
              <p className={`${currentTheme.textMuted} leading-relaxed`}>
                As an Outstanding Work Student Assistant at the CCJE Department, I've developed strong organizational and leadership skills 
                while balancing academic excellence with practical experience.
              </p>
            </div>
            <div className="space-y-6">
              <div className={`${currentTheme.card} backdrop-blur-sm rounded-2xl p-6 shadow-lg border ${currentTheme.border} transform hover:scale-105 transition-all duration-300`}>
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${currentTheme.accent} flex items-center justify-center text-white`}>
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                  </div>
                  <div>
                    <h4 className={`font-bold ${currentTheme.text}`}>Education</h4>
                    <p className={`${currentTheme.textMuted} text-sm`}>Filamer Christian University</p>
                    <p className={`${currentTheme.textMuted} text-sm`}>BS Information Technology</p>
                  </div>
                </div>
              </div>
              <div className={`${currentTheme.card} backdrop-blur-sm rounded-2xl p-6 shadow-lg border ${currentTheme.border} transform hover:scale-105 transition-all duration-300`}>
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${currentTheme.accent} flex items-center justify-center text-white`}>
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className={`font-bold ${currentTheme.text}`}>Experience</h4>
                    <p className={`${currentTheme.textMuted} text-sm`}>Work Student Assistant</p>
                    <p className={`${currentTheme.textMuted} text-sm`}>CCJE Department</p>
                  </div>
                </div>
              </div>
              <div className={`${currentTheme.card} backdrop-blur-sm rounded-2xl p-6 shadow-lg border ${currentTheme.border} transform hover:scale-105 transition-all duration-300`}>
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${currentTheme.accent} flex items-center justify-center text-white`}>
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className={`font-bold ${currentTheme.text}`}>Achievement</h4>
                    <p className={`${currentTheme.textMuted} text-sm`}>Outstanding Work Student</p>
                    <p className={`${currentTheme.textMuted} text-sm`}>Academic Year 2024-2025</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 px-4 no-print">
        <div className="max-w-6xl mx-auto">
          <h2 className={`text-4xl md:text-5xl font-serif font-bold text-center ${currentTheme.text} mb-16`}>
            My <span className={`bg-gradient-to-r ${currentTheme.accent} bg-clip-text text-transparent`}>Skills</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {skills.map((skill, index) => (
              <div
                key={skill.name}
                className={`${currentTheme.card} backdrop-blur-sm rounded-2xl p-6 shadow-lg border ${currentTheme.border} transform hover:scale-105 transition-all duration-300`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{skill.icon}</span>
                    <span className={`font-medium ${currentTheme.text}`}>{skill.name}</span>
                  </div>
                  <span className={`${currentTheme.textMuted} font-bold`}>{skill.level}%</span>
                </div>
                <div className={`h-3 rounded-full ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-200'} overflow-hidden`}>
                  <div
                    className={`h-full bg-gradient-to-r ${currentTheme.accent} rounded-full transition-all duration-1000`}
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 px-4 no-print">
        <div className="max-w-6xl mx-auto">
          <h2 className={`text-4xl md:text-5xl font-serif font-bold text-center ${currentTheme.text} mb-16`}>
            My <span className={`bg-gradient-to-r ${currentTheme.accent} bg-clip-text text-transparent`}>Projects</span>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className={`${currentTheme.card} backdrop-blur-sm rounded-3xl overflow-hidden shadow-xl border ${currentTheme.border} transform hover:scale-105 hover:-rotate-1 transition-all duration-300 cursor-pointer`}
                onClick={() => openLightbox(project.image, project.title)}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover object-top transition-transform duration-500 hover:scale-110"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t from-black/50 to-transparent`} />
                </div>
                <div className="p-6">
                  <h3 className={`font-serif text-xl font-bold ${currentTheme.text} mb-2`}>{project.title}</h3>
                  <p className={`${currentTheme.textMuted} text-sm mb-4 line-clamp-2`}>{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map(tag => (
                      <span
                        key={tag}
                        className={`text-xs px-3 py-1 rounded-full bg-gradient-to-r ${currentTheme.accent} text-white`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certificates Section */}
      <section id="certificates" className="py-24 px-4 no-print">
        <div className="max-w-6xl mx-auto">
          <h2 className={`text-4xl md:text-5xl font-serif font-bold text-center ${currentTheme.text} mb-16`}>
            My <span className={`bg-gradient-to-r ${currentTheme.accent} bg-clip-text text-transparent`}>Certificates</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {certificates.map((cert, index) => (
              <div
                key={index}
                className={`${currentTheme.card} backdrop-blur-sm rounded-3xl overflow-hidden shadow-xl border ${currentTheme.border} transform hover:scale-105 transition-all duration-300 cursor-pointer`}
                onClick={() => openLightbox(cert.image, cert.title)}
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={cert.image}
                    alt={cert.title}
                    className="w-full h-full object-contain bg-gray-100 p-2"
                  />
                </div>
                <div className="p-6">
                  <h3 className={`font-serif text-lg font-bold ${currentTheme.text} mb-1`}>{cert.title}</h3>
                  <p className={`${currentTheme.textMuted} text-sm mb-2`}>{cert.issuer}</p>
                  <p className={`${currentTheme.textMuted} text-xs mb-3`}>{cert.date}</p>
                  <div className="flex flex-wrap gap-2">
                    {cert.skills.map(skill => (
                      <span
                        key={skill}
                        className={`text-xs px-3 py-1 rounded-full border ${currentTheme.border} ${currentTheme.textMuted}`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-4 no-print">
        <div className="max-w-6xl mx-auto">
          <h2 className={`text-4xl md:text-5xl font-serif font-bold text-center ${currentTheme.text} mb-16`}>
            Get In <span className={`bg-gradient-to-r ${currentTheme.accent} bg-clip-text text-transparent`}>Touch</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className={`${currentTheme.card} backdrop-blur-sm rounded-3xl p-8 shadow-xl border ${currentTheme.border}`}>
              <h3 className={`text-2xl font-serif font-bold ${currentTheme.text} mb-6`}>Let's Connect</h3>
              <p className={`${currentTheme.textMuted} mb-8`}>
                I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
              </p>
              <div className="space-y-4">
                <a
                  href="https://www.linkedin.com/in/rickyl-bellosillo-496204328/?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center gap-4 ${currentTheme.card} rounded-2xl p-4 border ${currentTheme.border} hover:shadow-lg transform hover:scale-105 transition-all duration-300`}
                >
                  <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center text-white">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                  </div>
                  <div>
                    <p className={`font-medium ${currentTheme.text}`}>LinkedIn</p>
                    <p className={`${currentTheme.textMuted} text-sm`}>Connect with me professionally</p>
                  </div>
                </a>
                <a
                  href="https://www.messenger.com/e2ee/t/24929223433447062/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center gap-4 ${currentTheme.card} rounded-2xl p-4 border ${currentTheme.border} hover:shadow-lg transform hover:scale-105 transition-all duration-300`}
                >
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0C5.373 0 0 4.974 0 11.111c0 3.498 1.744 6.614 4.469 8.654V24l4.088-2.242c1.092.301 2.246.464 3.443.464 6.627 0 12-4.974 12-11.111S18.627 0 12 0zm1.191 14.963l-3.055-3.26-5.963 3.26L10.732 8l3.131 3.259L19.752 8l-6.561 6.963z"/>
                    </svg>
                  </div>
                  <div>
                    <p className={`font-medium ${currentTheme.text}`}>Messenger</p>
                    <p className={`${currentTheme.textMuted} text-sm`}>Send me a message</p>
                  </div>
                </a>
                <a
                  href="mailto:rickyl.bellossillo@email.com"
                  className={`flex items-center gap-4 ${currentTheme.card} rounded-2xl p-4 border ${currentTheme.border} hover:shadow-lg transform hover:scale-105 transition-all duration-300`}
                >
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 flex items-center justify-center text-white">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <p className={`font-medium ${currentTheme.text}`}>Email</p>
                    <p className={`${currentTheme.textMuted} text-sm`}>rickyl.bellossillo@email.com</p>
                  </div>
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <div className={`${currentTheme.card} backdrop-blur-sm rounded-3xl p-8 shadow-xl border ${currentTheme.border}`}>
              <h3 className={`text-2xl font-serif font-bold ${currentTheme.text} mb-6`}>Send a Message</h3>
              {formSubmitted ? (
                <div className="text-center py-12">
                  <div className={`w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r ${currentTheme.accent} flex items-center justify-center text-white`}>
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <p className={`text-xl font-medium ${currentTheme.text}`}>Message Sent!</p>
                  <p className={`${currentTheme.textMuted}`}>Thank you for reaching out.</p>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-6">
                  <div>
                    <label className={`block ${currentTheme.text} font-medium mb-2`}>Name</label>
                    <input
                      type="text"
                      value={contactForm.name}
                      onChange={e => setContactForm({ ...contactForm, name: e.target.value })}
                      className={`w-full px-4 py-3 rounded-xl ${currentTheme.input} border focus:outline-none focus:ring-2 focus:ring-pink-400 transition-all duration-300`}
                      placeholder="Your name"
                      required
                    />
                  </div>
                  <div>
                    <label className={`block ${currentTheme.text} font-medium mb-2`}>Email</label>
                    <input
                      type="email"
                      value={contactForm.email}
                      onChange={e => setContactForm({ ...contactForm, email: e.target.value })}
                      className={`w-full px-4 py-3 rounded-xl ${currentTheme.input} border focus:outline-none focus:ring-2 focus:ring-pink-400 transition-all duration-300`}
                      placeholder="your@email.com"
                      required
                    />
                  </div>
                  <div>
                    <label className={`block ${currentTheme.text} font-medium mb-2`}>Message</label>
                    <textarea
                      value={contactForm.message}
                      onChange={e => setContactForm({ ...contactForm, message: e.target.value })}
                      rows={4}
                      className={`w-full px-4 py-3 rounded-xl ${currentTheme.input} border focus:outline-none focus:ring-2 focus:ring-pink-400 transition-all duration-300 resize-none`}
                      placeholder="Your message..."
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    className={`w-full ${currentTheme.button} py-4 rounded-xl font-medium shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300`}
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`${currentTheme.card} backdrop-blur-sm border-t ${currentTheme.border} py-8 px-4 no-print`}>
        <div className="max-w-6xl mx-auto text-center">
          <p className={`font-serif text-2xl font-bold bg-gradient-to-r ${currentTheme.accent} bg-clip-text text-transparent mb-4`}>
            Rickyl Bellossillo
          </p>
          <p className={`${currentTheme.textMuted} mb-6`}>BSIT Student | Filamer Christian University</p>
          <div className="flex justify-center gap-4 mb-6">
            <a
              href="https://www.linkedin.com/in/rickyl-bellosillo-496204328/?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
              target="_blank"
              rel="noopener noreferrer"
              className={`w-10 h-10 rounded-full ${currentTheme.card} border ${currentTheme.border} flex items-center justify-center hover:shadow-lg transform hover:scale-110 transition-all duration-300`}
            >
              <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
            <a
              href="https://www.messenger.com/e2ee/t/24929223433447062/"
              target="_blank"
              rel="noopener noreferrer"
              className={`w-10 h-10 rounded-full ${currentTheme.card} border ${currentTheme.border} flex items-center justify-center hover:shadow-lg transform hover:scale-110 transition-all duration-300`}
            >
              <svg className="w-5 h-5 text-purple-600" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0C5.373 0 0 4.974 0 11.111c0 3.498 1.744 6.614 4.469 8.654V24l4.088-2.242c1.092.301 2.246.464 3.443.464 6.627 0 12-4.974 12-11.111S18.627 0 12 0zm1.191 14.963l-3.055-3.26-5.963 3.26L10.732 8l3.131 3.259L19.752 8l-6.561 6.963z"/>
              </svg>
            </a>
            <a
              href="mailto:rickyl.bellossillo@email.com"
              className={`w-10 h-10 rounded-full ${currentTheme.card} border ${currentTheme.border} flex items-center justify-center hover:shadow-lg transform hover:scale-110 transition-all duration-300`}
            >
              <svg className="w-5 h-5 text-pink-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </a>
            <button
              onClick={() => setResumeModalOpen(true)}
              className={`w-10 h-10 rounded-full ${currentTheme.card} border ${currentTheme.border} flex items-center justify-center hover:shadow-lg transform hover:scale-110 transition-all duration-300`}
              title="Download CV"
            >
              <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </button>
          </div>
          <p className={`${currentTheme.textMuted} text-sm`}>
            © 2025 Rickyl Bellossillo. All rights reserved.
          </p>
        </div>
      </footer>

      {/* Floating Download CV Button */}
      <button
        onClick={() => setResumeModalOpen(true)}
        className={`fixed bottom-8 left-8 w-14 h-14 rounded-full ${currentTheme.button} shadow-lg flex items-center justify-center transform hover:scale-110 transition-all duration-300 z-40 no-print group`}
        title="Download CV"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        <span className="absolute left-16 bg-gray-900 text-white px-3 py-1 rounded-lg text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          Download CV
        </span>
      </button>

      {/* Back to Top Button */}
      {showBackToTop && (
        <button
          onClick={() => scrollToSection('home')}
          className={`fixed bottom-8 right-8 w-12 h-12 rounded-full ${currentTheme.button} shadow-lg flex items-center justify-center transform hover:scale-110 transition-all duration-300 z-40 no-print`}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
          </svg>
        </button>
      )}

      {/* Lightbox */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 no-print"
          onClick={() => setLightboxOpen(false)}
        >
          <div className="relative max-w-4xl w-full" onClick={e => e.stopPropagation()}>
            <button
              onClick={() => setLightboxOpen(false)}
              className="absolute -top-12 right-0 text-white hover:text-pink-400 transition-colors"
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <img
              src={lightboxImage}
              alt={lightboxTitle}
              className="w-full max-h-[80vh] object-contain rounded-lg"
            />
            <p className="text-white text-center mt-4 text-lg font-medium">{lightboxTitle}</p>
          </div>
        </div>
      )}

      {/* Resume Modal */}
      {resumeModalOpen && (
        <div
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setResumeModalOpen(false)}
        >
          <div 
            className="relative bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            onClick={e => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={() => setResumeModalOpen(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 transition-colors z-10 no-print"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Resume Content */}
            <div ref={resumeRef} className="print-resume p-8 md:p-12">
              {/* Header */}
              <div className="text-center border-b-2 border-pink-300 pb-6 mb-6">
                <h1 className="text-4xl font-serif font-bold text-gray-800 mb-2">RICKYL BELLOSSILLO</h1>
                <p className="text-lg text-pink-600 font-medium">BSIT Student | Filamer Christian University</p>
                <div className="flex flex-wrap justify-center gap-4 mt-4 text-sm text-gray-600">
                  <span className="flex items-center gap-1">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                    LinkedIn
                  </span>
                  <span className="flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    rickyl.bellossillo@email.com
                  </span>
                </div>
              </div>

              {/* Profile */}
              <div className="mb-6">
                <h2 className="text-xl font-bold text-pink-600 mb-3 flex items-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  PROFILE
                </h2>
                <p className="text-gray-700 leading-relaxed">
                  Passionate BSIT student at Filamer Christian University, dedicated to creating meaningful digital experiences. 
                  My journey in technology is driven by curiosity and a desire to solve real-world problems through innovative solutions.
                  As an Outstanding Work Student Assistant at the CCJE Department, I've developed strong organizational and leadership skills 
                  while balancing academic excellence with practical experience.
                </p>
              </div>

              {/* Education */}
              <div className="mb-6">
                <h2 className="text-xl font-bold text-pink-600 mb-3 flex items-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                  EDUCATION
                </h2>
                <div className="bg-pink-50 rounded-lg p-4">
                  <h3 className="font-bold text-gray-800">Bachelor of Science in Information Technology (BSIT)</h3>
                  <p className="text-gray-600">Filamer Christian University</p>
                  <p className="text-gray-500 text-sm">Roxas Avenue, Roxas City, Capiz, Philippines</p>
                </div>
              </div>

              {/* Experience */}
              <div className="mb-6">
                <h2 className="text-xl font-bold text-pink-600 mb-3 flex items-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  EXPERIENCE
                </h2>
                <div className="bg-pink-50 rounded-lg p-4">
                  <h3 className="font-bold text-gray-800">Work Student Assistant</h3>
                  <p className="text-gray-600">CCJE Department, Filamer Christian University</p>
                  <p className="text-gray-500 text-sm mb-2">Academic Year 2024-2025</p>
                  <ul className="text-gray-700 text-sm list-disc list-inside space-y-1">
                    <li>Provided administrative support to the department</li>
                    <li>Assisted in organizing academic activities and events</li>
                    <li>Demonstrated excellent organizational and communication skills</li>
                    <li>Awarded as Outstanding Work Student Assistant</li>
                  </ul>
                </div>
              </div>

              {/* Skills */}
              <div className="mb-6">
                <h2 className="text-xl font-bold text-pink-600 mb-3 flex items-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                  TECHNICAL SKILLS
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {skills.map(skill => (
                    <div key={skill.name} className="bg-pink-50 rounded-lg p-3 text-center">
                      <p className="font-medium text-gray-800">{skill.name}</p>
                      <p className="text-pink-600 text-sm">{skill.level}%</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Projects */}
              <div className="mb-6">
                <h2 className="text-xl font-bold text-pink-600 mb-3 flex items-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                  </svg>
                  PROJECTS
                </h2>
                <div className="space-y-3">
                  {projects.slice(0, 3).map((project, index) => (
                    <div key={index} className="bg-pink-50 rounded-lg p-4">
                      <h3 className="font-bold text-gray-800">{project.title}</h3>
                      <p className="text-gray-600 text-sm">{project.description}</p>
                      <div className="flex flex-wrap gap-1 mt-2">
                        {project.tags.map(tag => (
                          <span key={tag} className="text-xs bg-pink-200 text-pink-800 px-2 py-0.5 rounded-full">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Certifications */}
              <div className="mb-6">
                <h2 className="text-xl font-bold text-pink-600 mb-3 flex items-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                  </svg>
                  CERTIFICATIONS
                </h2>
                <div className="grid md:grid-cols-2 gap-3">
                  {certificates.map((cert, index) => (
                    <div key={index} className="bg-pink-50 rounded-lg p-4">
                      <h3 className="font-bold text-gray-800 text-sm">{cert.title}</h3>
                      <p className="text-gray-600 text-sm">{cert.issuer}</p>
                      <p className="text-gray-500 text-xs">{cert.date}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Footer */}
              <div className="text-center text-gray-500 text-sm pt-4 border-t border-pink-200">
                <p>References available upon request</p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="sticky bottom-0 bg-white border-t border-gray-200 p-4 flex gap-4 justify-center no-print">
              <button
                onClick={downloadCV}
                className="flex items-center gap-2 bg-gradient-to-r from-pink-400 to-purple-500 text-white px-6 py-3 rounded-full font-medium shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Download TXT
              </button>
              <button
                onClick={printResume}
                className="flex items-center gap-2 bg-gray-800 text-white px-6 py-3 rounded-full font-medium shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                </svg>
                Print as PDF
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AppLayout;
