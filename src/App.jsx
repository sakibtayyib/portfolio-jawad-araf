import React, { useState, useEffect, useRef } from 'react';
import { 
  Menu, X, ArrowRight, Instagram, Twitter, Linkedin, Facebook, 
  Globe, BookOpen, Users, TrendingUp, Mic, Star, ArrowUpRight 
} from 'lucide-react';

// --- Components ---

const Button = ({ children, primary = false, className = '', onClick }) => (
  <button 
    onClick={onClick}
    className={`
      px-6 py-3 rounded-full font-medium transition-all duration-300 flex items-center gap-2
      ${primary 
        ? 'bg-black text-white hover:bg-gray-800' 
        : 'border border-gray-300 text-gray-800 hover:border-black hover:bg-black hover:text-white'}
      ${className}
    `}
  >
    {children}
  </button>
);

const SectionTitle = ({ subtitle, title }) => (
  <div className="mb-12">
    <span className="text-sm font-bold tracking-widest uppercase text-gray-500 mb-2 block flex items-center gap-2">
      <span className="w-2 h-2 rounded-full bg-yellow-500"></span>
      {subtitle}
    </span>
    <h2 className="text-4xl md:text-6xl font-serif text-gray-900 leading-tight">
      {title}
    </h2>
  </div>
);

const ServiceCard = ({ number, title, description, tags }) => (
  <div className="group border-t border-gray-200 py-10 hover:bg-white transition-all duration-300 px-4 md:px-8 cursor-pointer relative overflow-hidden">
    <div className="absolute top-0 left-0 w-1 h-0 bg-yellow-500 group-hover:h-full transition-all duration-300"></div>
    <div className="flex flex-col md:flex-row gap-6 md:gap-12 items-start md:items-center">
      <span className="text-xl font-serif text-gray-400 group-hover:text-black transition-colors">
        {number}
      </span>
      <div className="flex-1">
        <h3 className="text-2xl md:text-3xl font-serif mb-3 group-hover:translate-x-2 transition-transform duration-300">
          {title}
        </h3>
        <p className="text-gray-600 max-w-xl mb-4 opacity-0 group-hover:opacity-100 h-0 group-hover:h-auto transition-all duration-300 overflow-hidden">
          {description}
        </p>
        <div className="flex flex-wrap gap-2">
          {tags.map((tag, i) => (
            <span key={i} className="text-xs uppercase tracking-wide border border-gray-200 px-2 py-1 rounded text-gray-500">
              {tag}
            </span>
          ))}
        </div>
      </div>
      <div className="hidden md:block opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-x-4 group-hover:translate-x-0">
        <div className="w-12 h-12 rounded-full border border-gray-300 flex items-center justify-center group-hover:bg-black group-hover:border-black">
          <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-white" />
        </div>
      </div>
    </div>
  </div>
);

const StatItem = ({ count, label, suffix = "+" }) => (
  <div className="text-center md:text-left">
    <div className="text-4xl md:text-6xl font-serif font-medium mb-2 flex items-baseline justify-center md:justify-start">
      {count}<span className="text-yellow-500 text-2xl md:text-4xl">{suffix}</span>
    </div>
    <p className="text-gray-500 uppercase tracking-wider text-sm font-medium max-w-[150px] mx-auto md:mx-0">
      {label}
    </p>
  </div>
);

const TestimonialCard = ({ quote, author, role }) => (
  <div className="bg-white p-8 border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300 h-full flex flex-col justify-between">
    <div>
      <div className="flex gap-1 mb-6">
        {[1, 2, 3, 4, 5].map((s) => (
          <Star key={s} className="w-4 h-4 text-yellow-500 fill-current" />
        ))}
      </div>
      <p className="text-lg md:text-xl font-serif text-gray-800 leading-relaxed mb-8">
        "{quote}"
      </p>
    </div>
    <div className="flex items-center gap-4">
      <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center font-serif text-lg font-bold text-gray-500">
        {author.charAt(0)}
      </div>
      <div>
        <h4 className="font-bold text-gray-900">{author}</h4>
        <p className="text-sm text-gray-500">{role}</p>
      </div>
    </div>
  </div>
);

// --- Main App ---

