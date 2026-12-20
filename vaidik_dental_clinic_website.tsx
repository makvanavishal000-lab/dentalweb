import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Phone, Mail, MapPin, Clock, Calendar, CheckCircle2, ArrowRight,
  ChevronDown, ChevronUp, Menu, X, ShieldCheck, Sparkles, Heart,
  Star, ArrowUp, Award, Stethoscope, Smile, Leaf, AlertCircle,
  Check, User, MessageSquare, Compass
} from 'lucide-react';

// ============================================================================
// GOOGLE FONTS & GLOBAL ORGANIC CSS INJECTION
// ============================================================================
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,400&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap');

    :root {
      --primary: #3B82F6;
      --primary-dark: #1E3A8A;
      --primary-light: #EFF6FF;
      --surface: #F8FAFC;
      --white: #FFFFFF;
      --text-main: #0F172A;
      --text-muted: #475569;
    }

    html {
      scroll-behavior: smooth;
      font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
      color: var(--text-main);
      background-color: var(--white);
    }

    body {
      margin: 0;
      padding: 0;
      overflow-x: hidden;
      background-color: #FFFFFF;
      padding-bottom: 68px; /* Space for sticky bottom bar */
    }

    h1, h2, h3, .font-serif-organic {
      font-family: 'Cormorant Garamond', Georgia, serif;
    }

    /* Scroll Fade-in Animation */
    .reveal-section {
      opacity: 0;
      transform: translateY(20px);
      transition: opacity 0.65s cubic-bezier(0.22, 1, 0.36, 1), transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
    }
    .reveal-section.is-visible {
      opacity: 1;
      transform: translateY(0);
    }

    /* Organic Soft Blobs */
    .organic-blob {
      border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%;
    }

    /* Custom subtle scrollbar */
    ::-webkit-scrollbar {
      width: 8px;
    }
    ::-webkit-scrollbar-track {
      background: #F1F5F9;
    }
    ::-webkit-scrollbar-thumb {
      background: #93C5FD;
      border-radius: 9999px;
    }
    ::-webkit-scrollbar-thumb:hover {
      background: #3B82F6;
    }
  `}</style>
);

// ============================================================================
// MOCK DATA (Zero Lorem Ipsum - Realistic Dental Clinic Content)
// ============================================================================
const CLINIC_INFO = {
  name: 'Vaidik Dental Clinic',
  tagline: 'Come for the care, stay for the comfort.',
  phone: '+91 98250 41289',
  email: 'care@vaidikdental.in',
  address: '2nd Floor, Serenity Wellness Arcade, University Road, Ahmedabad, Gujarat 380009',
  hours: [
    { days: 'Mon – Fri', time: '9:30 AM – 7:30 PM' },
    { days: 'Saturday', time: '9:30 AM – 5:00 PM' },
    { days: 'Sunday', time: 'By Prior Appointment' },
  ],
};

const SERVICES_CATEGORIES = [
  {
    category: 'Cosmetic & Smile Design',
    description: 'Artistic enhancements tailored to your facial harmony and natural tooth translucency.',
    items: [
      {
        id: 'smile-makeover',
        name: 'Complete Smile Makeover',
        price: '₹45,000 – ₹1,80,000',
        duration: '2 – 4 Visits',
        desc: 'A bespoke combination of digital smile design (DSD), gum contouring, whitening, and ultra-thin ceramic restorations.',
        highlights: ['3D Digital Preview before starting', 'Custom shade matching', 'Minimally invasive prep'],
      },
      {
        id: 'teeth-whitening',
        name: 'Spa LED Teeth Whitening',
        price: '₹9,500 – ₹16,000',
        duration: '60 Minutes',
        desc: 'Desensitizing botanical-infused whitening gel activated by cool blue LED light for up to 6–8 shades brighter in one calm visit.',
        highlights: ['Zero post-op zingers formula', 'Enamel-safe pH balanced gel', 'Take-home touch-up tray'],
      },
      {
        id: 'veneers',
        name: 'Porcelain Veneers (Per Tooth)',
        price: '₹18,000 – ₹28,000',
        duration: '2 Visits (7 Days)',
        desc: 'Hand-layered E.max ceramic shells that seamlessly conceal chips, gaps, discoloration, and minor misalignments.',
        highlights: ['Stain-resistant lifelike glaze', 'Ultra-thin 0.3mm craft', '10+ year longevity'],
      },
    ],
  },
  {
    category: 'Restorative & Implants',
    description: 'Biocompatible precision solutions to restore effortless chewing and lifelong confidence.',
    items: [
      {
        id: 'implants',
        name: 'Swiss/German Dental Implants',
        price: '₹32,000 – ₹58,000',
        duration: '1 – 2 Phases',
        desc: 'Guided titanium or zirconia implants placed via 3D CBCT planning for keyhole comfort and rapid natural healing.',
        highlights: ['Lifetime manufacturer warranty', 'Computer-guided placement', 'Zirconia crown included'],
      },
      {
        id: 'crowns',
        name: 'Metal-Free Zirconia Crowns',
        price: '₹8,500 – ₹15,000',
        duration: '2 Visits',
        desc: 'Precision CAD/CAM milled crowns with no dark gum lines and superior flexural strength.',
        highlights: ['Digital optical impressions', 'Biocompatible margins', 'Natural light reflection'],
      },
    ],
  },
  {
    category: 'Orthodontics & Alignment',
    description: 'Discreet, comfortable pathways to a balanced bite without traditional metal brackets.',
    items: [
      {
        id: 'clear-aligners',
        name: 'Custom Clear Aligners',
        price: '₹75,000 – ₹1,65,000',
        duration: '6 – 14 Months',
        desc: 'Removable, crystal-clear BPA-free trays engineered from your 3D iTero scan to gently guide teeth into alignment.',
        highlights: ['Virtually invisible wear', 'Fewer clinic check-ins', 'Includes post-care retainers'],
      },
    ],
  },
  {
    category: 'Diagnostics & Preventive Care',
    description: 'Foundation wellness combining low-radiation digital insight with gentle spa hygiene.',
    items: [
      {
        id: 'digital-diagnostics',
        name: '3D Digital Scan & Wellness Check',
        price: '₹1,200',
        duration: '40 Minutes',
        desc: 'Comprehensive oral cancer screening, intraoral camera tour, digital RVG X-rays, and personalized care roadmap.',
        highlights: ['No messy putty impressions', 'Transparent written timeline', 'Same-day consultation'],
      },
      {
        id: 'airflow-cleaning',
        name: 'Guided Biofilm Airflow Spa Cleaning',
        price: '₹2,500 – ₹4,000',
        duration: '45 Minutes',
        desc: 'Warm water erythritol powder polishing that gently lifts plaque and coffee stains without harsh metallic scraping.',
        highlights: ['Warm water sensitivity relief', 'Safe around veneers & implants', 'Aromatherapy towel finish'],
      },
    ],
  },
];

const DOCTORS = [
  {
    name: 'Dr. Ananya Deshmukh',
    role: 'Founder & Lead Cosmetic Dentist',
    credentials: 'BDS, MDS (Prosthodontics & Smile Design)',
    exp: '14+ Years Experience',
    bio: 'Known for her calm chairside manner and eye for facial proportion, Dr. Ananya pioneered Vaidik’s spa-inspired slow dentistry model so patients never feel rushed.',
    image: 'https://picsum.photos/seed/vaidikdoc1/500/560',
  },
  {
    name: 'Dr. Rohan Kulkarni',
    role: 'Senior Implantologist & Oral Surgeon',
    credentials: 'BDS, MDS (Oral & Maxillofacial Surgery), Fellow ICOI',
    exp: '12+ Years Experience',
    bio: 'Specializing in minimally invasive 3D guided implants and painless extractions, Dr. Rohan brings surgical precision with gentle conscious-comfort techniques.',
    image: 'https://picsum.photos/seed/vaidikdoc2/500/560',
  },
  {
    name: 'Dr. Meera Patel',
    role: 'Orthodontist & Clear Aligner Specialist',
    credentials: 'BDS, MDS (Orthodontics & Dentofacial Orthopedics)',
    exp: '9+ Years Experience',
    bio: 'A certified diamond provider for digital clear aligners, Dr. Meera crafts predictable bite-correction plans for busy professionals, teens, and brides-to-be.',
    image: 'https://picsum.photos/seed/vaidikdoc3/500/560',
  },
];

const FAQS = [
  {
    q: 'How does Vaidik Dental Clinic create a calm, spa-like experience?',
    a: 'Every appointment is paced generously with zero double-booking. Enjoy noise-canceling headphones, soft botanical lighting, warm lavender towels, ergonomic memory-foam chairs, and unhurried explanations before any step begins.',
  },
  {
    q: 'Are your sterilization and infection-control protocols hospital-grade?',
    a: 'Yes. We follow a strict 7-step European Class-B autoclave sterilization cycle. All handpieces and instruments are individually pouched, heat-sealed, and opened right in front of you. Treatment suites undergo HEPA air purification between patients.',
  },
  {
    q: 'Will my teeth whitening or dental implant procedure be painful?',
    a: 'Patient comfort is our hallmark. We use numbing gels before local anesthesia, warm-water Airflow hygiene tools, desensitizing LED whitening formulas, and 3D keyhole surgical guides to ensure virtually painless procedures and smooth recovery.',
  },
  {
    q: 'How transparent are your treatment timelines and pricing?',
    a: 'After your initial digital diagnostic scan, you receive a written Care Roadmap detailing exact visit counts, healing intervals, and all-inclusive fee ranges—with zero hidden surprise charges.',
  },
  {
    q: 'Do you offer aftercare support once my treatment is complete?',
    a: 'Absolutely. Every smile makeover, aligner, or implant patient receives a dedicated WhatsApp care check-in at 24 hours, 7 days, and 6 months, plus custom maintenance guides to protect your investment for years.',
  },
];

const TESTIMONIALS = [
  {
    name: 'Priya & Siddharth Shah',
    treatment: 'Smile Makeover & Aligners',
    quote: 'I used to dread dental clinics, yet Vaidik genuinely feels like a serene wellness studio. Dr. Ananya walked us through our 3D smile preview calmly—the results look completely natural.',
  },
  {
    name: 'Vikramaditya Mehta',
    treatment: 'Guided Dental Implant',
    quote: 'The 3D CBCT scan made my implant placement astonishingly quick and comfortable. I was back to my routine the next morning with clear aftercare instructions and a follow-up call.',
  },
  {
    name: 'Neha Joshi',
    treatment: 'Spa LED Whitening',
    quote: 'Zero sensitivity and five shades brighter in one relaxing hour. From the herbal tea at reception to the gentle warm-water cleaning, every tiny detail feels thoughtful.',
  },
];

// ============================================================================
// UTILITY COMPONENTS: Scroll Reveal & Inline Social SVG Icons
// ============================================================================
const Reveal = ({ children, className = '', delay = 0 }) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.12 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`reveal-section ${visible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </div>
  );
};

const SocialIcons = ({ size = 18, className = 'text-slate-500 hover:text-blue-600' }) => (
  <div className="flex items-center gap-3">
    <a href="#instagram" onClick={(e) => e.preventDefault()} aria-label="Instagram" className={`p-2 rounded-full bg-blue-50/70 transition-all hover:bg-blue-100 ${className}`}>
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    </a>
    <a href="#facebook" onClick={(e) => e.preventDefault()} aria-label="Facebook" className={`p-2 rounded-full bg-blue-50/70 transition-all hover:bg-blue-100 ${className}`}>
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    </a>
    <a href="#linkedin" onClick={(e) => e.preventDefault()} aria-label="LinkedIn" className={`p-2 rounded-full bg-blue-50/70 transition-all hover:bg-blue-100 ${className}`}>
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    </a>
    <a href="#youtube" onClick={(e) => e.preventDefault()} aria-label="YouTube" className={`p-2 rounded-full bg-blue-50/70 transition-all hover:bg-blue-100 ${className}`}>
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
        <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
      </svg>
    </a>
  </div>
);

// ============================================================================
// INTERACTIVE HTML5 CANVAS PARTICLE HERO BACKGROUND
// ============================================================================
const ParticleCanvas = () => {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: -1000, y: -1000 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const particleCount = Math.min(48, Math.floor((canvas.width * canvas.height) / 16000));
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 14 + 5,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      alpha: Math.random() * 0.22 + 0.08,
      color: Math.random() > 0.35 ? '59, 130, 246' : '147, 197, 253',
    }));

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };
    const handleMouseLeave = () => {
      mouseRef.current = { x: -1000, y: -1000 };
    };

    window.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Gentle soft gradient base
      const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      grad.addColorStop(0, '#FFFFFF');
      grad.addColorStop(0.55, '#F0F7FF');
      grad.addColorStop(1, '#E0EEFF');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Update & draw organic bubbles
      particles.forEach((p, i) => {
        // Subtle mouse repulsion/attraction
        const dx = p.x - mouseRef.current.x;
        const dy = p.y - mouseRef.current.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 140 && dist > 0) {
          const force = (140 - dist) / 140;
          p.x += (dx / dist) * force * 1.4;
          p.y += (dy / dist) * force * 1.4;
        }

        p.x += p.vx;
        p.y += p.vy;

        if (p.x < -p.r) p.x = canvas.width + p.r;
        if (p.x > canvas.width + p.r) p.x = -p.r;
        if (p.y < -p.r) p.y = canvas.height + p.r;
        if (p.y > canvas.height + p.r) p.y = -p.r;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, ${p.alpha})`;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(p.x - p.r * 0.3, p.y - p.r * 0.3, p.r * 0.25, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${p.alpha * 1.8})`;
        ctx.fill();

        // Connect nearby particles softly
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const lx = p.x - p2.x;
          const ly = p.y - p2.y;
          const ldist = Math.sqrt(lx * lx + ly * ly);
          if (ldist < 120) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(59, 130, 246, ${(1 - ldist / 120) * 0.08})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      });

      animId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />;
};