export default function Portfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Scroll handler for navbar
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'What I Do', href: '#services' },
    { name: 'Ventures', href: '#ventures' },
    { name: 'Books', href: '#books' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <div className="min-h-screen bg-[#F4F4F0] text-gray-900 font-sans selection:bg-yellow-200 overflow-x-hidden">
      
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#F4F4F0]/90 backdrop-blur-md py-4 border-b border-gray-200' : 'py-8 bg-transparent'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <a href="#" className="text-2xl font-serif font-bold tracking-tighter relative z-50">
            JAWAD<span className="text-yellow-500">.</span>
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-sm font-medium uppercase tracking-wide hover:text-yellow-600 transition-colors"
              >
                {link.name}
              </a>
            ))}
            <Button className="!px-5 !py-2 text-sm" primary onClick={() => window.location.href='#contact'}>
              Let's Talk
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden z-50 p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>

          {/* Mobile Menu Overlay */}
          <div className={`fixed inset-0 bg-[#F4F4F0] z-40 flex flex-col justify-center items-center gap-8 transition-transform duration-500 ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="text-3xl font-serif hover:text-yellow-600 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6 overflow-hidden">
        <div className="container mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7">
              <div className="inline-block px-4 py-2 border border-gray-300 rounded-full text-xs font-bold uppercase tracking-widest mb-6 animate-fade-in-up">
                Purpose-Driven Entrepreneur
              </div>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif leading-[0.9] mb-8 animate-fade-in-up delay-100">
                Building <br/>
                <span className="italic font-light text-gray-500">Sustainable</span> <br/>
                Ecosystems.
              </h1>
              <p className="text-lg md:text-xl text-gray-600 max-w-lg mb-10 leading-relaxed animate-fade-in-up delay-200">
                Helping individuals and businesses launch, automate, and scale. 
                Fostering youth-driven economic transformation globally.
              </p>
              
              <div className="flex flex-wrap gap-4 animate-fade-in-up delay-300">
                <Button primary onClick={() => window.location.href='#contact'}>
                  Start Collaborating <ArrowRight className="w-4 h-4" />
                </Button>
                <Button onClick={() => window.location.href='#ventures'}>
                  View Ventures
                </Button>
              </div>
            </div>

            {/* Right Image/Graphic Area */}
            <div className="lg:col-span-5 relative">
               {/* Abstract decorative elements meant to mimic the video's clean aesthetic */}
               <div className="relative w-full aspect-[4/5] bg-gray-200 rounded-2xl overflow-hidden shadow-2xl">
                  {/* Placeholder for Jawad's Image */}
                  <img 
                    src="/api/placeholder/600/800" 
                    alt="Jawad Araf Khan" 
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                  />
                  
                  {/* Floating Badge (Rotating) */}
                  <div className="absolute -bottom-10 -left-10 w-32 h-32 md:w-40 md:h-40 bg-white rounded-full flex items-center justify-center animate-spin-slow shadow-lg border border-gray-100 hidden md:flex">
                    <svg viewBox="0 0 100 100" className="w-full h-full p-2">
                      <path
                        id="textPath"
                        d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                        fill="transparent"
                      />
                      <text>
                        <textPath href="#textPath" className="text-[11px] font-bold uppercase tracking-widest fill-black">
                           • Entrepreneur • Strategist • Speaker •
                        </textPath>
                      </text>
                    </svg>
                  </div>

                  {/* Floating Stats Card */}
                  <div className="absolute top-10 -right-4 md:-right-10 bg-white p-6 rounded-xl shadow-xl border border-gray-100 max-w-[200px]">
                    <p className="text-3xl font-bold font-serif">50k+</p>
                    <p className="text-xs text-gray-500 uppercase tracking-wider mt-1">Community Impact Worldwide</p>
                  </div>
               </div>
            </div>
          </div>
        </div>

        {/* Decorative background text */}
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-full overflow-hidden opacity-[0.03] pointer-events-none select-none">
          <div className="text-[20vw] font-bold whitespace-nowrap font-serif leading-none">
            VISIONARY
          </div>
        </div>
      </header>

      {/* Stats Section */}
      <section className="py-20 border-y border-gray-200 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            <StatItem count="30k" label="Students Trained" />
            <StatItem count="07" label="Countries Served" />
            <StatItem count="25" label="Team Members" />
            <StatItem count="300" label="Media Partners" />
          </div>
        </div>
      </section>

      {/* About / Mission Section */}
      <section id="about" className="py-24 md:py-32 container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="text-4xl md:text-5xl font-serif leading-tight mb-8">
              A mission rooted in <span className="italic text-yellow-600">empowerment</span>.
            </h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Jawad Araf Khan is a purpose-driven entrepreneur, speaker, trainer, and global strategist. As the Founder of Trio Business Cubers Ltd., he leads a global team serving clients across 7 countries.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              His work extends from high-level business consulting to grassroots youth development, igniting a movement toward a "Zero-Unemployment Ecosystem" where young people gain clarity and businesses gain momentum.
            </p>
            
            <div className="flex gap-4 items-center">
              <div className="h-px bg-black w-12"></div>
              <span className="font-serif italic text-xl">Founder & CEO, Trio Business Cubers</span>
            </div>
          </div>
          <div className="bg-gray-100 p-10 rounded-2xl relative overflow-hidden">
             <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-500 rounded-bl-[100px] opacity-20"></div>
             <h3 className="text-2xl font-serif mb-6">Recognized By</h3>
             <ul className="space-y-4">
                <li className="flex items-center gap-4 bg-white p-4 rounded-lg shadow-sm">
                  <span className="w-10 h-10 bg-black text-white rounded-full flex items-center justify-center text-lg">🏆</span>
                  <div>
                    <h4 className="font-bold">The Diana Award 2024</h4>
                    <p className="text-xs text-gray-500">Highest humanitarian honor for youth</p>
                  </div>
                </li>
                <li className="flex items-center gap-4 bg-white p-4 rounded-lg shadow-sm">
                  <span className="w-10 h-10 bg-black text-white rounded-full flex items-center justify-center text-lg">🎖️</span>
                  <div>
                    <h4 className="font-bold">Icons of Asia</h4>
                    <p className="text-xs text-gray-500">Young Entrepreneur of the Year 2023</p>
                  </div>
                </li>
                <li className="flex items-center gap-4 bg-white p-4 rounded-lg shadow-sm">
                  <span className="w-10 h-10 bg-black text-white rounded-full flex items-center justify-center text-lg">🌆</span>
                  <div>
                    <h4 className="font-bold">Times Square Billboard</h4>
                    <p className="text-xs text-gray-500">Featured Best Selling Author</p>
                  </div>
                </li>
             </ul>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <SectionTitle subtitle="What I Do" title="Strategic Solutions" />
          
          <div className="mt-16">
            <ServiceCard 
              number="01"
              title="Business Consulting & Growth"
              description="Helping entrepreneurs launch, automate, and scale with proven frameworks and customized systems for sustainable long-term growth."
              tags={['Strategy', 'Scaling', 'Automation']}
            />
            <ServiceCard 
              number="02"
              title="CRM & System Development"
              description="Co-developer of DragonHub — an advanced CRM built for entrepreneurs to manage leads, automate workflows, and close more deals."
              tags={['DragonHub', 'Tech', 'Workflows']}
            />
            <ServiceCard 
              number="03"
              title="Publishing & Global PR"
              description="Offering global brand visibility, author support, and media placement through strategic partnerships with 300+ top-tier outlets."
              tags={['Success2Success', 'Media', 'Branding']}
            />
            <ServiceCard 
              number="04"
              title="Public Speaking & Training"
              description="Conducting workshops, seminars, and keynotes on entrepreneurship, leadership, mindset, productivity, and zero-unemployment frameworks."
              tags={['Keynotes', 'Seminars', 'Workshops']}
            />
            <ServiceCard 
              number="05"
              title="Content Automation (AI)"
              description="Developing AI-powered automation tools to help U.S. tax professionals streamline marketing, attract clients, and grow with ease."
              tags={['AI Tools', 'SaaS', 'Marketing']}
            />
            <ServiceCard 
              number="06"
              title="Youth Mentorship"
              description="Providing free and structured mentorship to help young individuals build skills, confidence, and early financial independence."
              tags={['Education', 'Impact', 'Development']}
            />
          </div>
        </div>
      </section>

      {/* Ventures Gallery */}
      <section id="ventures" className="py-24 bg-[#111] text-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16">
             <div>
                <span className="text-yellow-500 font-bold tracking-widest uppercase mb-2 block">My Ecosystem</span>
                <h2 className="text-4xl md:text-6xl font-serif">Featured Ventures</h2>
             </div>
             <Button className="mt-6 md:mt-0 border-white text-white hover:bg-white hover:text-black">
                View All Works
             </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Venture 1 */}
            <div className="group relative aspect-[4/3] bg-gray-800 overflow-hidden cursor-pointer">
              <img src="/api/placeholder/800/600" alt="Trio Business Cubers" className="w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity duration-500 group-hover:scale-105 transform" />
              <div className="absolute bottom-0 left-0 p-8 w-full">
                <div className="border-t border-gray-600 pt-6 flex justify-between items-end">
                  <div>
                    <h3 className="text-2xl font-serif mb-2">Trio Business Cubers Ltd.</h3>
                    <p className="text-gray-400 text-sm">Global Business Solutions • UK Based</p>
                  </div>
                  <div className="w-10 h-10 rounded-full border border-gray-500 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-colors">
                    <ArrowUpRight size={18} />
                  </div>
                </div>
              </div>
            </div>

            {/* Venture 2 */}
            <div className="group relative aspect-[4/3] bg-gray-800 overflow-hidden cursor-pointer">
              <img src="/api/placeholder/800/601" alt="DragonHub CRM" className="w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity duration-500 group-hover:scale-105 transform" />
              <div className="absolute bottom-0 left-0 p-8 w-full">
                <div className="border-t border-gray-600 pt-6 flex justify-between items-end">
                  <div>
                    <h3 className="text-2xl font-serif mb-2">DragonHub CRM</h3>
                    <p className="text-gray-400 text-sm">SaaS • Automation • Sales</p>
                  </div>
                  <div className="w-10 h-10 rounded-full border border-gray-500 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-colors">
                    <ArrowUpRight size={18} />
                  </div>
                </div>
              </div>
            </div>

            {/* Venture 3 */}
            <div className="group relative aspect-[4/3] bg-gray-800 overflow-hidden cursor-pointer">
              <img src="/api/placeholder/800/602" alt="Success2Success" className="w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity duration-500 group-hover:scale-105 transform" />
              <div className="absolute bottom-0 left-0 p-8 w-full">
                <div className="border-t border-gray-600 pt-6 flex justify-between items-end">
                  <div>
                    <h3 className="text-2xl font-serif mb-2">Success2Success Int.</h3>
                    <p className="text-gray-400 text-sm">PR Agency • Publishing • Magazine</p>
                  </div>
                  <div className="w-10 h-10 rounded-full border border-gray-500 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-colors">
                    <ArrowUpRight size={18} />
                  </div>
                </div>
              </div>
            </div>

             {/* Venture 4 */}
             <div className="group relative aspect-[4/3] bg-gray-800 overflow-hidden cursor-pointer">
              <div className="absolute inset-0 flex items-center justify-center bg-gray-900">
                <span className="text-gray-700 font-serif text-4xl">Upcoming</span>
              </div>
              <div className="absolute bottom-0 left-0 p-8 w-full">
                <div className="border-t border-gray-600 pt-6 flex justify-between items-end">
                  <div>
                    <h3 className="text-2xl font-serif mb-2">Tax Automation AI</h3>
                    <p className="text-gray-400 text-sm">AI Software • US Market</p>
                  </div>
                  <div className="w-10 h-10 rounded-full border border-gray-500 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-colors">
                    <ArrowUpRight size={18} />
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Books Section */}
      <section id="books" className="py-24 container mx-auto px-6">
        <SectionTitle subtitle="Publications" title="Best Selling Books" />
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-12">
           <div className="bg-white p-8 border border-gray-200 rounded-xl hover:shadow-lg transition-all duration-300">
              <div className="h-64 bg-gray-100 mb-6 flex items-center justify-center rounded-lg">
                <BookOpen size={48} className="text-gray-300" />
              </div>
              <h3 className="text-2xl font-serif font-bold mb-2">Money Matters</h3>
              <p className="text-gray-600 text-sm mb-4">101 practical, research-based business ideas to reduce unemployment.</p>
              <a href="#" className="text-sm font-bold uppercase tracking-wide border-b border-black pb-1 hover:text-yellow-600 hover:border-yellow-600 transition-colors">Get Copy</a>
           </div>

           <div className="bg-white p-8 border border-gray-200 rounded-xl hover:shadow-lg transition-all duration-300">
              <div className="h-64 bg-gray-100 mb-6 flex items-center justify-center rounded-lg">
                <BookOpen size={48} className="text-gray-300" />
              </div>
              <h3 className="text-2xl font-serif font-bold mb-2">Let’s Start with an “E”</h3>
              <p className="text-gray-600 text-sm mb-4">A strategic guide for beginners stepping into entrepreneurship.</p>
              <a href="#" className="text-sm font-bold uppercase tracking-wide border-b border-black pb-1 hover:text-yellow-600 hover:border-yellow-600 transition-colors">Get Copy</a>
           </div>

           <div className="bg-black text-white p-8 border border-gray-800 rounded-xl hover:shadow-xl transition-all duration-300 relative overflow-hidden">
              <div className="absolute top-4 right-4 bg-yellow-500 text-black text-xs font-bold px-2 py-1 rounded">
                #1 Best Seller
              </div>
              <div className="h-64 bg-gray-800 mb-6 flex items-center justify-center rounded-lg">
                <BookOpen size={48} className="text-gray-600" />
              </div>
              <h3 className="text-2xl font-serif font-bold mb-2">Latest Release</h3>
              <p className="text-gray-400 text-sm mb-4">Achieved #1 Best Seller in 7 categories & featured on Times Square.</p>
              <a href="#" className="text-sm font-bold uppercase tracking-wide border-b border-white pb-1 hover:text-yellow-500 hover:border-yellow-500 transition-colors">View on Amazon</a>
           </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-gray-100">
        <div className="container mx-auto px-6">
          <SectionTitle subtitle="Testimonials" title="What Clients Say" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            <TestimonialCard 
              quote="Jawad made launching my podcast incredibly easy… he goes above and beyond."
              author="Jana Osta"
              role="TEDx Speaker"
            />
            <TestimonialCard 
              quote="Jawad is a visionary—his mission is life-changing for Bangladesh."
              author="Patrice Bisiot"
              role="Brand Strategist"
            />
            <TestimonialCard 
              quote="A dependable professional with deep insights… an excellent partner."
              author="Emmanouil Marakis"
              role="Business Partner"
            />
          </div>
        </div>
      </section>

      {/* CTA Footer */}
      <footer id="contact" className="bg-[#F4F4F0] pt-24 pb-12 border-t border-gray-200">
        <div className="container mx-auto px-6">
          
          <div className="bg-black text-white rounded-3xl p-12 md:p-20 text-center relative overflow-hidden mb-20">
             {/* Abstract circle decor */}
             <div className="absolute top-0 left-0 w-64 h-64 bg-gray-800 rounded-full mix-blend-screen opacity-30 -translate-x-1/2 -translate-y-1/2"></div>
             <div className="absolute bottom-0 right-0 w-96 h-96 bg-gray-800 rounded-full mix-blend-screen opacity-30 translate-x-1/3 translate-y-1/3"></div>

             <h2 className="text-4xl md:text-6xl lg:text-7xl font-serif mb-8 relative z-10">
               Let's Build Your <br/> <span className="text-yellow-500">Vision</span> Together.
             </h2>
             <p className="text-gray-400 max-w-2xl mx-auto mb-10 text-lg relative z-10">
               Whether you need a growth strategy, CRM solution, or a speaker for your next event, I am here to help you scale sustainably.
             </p>
             <Button className="bg-white text-black border-white hover:bg-yellow-500 hover:border-yellow-500 hover:text-black mx-auto relative z-10">
               Get In Touch
             </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 border-b border-gray-300 pb-12">
            <div className="md:col-span-2">
               <a href="#" className="text-3xl font-serif font-bold tracking-tighter block mb-6">
                JAWAD<span className="text-yellow-500">.</span>
              </a>
              <p className="text-gray-500 max-w-xs">
                Empowering entrepreneurs and youth globally through innovation, education, and strategic growth.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-6">Explore</h4>
              <ul className="space-y-4">
                <li><a href="#about" className="text-gray-600 hover:text-black">About</a></li>
                <li><a href="#services" className="text-gray-600 hover:text-black">Services</a></li>
                <li><a href="#ventures" className="text-gray-600 hover:text-black">Ventures</a></li>
                <li><a href="#books" className="text-gray-600 hover:text-black">Books</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-6">Connect</h4>
              <ul className="space-y-4">
                <li className="flex items-center gap-2 text-gray-600"><Linkedin size={18} /> LinkedIn</li>
                <li className="flex items-center gap-2 text-gray-600"><Twitter size={18} /> Twitter</li>
                <li className="flex items-center gap-2 text-gray-600"><Instagram size={18} /> Instagram</li>
                <li className="flex items-center gap-2 text-gray-600"><Facebook size={18} /> Facebook</li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
             <p>&copy; 2024 Jawad Araf Khan. All rights reserved.</p>
             <div className="flex gap-6">
                <a href="#" className="hover:text-black">Privacy Policy</a>
                <a href="#" className="hover:text-black">Terms of Service</a>
             </div>
          </div>

        </div>
      </footer>
    </div>
  );
}