// ============================================================================
// REUSABLE FAQ ACCORDION
// ============================================================================
const FaqAccordion = ({ items = FAQS }) => {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div
            key={idx}
            className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
              isOpen ? 'border-blue-200 bg-blue-50/40 shadow-sm' : 'border-slate-200/80 bg-white hover:border-blue-200'
            }`}
          >
            <button
              onClick={() => setOpenIdx(isOpen ? -1 : idx)}
              className="w-full flex items-center justify-between text-left px-5 py-4 focus:outline-none"
            >
              <span className={`font-semibold text-sm sm:text-base pr-4 ${isOpen ? 'text-blue-900' : 'text-slate-800'}`}>
                {item.q}
              </span>
              <span className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-colors ${isOpen ? 'bg-blue-500 text-white' : 'bg-blue-50 text-blue-600'}`}>
                {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </span>
            </button>
            <div
              className={`grid transition-all duration-300 ease-in-out ${
                isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden">
                <p className="px-5 pb-4 text-sm leading-relaxed text-slate-600 border-t border-blue-100/60 pt-3">
                  {item.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

// ============================================================================
// PAGE 1: HOME
// ============================================================================
const HomePage = ({ navigate }) => {
  return (
    <div>
      {/* Interactive Canvas Hero */}
      <section className="relative pt-24 pb-14 sm:pt-28 sm:pb-16 overflow-hidden border-b border-blue-100/60">
        <ParticleCanvas />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-blue-200/80 shadow-sm text-xs font-semibold text-blue-700">
                <Leaf size={14} className="text-blue-500" />
                <span>Calm, Spa-Like Dentistry • Ahmedabad</span>
              </div>
              <h1 className="font-serif-organic text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 leading-[1.08] tracking-tight">
                Come for the care,<br />
                <span className="text-blue-600 italic font-medium">stay for the comfort.</span>
              </h1>
              <p className="text-base sm:text-lg text-slate-600 max-w-xl leading-relaxed">
                Vaidik Dental Clinic blends clinical precision with a serene sanctuary. From bespoke smile makeovers and clear aligners to guided implants, every visit is paced calmly around your goals.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  onClick={() => navigate('booking')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-blue-500 text-white font-semibold text-sm shadow-md shadow-blue-500/25 hover:bg-blue-600 hover:-translate-y-0.5 transition-all"
                >
                  <Calendar size={17} />
                  Book a Consultation
                </button>
                <button
                  onClick={() => navigate('services')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-blue-900 border border-blue-200 font-semibold text-sm hover:bg-blue-50 transition-all"
                >
                  Explore Menu & Pricing
                  <ArrowRight size={16} />
                </button>
              </div>
              <div className="flex flex-wrap items-center gap-5 pt-3 text-xs font-medium text-slate-600">
                <span className="flex items-center gap-1.5"><ShieldCheck size={16} className="text-blue-500" /> Class-B Sterilization</span>
                <span className="flex items-center gap-1.5"><Sparkles size={16} className="text-blue-500" /> 3D Digital Diagnostics</span>
                <span className="flex items-center gap-1.5"><Star size={16} className="text-amber-400 fill-amber-400" /> 4.9/5 Patient Rating</span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="absolute -inset-3 bg-blue-200/40 organic-blob blur-xl" />
                <div className="relative rounded-3xl overflow-hidden shadow-xl border-4 border-white bg-white">
                  <img
                    src="https://picsum.photos/seed/vaidikhero/700/620"
                    alt="Serene spa-like dental clinic interior"
                    className="w-full h-72 sm:h-80 lg:h-[360px] object-cover"
                  />
                  <div className="absolute bottom-3 left-3 right-3 bg-white/95 backdrop-blur-sm rounded-2xl p-3.5 shadow-md flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold text-blue-600 uppercase tracking-wider">Transparent Care</p>
                      <p className="text-sm font-semibold text-slate-800">Digital Smile Preview Included</p>
                    </div>
                    <button
                      onClick={() => navigate('booking')}
                      className="w-9 h-9 rounded-full bg-blue-500 text-white flex items-center justify-center hover:bg-blue-600 transition-colors"
                    >
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Compact Stats Bar */}
      <Reveal className="bg-blue-900 text-white py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-5 text-center">
          {[
            { num: '8,500+', label: 'Happy Smiles Crafted' },
            { num: '14+ Yrs', label: 'Clinical Excellence' },
            { num: '99.4%', label: 'Implant Success Rate' },
            { num: '7-Step', label: 'Sterilization Protocol' },
          ].map((stat, i) => (
            <div key={i}>
              <p className="font-serif-organic text-2xl sm:text-3xl font-bold text-white">{stat.num}</p>
              <p className="text-xs sm:text-sm text-blue-200 mt-0.5">{stat.label}</p>
            </div>
          ))}
        </div>
      </Reveal>

      {/* Featured Treatments (Compact Grid) */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between mb-7 gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-blue-600">Signature Specialties</p>
              <h2 className="font-serif-organic text-3xl sm:text-4xl font-bold text-slate-900 mt-1">
                Thoughtful Treatments, Gentle Pace
              </h2>
            </div>
            <button onClick={() => navigate('services')} className="text-sm font-semibold text-blue-600 hover:text-blue-800 inline-flex items-center gap-1">
              View Full Menu <ArrowRight size={15} />
            </button>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { title: 'Smile Makeovers', price: 'From ₹45,000', desc: 'Digital Smile Design tailored to your facial symmetry for effortless radiance.', icon: Sparkles },
              { title: 'Spa Teeth Whitening', price: 'From ₹9,500', desc: 'Cool LED botanical gel treatment lifting up to 8 shades with zero sensitivity.', icon: Smile },
              { title: 'Porcelain Veneers', price: 'From ₹18,000', desc: 'Ultra-thin hand-crafted ceramic shells with natural translucency and durability.', icon: Award },
              { title: 'Dental Implants', price: 'From ₹32,000', desc: '3D CBCT computer-guided Swiss/German implants for keyhole comfort.', icon: ShieldCheck },
              { title: 'Clear Aligners', price: 'From ₹75,000', desc: 'Crystal-clear removable aligners mapped with precision iTero scanning.', icon: CheckCircle2 },
              { title: 'Digital Diagnostics', price: '₹1,200 Consult', desc: 'Low-radiation imaging, intraoral tour, and a transparent written care roadmap.', icon: Stethoscope },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={idx} delay={idx * 60}>
                  <div className="h-full p-5 rounded-2xl bg-slate-50/70 border border-slate-200/70 hover:border-blue-300 hover:bg-blue-50/40 hover:shadow-md transition-all group flex flex-col">
                    <div className="flex items-start justify-between mb-3">
                      <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center group-hover:bg-blue-500 group-hover:text-white transition-colors">
                        <Icon size={20} />
                      </div>
                      <span className="text-xs font-semibold text-blue-700 bg-white px-2.5 py-1 rounded-full border border-blue-100">
                        {item.price}
                      </span>
                    </div>
                    <h3 className="font-serif-organic text-2xl font-bold text-slate-900 mb-1.5">{item.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed flex-grow">{item.desc}</p>
                    <button
                      onClick={() => navigate('booking')}
                      className="mt-4 text-xs font-semibold text-blue-600 hover:text-blue-800 inline-flex items-center gap-1"
                    >
                      Book Visit <ArrowRight size={13} />
                    </button>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-12 bg-blue-50/50 border-y border-blue-100/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-2xl mx-auto mb-7">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-600">Patient Stories</p>
            <h2 className="font-serif-organic text-3xl sm:text-4xl font-bold text-slate-900 mt-1">
              Comfort You Can Feel
            </h2>
          </Reveal>
          <div className="grid md:grid-cols-3 gap-5">
            {TESTIMONIALS.map((t, idx) => (
              <Reveal key={idx} delay={idx * 80}>
                <div className="h-full bg-white p-5 rounded-2xl border border-blue-100 shadow-sm flex flex-col justify-between">
                  <div>
                    <div className="flex gap-1 mb-3">
                      {[...Array(5)].map((_, s) => (
                        <Star key={s} size={14} className="text-amber-400 fill-amber-400" />
                      ))}
                    </div>
                    <p className="text-sm text-slate-700 leading-relaxed italic">"{t.quote}"</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-100">
                    <p className="font-semibold text-sm text-slate-900">{t.name}</p>
                    <p className="text-xs text-blue-600">{t.treatment}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center mb-7">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-600">Quick Answers</p>
            <h2 className="font-serif-organic text-3xl sm:text-4xl font-bold text-slate-900 mt-1">
              Frequently Asked Questions
            </h2>
          </Reveal>
          <Reveal>
            <FaqAccordion items={FAQS.slice(0, 4)} />
            <div className="text-center mt-5">
              <button onClick={() => navigate('care')} className="text-sm font-semibold text-blue-600 hover:text-blue-800 inline-flex items-center gap-1">
                View Full Patient Care & FAQ <ArrowRight size={15} />
              </button>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

// ============================================================================
// PAGE 2: SERVICES MENU
// ============================================================================
const ServicesPage = ({ navigate }) => {
  const [activeCat, setActiveCat] = useState('All');
  const categories = ['All', ...SERVICES_CATEGORIES.map((c) => c.category)];

  const filtered = activeCat === 'All'
    ? SERVICES_CATEGORIES
    : SERVICES_CATEGORIES.filter((c) => c.category === activeCat);

  return (
    <div className="pt-24 pb-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-8">
          <span className="inline-block px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold mb-2">
            Transparent Dental Menu
          </span>
          <h1 className="font-serif-organic text-4xl sm:text-5xl font-bold text-slate-900">
            Treatments & Clear Pricing
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-2">
            Every plan begins with digital diagnostics and a written timeline—so you always know what to expect before we begin.
          </p>
        </Reveal>

        {/* Filter Pills */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCat(cat)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${
                activeCat === cat
                  ? 'bg-blue-500 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-700 hover:bg-blue-50 hover:text-blue-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu Categories */}
        <div className="space-y-8">
          {filtered.map((group, gIdx) => (
            <Reveal key={gIdx} className="bg-slate-50/70 rounded-3xl p-5 sm:p-7 border border-slate-200/70">
              <div className="mb-5 pb-3 border-b border-blue-100">
                <h2 className="font-serif-organic text-2xl sm:text-3xl font-bold text-blue-900">{group.category}</h2>
                <p className="text-sm text-slate-600 mt-0.5">{group.description}</p>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                {group.items.map((item) => (
                  <div key={item.id} className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm hover:border-blue-300 transition-all flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <h3 className="font-semibold text-base text-slate-900">{item.name}</h3>
                        <span className="text-xs font-medium text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md whitespace-nowrap">
                          {item.duration}
                        </span>
                      </div>
                      <p className="text-lg font-bold text-blue-600 mb-2">{item.price}</p>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-3">{item.desc}</p>
                      <ul className="space-y-1.5 mb-4">
                        {item.highlights.map((h, i) => (
                          <li key={i} className="flex items-center gap-2 text-xs text-slate-700">
                            <Check size={14} className="text-blue-500 flex-shrink-0" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <button
                      onClick={() => navigate('booking')}
                      className="w-full py-2.5 rounded-xl bg-blue-50 text-blue-700 font-semibold text-xs hover:bg-blue-500 hover:text-white transition-colors"
                    >
                      Book This Treatment
                    </button>
                  </div>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// PAGE 3: ABOUT US
// ============================================================================
const AboutPage = ({ navigate }) => {
  return (
    <div className="pt-24 pb-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Philosophy */}
        <Reveal className="grid lg:grid-cols-2 gap-8 items-center">
          <div className="space-y-4">
            <span className="inline-block px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold">
              Our Sanctuary & Philosophy
            </span>
            <h1 className="font-serif-organic text-4xl sm:text-5xl font-bold text-slate-900 leading-tight">
              Dentistry Designed Around Serenity
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Founded in Ahmedabad, Vaidik Dental Clinic was created to reimagine the clinical visit. We replaced harsh fluorescent lights and rushed schedules with warm natural textures, unhurried conversations, and digital precision.
            </p>
            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-100">
                <ShieldCheck className="text-blue-600 mb-2" size={22} />
                <h3 className="font-semibold text-sm text-slate-900">Class-B Sterilization</h3>
                <p className="text-xs text-slate-600 mt-1">7-step European autoclave hygiene with individually sealed kits.</p>
              </div>
              <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-100">
                <Heart className="text-blue-600 mb-2" size={22} />
                <h3 className="font-semibold text-sm text-slate-900">Spa Comfort Pacing</h3>
                <p className="text-xs text-slate-600 mt-1">Ergonomic chairs, botanical aromatherapy & zero double-booking.</p>
              </div>
            </div>
          </div>
          <div className="rounded-3xl overflow-hidden shadow-lg border-4 border-blue-50">
            <img
              src="https://picsum.photos/seed/vaidikclinic/700/520"
              alt="Vaidik Dental Clinic lounge"
              className="w-full h-72 sm:h-96 object-cover"
            />
          </div>
        </Reveal>

        {/* Team Section */}
        <section>
          <Reveal className="text-center max-w-xl mx-auto mb-7">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-600">Meet the Specialists</p>
            <h2 className="font-serif-organic text-3xl sm:text-4xl font-bold text-slate-900 mt-1">
              Experienced, Gentle Hands
            </h2>
          </Reveal>
          <div className="grid md:grid-cols-3 gap-6">
            {DOCTORS.map((doc, i) => (
              <Reveal key={i} delay={i * 70}>
                <div className="rounded-3xl overflow-hidden border border-slate-200 bg-white shadow-sm hover:shadow-md transition-all">
                  <img src={doc.image} alt={doc.name} className="w-full h-64 object-cover object-top" />
                  <div className="p-5">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-blue-600">{doc.exp}</span>
                    <h3 className="font-serif-organic text-2xl font-bold text-slate-900 mt-0.5">{doc.name}</h3>
                    <p className="text-xs font-semibold text-slate-700">{doc.role}</p>
                    <p className="text-xs text-slate-500 mt-0.5 mb-3">{doc.credentials}</p>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{doc.bio}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* CTA Banner */}
        <Reveal className="rounded-3xl bg-gradient-to-r from-blue-600 to-blue-800 p-7 sm:p-10 text-white text-center shadow-lg">
          <h2 className="font-serif-organic text-3xl sm:text-4xl font-bold mb-2">Experience the Vaidik Difference</h2>
          <p className="text-sm text-blue-100 max-w-lg mx-auto mb-5">Schedule a calm, no-pressure diagnostic consultation and meet our specialists in person.</p>
          <button
            onClick={() => navigate('booking')}
            className="px-6 py-3 rounded-full bg-white text-blue-900 font-semibold text-sm hover:bg-blue-50 transition-all shadow"
          >
            Book Your Sanctuary Visit
          </button>
        </Reveal>
      </div>
    </div>
  );
};

// ============================================================================
// PAGE 4: BOOK APPOINTMENT
// ============================================================================
const BookingPage = () => {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    treatment: 'Complete Smile Makeover',
    doctor: 'Any Available Specialist',
    date: '',
    time: '10:30 AM',
    notes: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const timeSlots = ['09:30 AM', '10:30 AM', '12:00 PM', '02:30 PM', '04:00 PM', '05:30 PM', '06:30 PM'];

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = 'Please enter your full name.';
    if (!/^[0-9+\-\s]{8,15}$/.test(form.phone.trim())) newErrors.phone = 'Enter a valid phone number.';
    if (form.email && !/\S+@\S+\.\S+/.test(form.email)) newErrors.email = 'Enter a valid email address.';
    if (!form.date) newErrors.date = 'Please choose a preferred date.';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="pt-28 pb-16 px-4 max-w-2xl mx-auto text-center">
        <div className="bg-blue-50/70 border border-blue-200 rounded-3xl p-8 sm:p-10 shadow-sm">
          <div className="w-16 h-16 rounded-full bg-blue-500 text-white flex items-center justify-center mx-auto mb-4 shadow-md">
            <CheckCircle2 size={32} />
          </div>
          <h1 className="font-serif-organic text-3xl sm:text-4xl font-bold text-slate-900 mb-2">
            Appointment Request Confirmed
          </h1>
          <p className="text-sm text-slate-600 mb-6">
            Thank you, <span className="font-semibold text-slate-900">{form.name}</span>. Our patient coordinator will call you shortly at <span className="font-semibold">{form.phone}</span> to finalize your calm visit.
          </p>
          <div className="bg-white rounded-2xl p-5 text-left text-sm space-y-2 border border-blue-100 mb-6">
            <div className="flex justify-between"><span className="text-slate-500">Treatment:</span><span className="font-semibold text-slate-800">{form.treatment}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Specialist:</span><span className="font-semibold text-slate-800">{form.doctor}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Preferred Date:</span><span className="font-semibold text-slate-800">{form.date}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Time Slot:</span><span className="font-semibold text-blue-600">{form.time}</span></div>
          </div>
          <button
            onClick={() => { setSubmitted(false); setForm({ ...form, notes: '' }); }}
            className="px-6 py-2.5 rounded-full bg-blue-500 text-white text-sm font-semibold hover:bg-blue-600 transition-colors"
          >
            Book Another Appointment
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-12 bg-slate-50/50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center mb-7">
          <span className="inline-block px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold mb-2">
            Online Scheduling
          </span>
          <h1 className="font-serif-organic text-4xl sm:text-5xl font-bold text-slate-900">
            Book Your Sanctuary Visit
          </h1>
          <p className="text-sm text-slate-600 mt-1">Select your treatment, preferred specialist, and a comfortable time slot.</p>
        </Reveal>

        <Reveal className="bg-white rounded-3xl border border-slate-200 shadow-sm p-5 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Full Name *</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g., Aarav Sharma"
                  className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 ${errors.name ? 'border-red-400' : 'border-slate-200'}`}
                />
                {errors.name && <p className="text-xs text-red-500 mt-1 flex items-center gap-1"><AlertCircle size={12} />{errors.name}</p>}
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Phone Number *</label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+91 98250 XXXXX"
                  className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 ${errors.phone ? 'border-red-400' : 'border-slate-200'}`}
                />
                {errors.phone && <p className="text-xs text-red-500 mt-1 flex items-center gap-1"><AlertCircle size={12} />{errors.phone}</p>}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Treatment Interest</label>
                <select
                  value={form.treatment}
                  onChange={(e) => setForm({ ...form, treatment: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                >
                  <option>Complete Smile Makeover</option>
                  <option>Spa LED Teeth Whitening</option>
                  <option>Porcelain Veneers</option>
                  <option>Dental Implants</option>
                  <option>Clear Aligners</option>
                  <option>3D Digital Scan & Checkup</option>
                  <option>Airflow Spa Cleaning</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Doctor Preference</label>
                <select
                  value={form.doctor}
                  onChange={(e) => setForm({ ...form, doctor: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                >
                  <option>Any Available Specialist</option>
                  {DOCTORS.map((d) => (
                    <option key={d.name}>{d.name}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Preferred Date *</label>
                <input
                  type="date"
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 ${errors.date ? 'border-red-400' : 'border-slate-200'}`}
                />
                {errors.date && <p className="text-xs text-red-500 mt-1 flex items-center gap-1"><AlertCircle size={12} />{errors.date}</p>}
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Email (Optional)</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 ${errors.email ? 'border-red-400' : 'border-slate-200'}`}
                />
                {errors.email && <p className="text-xs text-red-500 mt-1 flex items-center gap-1"><AlertCircle size={12} />{errors.email}</p>}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-2">Preferred Time Slot</label>
              <div className="flex flex-wrap gap-2">
                {timeSlots.map((slot) => (
                  <button
                    type="button"
                    key={slot}
                    onClick={() => setForm({ ...form, time: slot })}
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all ${
                      form.time === slot
                        ? 'bg-blue-500 text-white border-blue-500 shadow-sm'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-blue-300'
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Comfort Preferences / Notes</label>
              <textarea
                rows={3}
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                placeholder="Let us know if you have dental anxiety, sensitivity, or specific smile goals..."
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-full bg-blue-500 text-white font-semibold text-sm shadow-md shadow-blue-500/25 hover:bg-blue-600 transition-all"
            >
              Confirm Appointment Request
            </button>
          </form>
        </Reveal>
      </div>
    </div>
  );
};

// ============================================================================
// PAGE 5: PATIENT CARE & FAQ
// ============================================================================
const CarePage = ({ navigate }) => {
  return (
    <div className="pt-24 pb-12 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <Reveal className="text-center max-w-2xl mx-auto">
          <span className="inline-block px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold mb-2">
            Transparent Timelines & Aftercare
          </span>
          <h1 className="font-serif-organic text-4xl sm:text-5xl font-bold text-slate-900">
            Patient Care & FAQ
          </h1>
          <p className="text-sm text-slate-600 mt-2">Everything you need to know before, during, and after your visit at Vaidik Dental Clinic.</p>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-5">
          <Reveal className="p-6 rounded-3xl bg-blue-50/50 border border-blue-100">
            <h2 className="font-serif-organic text-2xl font-bold text-blue-900 mb-3">Before Your Visit</h2>
            <ul className="space-y-2.5 text-sm text-slate-700">
              <li className="flex gap-2.5"><CheckCircle2 size={17} className="text-blue-500 flex-shrink-0 mt-0.5" /> Arrive 10 minutes early to enjoy herbal tea in our calm lounge.</li>
              <li className="flex gap-2.5"><CheckCircle2 size={17} className="text-blue-500 flex-shrink-0 mt-0.5" /> Bring any recent dental X-rays or medication lists if available.</li>
              <li className="flex gap-2.5"><CheckCircle2 size={17} className="text-blue-500 flex-shrink-0 mt-0.5" /> Eat a light meal prior to numbing or whitening appointments.</li>
            </ul>
          </Reveal>
          <Reveal className="p-6 rounded-3xl bg-slate-50 border border-slate-200">
            <h2 className="font-serif-organic text-2xl font-bold text-slate-900 mb-3">Aftercare Support</h2>
            <ul className="space-y-2.5 text-sm text-slate-700">
              <li className="flex gap-2.5"><CheckCircle2 size={17} className="text-blue-500 flex-shrink-0 mt-0.5" /> For whitening, stick to a "white diet" (no coffee/turmeric) for 48 hours.</li>
              <li className="flex gap-2.5"><CheckCircle2 size={17} className="text-blue-500 flex-shrink-0 mt-0.5" /> Soft, cool foods are recommended for 24 hours after implant placement.</li>
              <li className="flex gap-2.5"><CheckCircle2 size={17} className="text-blue-500 flex-shrink-0 mt-0.5" /> Dedicated WhatsApp follow-ups at 24 hrs and 7 days post-treatment.</li>
            </ul>
          </Reveal>
        </div>

        <Reveal>
          <h2 className="font-serif-organic text-3xl font-bold text-slate-900 mb-4 text-center">Common Questions</h2>
          <FaqAccordion items={FAQS} />
        </Reveal>

        <Reveal className="text-center pt-2">
          <button onClick={() => navigate('contact')} className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-blue-50 text-blue-700 font-semibold text-sm hover:bg-blue-100 transition-colors">
            Still have a question? Message our team <ArrowRight size={15} />
          </button>
        </Reveal>
      </div>
    </div>
  );
};

// ============================================================================
// PAGE 6: CONTACT
// ============================================================================
const ContactPage = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [err, setErr] = useState('');
  const [sent, setSent] = useState(false);

  const handleSend = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.includes('@') || !form.message.trim()) {
      setErr('Please fill in your name, a valid email, and your message.');
      return;
    }
    setErr('');
    setSent(true);
  };

  return (
    <div className="pt-24 pb-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-xl mx-auto mb-8">
          <span className="inline-block px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold mb-2">Get In Touch</span>
          <h1 className="font-serif-organic text-4xl sm:text-5xl font-bold text-slate-900">Contact Vaidik Dental</h1>
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-7">
          {/* Info & Map Card */}
          <Reveal className="lg:col-span-5 space-y-5">
            <div className="bg-blue-50/60 border border-blue-100 rounded-3xl p-6 space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="text-blue-600 flex-shrink-0 mt-1" size={20} />
                <div>
                  <h3 className="font-semibold text-sm text-slate-900">Clinic Location</h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-0.5">{CLINIC_INFO.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="text-blue-600 flex-shrink-0 mt-0.5" size={20} />
                <div>
                  <h3 className="font-semibold text-sm text-slate-900">Call / WhatsApp</h3>
                  <p className="text-xs sm:text-sm text-slate-600">{CLINIC_INFO.phone}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="text-blue-600 flex-shrink-0 mt-0.5" size={20} />
                <div>
                  <h3 className="font-semibold text-sm text-slate-900">Email</h3>
                  <p className="text-xs sm:text-sm text-slate-600">{CLINIC_INFO.email}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="text-blue-600 flex-shrink-0 mt-0.5" size={20} />
                <div className="w-full">
                  <h3 className="font-semibold text-sm text-slate-900 mb-1">Hours</h3>
                  {CLINIC_INFO.hours.map((h, i) => (
                    <div key={i} className="flex justify-between text-xs text-slate-600">
                      <span>{h.days}</span>
                      <span className="font-medium text-slate-800">{h.time}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="pt-2 border-t border-blue-100">
                <p className="text-xs font-semibold text-slate-700 mb-2">Connect With Us</p>
                <SocialIcons />
              </div>
            </div>

            {/* Embedded Placeholder Map Card */}
            <div className="relative rounded-3xl overflow-hidden border border-slate-200 h-48 shadow-sm">
              <img src="https://picsum.photos/seed/ahmedabadmap/700/350" alt="Clinic Location Map" className="w-full h-full object-cover opacity-85" />
              <div className="absolute inset-0 bg-blue-900/25 flex items-center justify-center">
                <div className="bg-white/95 backdrop-blur px-4 py-2.5 rounded-2xl shadow flex items-center gap-2 text-xs font-semibold text-blue-900">
                  <Compass size={16} className="text-blue-600" />
                  University Road, Ahmedabad
                </div>
              </div>
            </div>
          </Reveal>

          {/* Contact Form */}
          <Reveal className="lg:col-span-7">
            <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm">
              <h2 className="font-serif-organic text-3xl font-bold text-slate-900 mb-1">Send Us a Message</h2>
              <p className="text-xs sm:text-sm text-slate-600 mb-5">We typically reply within 2 business hours.</p>

              {sent ? (
                <div className="p-6 rounded-2xl bg-blue-50 border border-blue-200 text-center space-y-2">
                  <CheckCircle2 size={32} className="text-blue-600 mx-auto" />
                  <h3 className="font-semibold text-slate-900">Message Received!</h3>
                  <p className="text-sm text-slate-600">Thank you for reaching out. Our care desk will respond shortly.</p>
                  <button onClick={() => { setSent(false); setForm({ name: '', email: '', message: '' }); }} className="mt-2 text-xs font-semibold text-blue-600 underline">
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSend} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">Your Name</label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Full Name"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">Email Address</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">How can we help?</label>
                    <textarea
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Ask about treatments, aligners, pricing, or appointment availability..."
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                    />
                  </div>
                  {err && <p className="text-xs text-red-500 flex items-center gap-1"><AlertCircle size={13} />{err}</p>}
                  <button type="submit" className="px-7 py-3 rounded-full bg-blue-500 text-white font-semibold text-sm hover:bg-blue-600 shadow-md shadow-blue-500/20 transition-all">
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// MAIN APP SHELL (Navigation, Routing, Sticky Bottom Bar, Back-to-Top)
// ============================================================================
export default function App() {
  const [page, setPage] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showTop, setShowTop] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Services Menu' },
    { id: 'about', label: 'About Us' },
    { id: 'care', label: 'Patient Care' },
    { id: 'contact', label: 'Contact' },
  ];

  const navigate = useCallback((target) => {
    setPage(target);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      setShowTop(window.scrollY > 360);
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const renderPage = () => {
    switch (page) {
      case 'services': return <ServicesPage navigate={navigate} />;
      case 'about': return <AboutPage navigate={navigate} />;
      case 'booking': return <BookingPage navigate={navigate} />;
      case 'care': return <CarePage navigate={navigate} />;
      case 'contact': return <ContactPage navigate={navigate} />;
      default: return <HomePage navigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <GlobalStyles />

      {/* FIXED TOP NAVIGATION BAR */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-blue-100/70 py-2.5' : 'bg-white/80 backdrop-blur-sm py-3.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo */}
          <button onClick={() => navigate('home')} className="flex items-center gap-2.5 text-left focus:outline-none">
            <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-700 text-white flex items-center justify-center shadow-sm">
              <Sparkles size={19} />
            </div>
            <div>
              <span className="font-serif-organic text-xl font-bold tracking-tight text-slate-900 block leading-none">
                Vaidik Dental
              </span>
              <span className="text-[10px] font-medium text-blue-600 tracking-wide uppercase">Clinic & Smile Spa</span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => navigate(link.id)}
                className={`px-3.5 py-2 rounded-full text-sm font-medium transition-colors ${
                  page === link.id
                    ? 'bg-blue-50 text-blue-700 font-semibold'
                    : 'text-slate-600 hover:text-blue-600 hover:bg-slate-50'
                }`}
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => navigate('booking')}
              className="ml-3 px-5 py-2.5 rounded-full bg-blue-500 text-white text-sm font-semibold shadow-sm hover:bg-blue-600 transition-all"
            >
              Book Now
            </button>
          </nav>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
            className="lg:hidden p-2 rounded-xl bg-blue-50 text-blue-700 hover:bg-blue-100 transition-colors"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-blue-100 shadow-lg px-4 py-4 space-y-1">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => navigate(link.id)}
                className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium ${
                  page === link.id ? 'bg-blue-50 text-blue-700 font-semibold' : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => navigate('booking')}
              className="w-full mt-2 py-3 rounded-xl bg-blue-500 text-white font-semibold text-sm shadow-sm"
            >
              Book a Consultation
            </button>
          </div>
        )}
      </header>

      {/* MAIN PAGE CONTENT */}
      <main className="flex-grow">{renderPage()}</main>

      {/* REGULAR FOOTER */}
      <footer className="bg-slate-50 border-t border-slate-200/80 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <p className="font-serif-organic text-lg font-bold text-slate-900">{CLINIC_INFO.name}</p>
            <p className="text-xs text-slate-500 italic">{CLINIC_INFO.tagline}</p>
          </div>
          <SocialIcons size={16} />
          <p className="text-xs text-slate-500">© {new Date().getFullYear()} Vaidik Dental Clinic. All rights reserved.</p>
        </div>
      </footer>

      {/* STICKY BOTTOM CTA BAR (Always Visible) */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-blue-900/95 backdrop-blur-md text-white border-t border-blue-800 shadow-[0_-4px_20px_rgba(0,0,0,0.08)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-3">
          <div className="hidden md:flex items-center gap-5 text-xs">
            <a href={`tel:${CLINIC_INFO.phone}`} className="flex items-center gap-1.5 text-blue-100 hover:text-white transition-colors">
              <Phone size={14} /> {CLINIC_INFO.phone}
            </a>
            <button onClick={() => navigate('services')} className="text-blue-200 hover:text-white">Menu</button>
            <button onClick={() => navigate('care')} className="text-blue-200 hover:text-white">FAQ</button>
            <button onClick={() => navigate('contact')} className="text-blue-200 hover:text-white">Contact</button>
          </div>
          <div className="flex items-center gap-2 md:hidden text-xs font-medium text-blue-100">
            <Phone size={14} />
            <span>{CLINIC_INFO.phone}</span>
          </div>
          <button
            onClick={() => navigate('booking')}
            className="px-4 sm:px-5 py-2 rounded-full bg-blue-500 hover:bg-blue-400 text-white text-xs sm:text-sm font-semibold shadow-sm transition-all whitespace-nowrap flex items-center gap-1.5"
          >
            <Calendar size={14} />
            Book a Consultation
          </button>
        </div>
      </div>

      {/* BACK TO TOP FLOATING BUTTON */}
      {showTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="fixed bottom-16 right-4 sm:right-6 z-40 w-10 h-10 rounded-full bg-white text-blue-600 border border-blue-200 shadow-lg flex items-center justify-center hover:bg-blue-500 hover:text-white transition-all"
        >
          <ArrowUp size={18} />
        </button>
      )}
    </div>
  );
}