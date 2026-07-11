import { useEffect, useRef, useState } from 'react';
import { SpiralDemo } from '@/components/ui/demo';
import GenerativeArtSceneV3 from '@/components/ui/quantum-nebula';
import { GlowCard } from '@/components/ui/spotlight-card';
import { Marquee } from '@/components/ui/marquee';
import { VywsLogo, PrmceamLogo, SbgFullLogoLockup } from '@/components/logos';
import PoweredByAws from '@/components/PoweredByAws';
// @ts-ignore
import sbgLeadParas from '@/src/assets/images/paras_shendre.jpg';
// @ts-ignore
import placeholderImg from '@/src/assets/images/placeholder.jpg';
import * as THREE from 'three';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register ScrollTrigger with GSAP
gsap.registerPlugin(ScrollTrigger);

// Custom glowing avatar placeholder component for open roles
function QuestionAvatar() {
  return (
    <div className="relative w-full aspect-square bg-[#0E1016] border border-white/[0.04] rounded-xl overflow-hidden flex items-center justify-center group-hover:border-[#006FEE]/30 transition-all duration-300">
      {/* Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none"></div>
      {/* Subtle Glow */}
      <div className="absolute inset-0 bg-radial-gradient from-[#006FEE]/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      
      {/* Minimalist Tech Avatar / Question Mark */}
      <svg className="w-16 h-16 text-[#6B7280] group-hover:text-[#006FEE] group-hover:scale-110 transition-all duration-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 5.25h.008v.008H12v-.008Z" />
      </svg>
      
      {/* Technology corner brackets */}
      <div className="absolute top-2 left-2 w-2 h-2 border-t border-l border-white/10 group-hover:border-[#006FEE]/40 transition-colors"></div>
      <div className="absolute top-2 right-2 w-2 h-2 border-t border-r border-white/10 group-hover:border-[#006FEE]/40 transition-colors"></div>
      <div className="absolute bottom-2 left-2 w-2 h-2 border-b border-l border-white/10 group-hover:border-[#006FEE]/40 transition-colors"></div>
      <div className="absolute bottom-2 right-2 w-2 h-2 border-b border-r border-white/10 group-hover:border-[#006FEE]/40 transition-colors"></div>
    </div>
  );
}

const teamMembers = [
  {
    id: '01',
    name: 'Paras Shendre',
    role: 'AWS SBG Lead',
    status: 'Core Team',
    image: sbgLeadParas,
    link: 'https://www.linkedin.com/in/paras-shendre/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3BAiDat2sKQwSjBmGIZd2Jdg%3D%3D'
  },
  {
    id: '02',
    name: 'Mentor',
    role: 'Faculty Mentor',
    status: 'Advisory',
    image: placeholderImg,
    link: 'https://linkedin.com/'
  },
  {
    id: '03',
    name: 'Cloud Lead',
    role: 'Cloud Learning & Projects',
    status: 'Applications Open',
    image: placeholderImg,
    link: 'https://docs.google.com/forms/d/e/1FAIpQLSda4NXVpV4Hi5KM6Fdx4pTyd6QaUDPuZVEyOUB6XV4gaRDimw/viewform?usp=publish-editor'
  },
  {
    id: '04',
    name: 'Technical Lead',
    role: 'Technical Support & Operations',
    status: 'Applications Open',
    image: placeholderImg,
    link: 'https://docs.google.com/forms/d/e/1FAIpQLSda4NXVpV4Hi5KM6Fdx4pTyd6QaUDPuZVEyOUB6XV4gaRDimw/viewform?usp=publish-editor'
  },
  {
    id: '05',
    name: 'Design Lead',
    role: 'Brand & Creative Director',
    status: 'Applications Open',
    image: placeholderImg,
    link: 'https://docs.google.com/forms/d/e/1FAIpQLSda4NXVpV4Hi5KM6Fdx4pTyd6QaUDPuZVEyOUB6XV4gaRDimw/viewform?usp=publish-editor'
  },
  {
    id: '06',
    name: 'Events Lead',
    role: 'Community & Relations',
    status: 'Applications Open',
    image: placeholderImg,
    link: 'https://docs.google.com/forms/d/e/1FAIpQLSda4NXVpV4Hi5KM6Fdx4pTyd6QaUDPuZVEyOUB6XV4gaRDimw/viewform?usp=publish-editor'
  },
  {
    id: '07',
    name: 'Partnerships Lead',
    role: 'Sponsorships & Outreach',
    status: 'Applications Open',
    image: placeholderImg,
    link: 'https://docs.google.com/forms/d/e/1FAIpQLSda4NXVpV4Hi5KM6Fdx4pTyd6QaUDPuZVEyOUB6XV4gaRDimw/viewform?usp=publish-editor'
  }
];

export default function App() {
  const [hasEntered, setHasEntered] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // References for GSAP animations
  const navbarRef = useRef<HTMLElement>(null);
  const heroLeftRef = useRef<HTMLDivElement>(null);
  const heroRightRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const aboutSectionRef = useRef<HTMLElement>(null);
  const teamSectionRef = useRef<HTMLElement>(null);
  const joinSectionRef = useRef<HTMLElement>(null);

  // References for Three.js Canvas
  const canvasContainerRef = useRef<HTMLDivElement>(null);

  // Monitor Scroll for Navbar styling
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Trigger GSAP entrance animations once user enters
  useEffect(() => {
    if (!hasEntered) return;

    // Small delay to ensure DOM is fully rendered and layout settled
    const timer = setTimeout(() => {
      // 1. Navbar entrance
      gsap.fromTo(
        navbarRef.current,
        { y: -20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }
      );

      // 2. Hero Left content stagger
      if (heroLeftRef.current) {
        gsap.fromTo(
          heroLeftRef.current.children,
          { x: -30, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.8, stagger: 0.12, ease: 'power4.out', delay: 0.1 }
        );
      }

      // 3. Hero Right Canvas fade
      gsap.fromTo(
        heroRightRef.current,
        { scale: 0.92, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.3 }
      );

      // 4. Hero stats row fade
      gsap.fromTo(
        statsRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.8, ease: 'power2.out', delay: 0.7 }
      );

      // 5. About Section left borders growth on Scroll
      const aboutBorders = document.querySelectorAll('.about-stat-box');
      aboutBorders.forEach((stat) => {
        gsap.fromTo(
          stat,
          { borderLeftWidth: '0px', paddingLeft: '0px', opacity: 0, x: -12 },
          {
            borderLeftWidth: '2px',
            paddingLeft: '16px',
            opacity: 1,
            x: 0,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: aboutSectionRef.current,
              start: 'top 75%',
              toggleActions: 'play none none none',
            },
          }
        );
      });

      // 6. Team grid stagger scroll entrance
      const teamCards = document.querySelectorAll('.team-grid-item');
      gsap.fromTo(
        teamCards,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.team-grid-container',
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      );

      // 7. Join platform cards stagger scroll entrance
      const platformItems = document.querySelectorAll('.platform-card-item');
      gsap.fromTo(
        platformItems,
        { y: 15, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.platform-flex-row',
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        }
      );
    }, 100);

    return () => clearTimeout(timer);
  }, [hasEntered]);

  // The 3D plates have been replaced with the high-fidelity PoweredByAws logo component in the Hero section.

  return (
    <div className="min-h-screen bg-[#08090C] text-[#F0F0F0] relative overflow-x-hidden font-sans select-none">
      
      {/* QUANTUM NEBULA INTERACTIVE BACKGROUND */}
      {hasEntered && <GenerativeArtSceneV3 />}

      {/* ENTER INTRO ANIMATION SCREEN */}
      {!hasEntered && (
        <SpiralDemo onEnter={() => setHasEntered(true)} />
      )}

      {/* FIXED NAVBAR */}
      <nav
        ref={navbarRef}
        className={`fixed top-0 left-0 w-full h-[64px] z-[1000] border-b transition-all duration-300 flex items-center justify-between px-3 sm:px-12 ${
          isScrolled
            ? 'bg-[#08090C]/90 backdrop-blur-md border-white/[0.08]'
            : 'bg-transparent border-white/[0.04]'
        }`}
        style={{ opacity: hasEntered ? 1 : 0 }}
      >
        <a href="#home" className="hover:opacity-90 transition-opacity min-w-0">
          <SbgFullLogoLockup awsStyle={{ width: '58px' }} chipStyle={{ width: '34px', height: '35px' }} subtitleStyle={{ width: '154.115px', height: '12.5px' }} />
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-3 text-[14px] text-[#6B7280]">
          <a href="#home" className="hover:text-[#F0F0F0] transition-colors">Home</a>
          <span className="text-white/[0.12]">·</span>
          <a href="#about" className="hover:text-[#F0F0F0] transition-colors">About</a>
          <span className="text-white/[0.12]">·</span>
          <a href="#team" className="hover:text-[#F0F0F0] transition-colors">Team</a>
          <span className="text-white/[0.12]">·</span>
          <a href="#join" className="hover:text-[#F0F0F0] transition-colors">Join Us</a>
        </div>

        {/* Navbar Action & Mobile Trigger */}
        <div className="flex items-center gap-2 sm:gap-4 shrink-0">
          <a
            href="#join"
            className="hidden sm:inline-flex h-[28px] px-[14px] rounded-full border border-[#006FEE]/50 text-[#006FEE] text-[13px] font-medium hover:bg-[#006FEE] hover:text-white transition-all items-center justify-center whitespace-nowrap shrink-0"
          >
            Join →
          </a>
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="md:hidden flex flex-col justify-between w-4 h-2.5 bg-transparent shrink-0"
            aria-label="Open mobile menu"
          >
            <span className="w-full h-[1px] bg-[#F0F0F0]"></span>
            <span className="w-full h-[1px] bg-[#F0F0F0]"></span>
            <span className="w-full h-[1px] bg-[#F0F0F0]"></span>
          </button>
        </div>
      </nav>

      {/* MOBILE DRAWER SHEET */}
      <div
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-[2000] transition-opacity duration-300 ${
          isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsMobileMenuOpen(false)}
      ></div>
      <div
        className={`fixed bottom-0 left-0 w-full bg-[#13161E] border-t border-white/[0.08] rounded-t-[20px] z-[2001] transition-transform duration-500 cubic-bezier(0.16, 1, 0.3, 1) p-6 pb-10 ${
          isMobileMenuOpen ? 'translate-y-0' : 'translate-y-full'
        }`}
      >
        <div className="flex justify-between items-center mb-8">
          <SbgFullLogoLockup />
          <button
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-2xl text-[#6B7280] hover:text-[#F0F0F0] outline-none"
          >
            ×
          </button>
        </div>
        <div className="flex flex-col gap-5">
          <a
            href="#home"
            className="text-[18px] font-medium hover:text-[#006FEE] transition-colors"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Home
          </a>
          <a
            href="#about"
            className="text-[18px] font-medium hover:text-[#006FEE] transition-colors"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            About
          </a>
          <a
            href="#team"
            className="text-[18px] font-medium hover:text-[#006FEE] transition-colors"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Team
          </a>
          <a
            href="#join"
            className="text-[18px] font-medium hover:text-[#006FEE] transition-colors"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Join Us
          </a>
          <a
            href="#join"
            className="sm:hidden mt-2 w-full py-2.5 rounded-full border border-[#006FEE]/50 bg-[#006FEE]/10 text-[#006FEE] text-[15px] font-medium text-center hover:bg-[#006FEE] hover:text-white transition-all"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Join →
          </a>
        </div>
      </div>

      {/* LANDING PAGE BODY */}
      {hasEntered && (
        <main className="w-full">
          
          {/* HERO SECTION */}
          <section id="home" className="pt-[75px] pb-[80px] w-full relative overflow-hidden px-6 sm:px-12 max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-[55fr_45fr] gap-10 items-center">
              
              {/* Left Column */}
              <div ref={heroLeftRef} className="flex flex-col items-start z-10">
                <div className="inline-flex items-center gap-3 mb-6">
                  <span className="w-[30px] h-[1px] bg-white/20"></span>
                  <span className="font-mono text-[15px] text-[#6B7280] tracking-[0.15em] uppercase">
                    AWS Student Builder Group
                  </span>
                </div>
                
                <h1 className="text-[44px] sm:text-[72px] font-black leading-[1.05] tracking-tight mb-6">
                  Build the Future<br />
                  with AWS<span className="text-[#006FEE]" style={{ color: '#ffffff' }}>.</span>
                </h1>
                
                <p className="text-[16px] sm:text-[17px] text-[#6B7280] max-w-[500px] leading-[1.7] mb-8">
                  Join PRMCEAM's AWS Student Builder Group to learn cloud computing, build real-world AWS projects, participate in workshops and hackathons, and prepare for a successful career in cloud technology.
                </p>
                
                <div className="flex items-center gap-6">
                  <a
                    href="https://forms.gle/vikqGQMEV2GQrGV86"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 bg-[#006FEE] text-white font-medium text-[14px] rounded-lg transition-all duration-300 hover:brightness-110 hover:-translate-y-0.5 inline-block"
                  >
                    Apply Now
                  </a>
                  <a
                    href="#about"
                    className="text-[#6B7280] text-[14px] font-medium hover:text-[#F0F0F0] hover:underline"
                  >
                    Learn more ↓
                  </a>
                </div>
              </div>

              {/* Right Column: Powered by AWS Logo with 3D Interaction */}
              <div ref={heroRightRef} className="relative flex items-center justify-center min-h-[360px] sm:min-h-[480px] w-full">
                <div className="hero-orb opacity-40"></div>
                <div className="relative z-10 w-full flex justify-center">
                  <PoweredByAws />
                </div>
              </div>

            </div>

            {/* Bottom Bridge stats row */}
            <div ref={statsRef} className="mt-16 w-full">
              <div className="w-full h-[1px] bg-white/[0.06] mb-6"></div>
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 font-medium text-[13px] text-[#6B7280]">
                <span>100+ Students</span>
                <span className="hidden sm:inline text-white/10">·</span>
                <span>Cloud Focused</span>
                <span className="hidden sm:inline text-white/10">·</span>
                <span>PRMCEAM, Amravati, Maharashtra</span>
              </div>
            </div>
          </section>

          {/* ABOUT SECTION (Diagonal cut visual language) */}
          <section
            id="about"
            ref={aboutSectionRef}
            className="relative bg-[#0E1016] py-[140px] mt-10 overflow-hidden diagonal-cut"
          >
            <div className="absolute top-10 left-10 text-[180px] font-black text-outline select-none opacity-40">01</div>
            
            <div className="max-w-7xl mx-auto px-6 sm:px-12 relative z-10">
              <div className="grid grid-cols-1 lg:grid-cols-[40fr_60fr] gap-12 sm:gap-20">
                
                {/* Left col */}
                <div className="flex flex-col items-start justify-center">
                  <div className="font-mono text-[11px] text-[#006FEE] uppercase tracking-widest mb-4">ABOUT</div>
                  <h2 className="text-[32px] sm:text-[40px] font-bold leading-tight text-white max-w-[380px]">
                    We're the community that makes cloud computing click.
                  </h2>
                </div>

                {/* Right col */}
                <div className="flex flex-col justify-center">
                  <p className="text-[15px] sm:text-[16px] text-[#6B7280] leading-relaxed mb-10">
                    AWS Student Builder Group at PRMCEAM is a student-led community where you learn cloud computing by building real solutions. Through hands-on AWS workshops, collaborative projects, technical events, and peer mentorship, you'll gain practical experience, strengthen your problem-solving skills, and prepare for internships, certifications, and careers in cloud technology.
                  </p>
                  
                  {/* Three stats box */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    <div className="about-stat-box border-l-2 border-[#006FEE] pl-4 flex flex-col gap-1">
                      <span className="text-2xl font-bold text-white">Hands-on Projects</span>
                      <span className="text-[12px] text-[#6B7280]">Build Real AWS Solutions</span>
                    </div>
                    <div className="about-stat-box border-l-2 border-[#006FEE] pl-4 flex flex-col gap-1">
                      <span className="text-2xl font-bold text-white">Technical Workshops</span>
                      <span className="text-[12px] text-[#6B7280]">Learn by Doing</span>
                    </div>
                    <div className="about-stat-box border-l-2 border-[#006FEE] pl-4 flex flex-col gap-1">
                      <span className="text-2xl font-bold text-white">Student Community</span>
                      <span className="text-[12px] text-[#6B7280]">Grow Together</span>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </section>

          {/* TEAM SECTION with Infinite Marquee & Community Impact */}
          <section
            id="team"
            ref={teamSectionRef}
            className="relative py-[140px] bg-[#08090C] overflow-hidden"
          >
            <div className="absolute top-10 right-10 text-[180px] font-black text-outline select-none opacity-40">02</div>
            
            <div className="relative z-10 w-full">
              {/* Heading Area */}
              <div className="max-w-7xl mx-auto px-6 sm:px-12 mb-16 flex flex-col items-center text-center">
                {/* User Star Icon Box */}
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#006FEE]/10 border border-[#006FEE]/30 text-[#006FEE] shadow-[0_0_15px_rgba(0,111,238,0.15)]">
                  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-user-star">
                    <path d="M16.051 12.616a1 1 0 0 1 1.909.024l.737 1.452a1 1 0 0 0 .737.535l1.634.256a1 1 0 0 1 .588 1.806l-1.172 1.168a1 1 0 0 0-.282.866l.259 1.613a1 1 0 0 1-1.541 1.134l-1.465-.75a1 1 0 0 0-.912 0l-1.465.75a1 1 0 0 1-1.539-1.133l.258-1.613a1 1 0 0 0-.282-.866l-1.156-1.153a1 1 0 0 1 .572-1.822l1.633-.256a1 1 0 0 0 .737-.535z" />
                    <path d="M8 15H7a4 4 0 0 0-4 4v2" />
                    <circle cx="10" cy="7" r="4" />
                  </svg>
                </div>

                <div className="font-mono text-[11px] text-[#006FEE] uppercase tracking-widest mb-4">TEAM</div>

                <h2 className="relative mb-4 font-bold text-3xl sm:text-5xl text-white tracking-tight">
                  Meet the Team Behind AWS SBG
                  <svg
                    className="absolute -top-3 -right-10 -z-10 w-24 text-white/[0.03] pointer-events-none"
                    fill="currentColor"
                    height="86"
                    viewBox="0 0 108 86"
                    width="108"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M38.8484 16.236L15 43.5793L78.2688 15L18.1218 71L93 34.1172L70.2047 65.2739"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="28"
                    />
                  </svg>
                </h2>
                <p className="max-w-2xl text-[15px] sm:text-[16px] text-[#6B7280] leading-relaxed">
                  Behind every workshop, cloud project, and community event is a passionate team of students and mentors dedicated to helping you learn, build, and grow with AWS. Meet the leaders driving innovation, collaboration, and technical excellence at AWS Student Builder Group, PRMCEAM.
                </p>
              </div>

              {/* Marquee Area */}
              <div className="relative w-full overflow-hidden">
                {/* Edge fade overlays */}
                <div className="pointer-events-none absolute top-0 left-0 z-20 h-full w-20 sm:w-48 bg-gradient-to-r from-[#08090C] to-transparent" />
                <div className="pointer-events-none absolute top-0 right-0 z-20 h-full w-20 sm:w-48 bg-gradient-to-l from-[#08090C] to-transparent" />

                <Marquee className="[--gap:1.5rem] py-4" pauseOnHover>
                  {teamMembers.map((member) => (
                    <div
                      className="group flex w-72 shrink-0 flex-col px-1"
                      key={member.id}
                    >
                      <a
                        href={member.link}
                        target={member.link.startsWith('http') ? "_blank" : undefined}
                        rel={member.link.startsWith('http') ? "noopener noreferrer" : undefined}
                        className="relative h-96 w-full overflow-hidden rounded-2xl border border-white/[0.04] bg-[#0E1016]/40 transition-all duration-300 group-hover:border-white/[0.1] group-hover:bg-[#0E1016]/80 group-hover:-translate-y-1.5 group-hover:shadow-[0_20px_40px_rgba(0,0,0,0.8)] flex flex-col justify-end cursor-pointer"
                      >
                        <img
                          alt={member.name}
                          className="absolute inset-0 h-full w-full object-cover grayscale opacity-60 transition-all duration-300 group-hover:scale-105 group-hover:grayscale-0 group-hover:opacity-95 group-hover:brightness-110"
                          src={member.image}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#08090C] via-[#08090C]/40 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-300"></div>
                        
                        <div className="relative z-10 m-4 p-4 rounded-xl border border-white/[0.06] bg-black/60 backdrop-blur-md flex flex-col gap-1 transition-all duration-300 group-hover:border-[#006FEE]/30 group-hover:bg-black/80">
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-[9px] text-[#6B7280] tracking-wider uppercase">
                              {member.id} // {member.status}
                            </span>
                            <span className="h-1.5 w-1.5 rounded-full bg-[#006FEE] group-hover:scale-125 transition-transform duration-300"></span>
                          </div>
                          <h3 className="font-bold text-[16px] text-white tracking-tight mt-1">{member.name}</h3>
                          <p className="text-[13px] text-[#6B7280] font-medium leading-tight">{member.role}</p>
                          {member.status === 'Applications Open' && (
                            <p className="text-[10px] text-[#006FEE] font-mono tracking-widest uppercase mt-1.5">
                              Join Our Leadership Team
                            </p>
                          )}
                        </div>
                      </a>
                    </div>
                  ))}
                </Marquee>
              </div>

              {/* What We're Building Section */}
              <div className="mx-auto mt-28 max-w-7xl px-6">
                <div className="flex flex-col items-center text-center mb-16">
                  <div className="font-mono text-[11px] text-[#006FEE] uppercase tracking-widest mb-4">What We're Building</div>
                  <h3 className="text-3xl sm:text-4xl font-bold text-white mb-4 tracking-tight max-w-3xl leading-tight">
                    What We're Building
                  </h3>
                  <p className="max-w-2xl text-[15px] sm:text-[16px] text-[#6B7280] leading-relaxed mt-2">
                    Every great community starts with a vision. We're building a student-led space where learners can explore AWS, collaborate on real projects, develop practical cloud skills, and grow together.
                  </p>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto mb-16">
                  {[
                    { title: 'Student-Led', subtitle: 'Built by Students', color: 'blue' as const },
                    { title: 'AWS Focused', subtitle: 'Cloud Learning', color: 'purple' as const },
                    { title: 'Hands-on', subtitle: 'Real Projects', color: 'green' as const },
                    { title: 'Growing', subtitle: 'Join Our Journey', color: 'orange' as const }
                  ].map((card, i) => (
                    <GlowCard
                      key={i}
                      glowColor={card.color}
                      customSize={true}
                      className="group relative h-40 flex flex-col justify-center items-center text-center p-6 bg-[#0E1016]/30 border border-white/[0.03] hover:border-white/[0.08] rounded-2xl transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-black/80"
                    >
                      {/* Technology corner brackets inside GlowCard */}
                      <div className="absolute top-3 left-3 w-2 h-2 border-t border-l border-white/10 group-hover:border-[#006FEE]/40 transition-colors duration-300"></div>
                      <div className="absolute top-3 right-3 w-2 h-2 border-t border-r border-white/10 group-hover:border-[#006FEE]/40 transition-colors duration-300"></div>
                      <div className="absolute bottom-3 left-3 w-2 h-2 border-b border-l border-white/10 group-hover:border-[#006FEE]/40 transition-colors duration-300"></div>
                      <div className="absolute bottom-3 right-3 w-2 h-2 border-b border-r border-white/10 group-hover:border-[#006FEE]/40 transition-colors duration-300"></div>
                      
                      <span className="text-xl sm:text-2xl font-black text-white mb-2 tracking-tight">
                        {card.title}
                      </span>
                      <span className="text-xs sm:text-[13px] text-[#6B7280] font-mono tracking-wider uppercase">
                        {card.subtitle}
                      </span>
                    </GlowCard>
                  ))}
                </div>

                {/* Subtle CTA block */}
                <div className="flex flex-col items-center text-center max-w-2xl mx-auto mt-20 pt-10 border-t border-white/[0.04]">
                  <h4 className="text-xl sm:text-2xl font-bold text-white mb-3 tracking-tight">
                    Ready to build with us?
                  </h4>
                  <p className="text-[14px] sm:text-[15px] text-[#6B7280] leading-relaxed mb-8 max-w-[540px]">
                    Join a community where students learn AWS through real projects, technical events, mentorship, and collaboration.
                  </p>
                  <div className="flex flex-col sm:flex-row items-center gap-4">
                    <a
                      href="https://forms.gle/vikqGQMEV2GQrGV86"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-2.5 bg-[#006FEE] text-white font-medium text-[14px] rounded-lg transition-all duration-300 hover:brightness-110 hover:-translate-y-0.5 inline-block shadow-lg shadow-[#006FEE]/20"
                    >
                      Apply Now
                    </a>
                    <a
                      href="#team"
                      className="px-6 py-2.5 border border-white/[0.08] text-[#F0F0F0] font-medium text-[14px] rounded-lg bg-white/[0.01] hover:bg-white/[0.04] transition-all duration-300 hover:-translate-y-0.5 inline-block"
                    >
                      View Open Roles
                    </a>
                  </div>
                </div>
              </div>

            </div>
          </section>

          {/* JOIN US SECTION (Vercel-inspired full width CTA block) */}
          <section
            id="join"
            ref={joinSectionRef}
            className="relative py-[140px] bg-[#08090C] overflow-hidden diagonal-cut-bottom"
          >
            <div className="absolute top-10 left-1/2 -translate-x-1/2 text-[180px] font-black text-outline select-none opacity-30">03</div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-[#006FEE]/10 to-transparent rounded-full blur-[100px] pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-6 sm:px-12 relative z-10 flex flex-col items-center text-center">
              <div className="font-mono text-[11px] text-[#006FEE] uppercase tracking-widest mb-4">Join Us</div>
              <h2 className="text-[36px] sm:text-[56px] font-black text-white leading-tight mb-4 tracking-tight">
                The community starts with you.
              </h2>
              <p className="text-[16px] sm:text-[17px] text-[#6B7280] mb-16 max-w-[480px]">
                Pick your platform. We'll see you there.
              </p>

              {/* Large styled text links */}
              <div className="platform-flex-row flex flex-col md:flex-row items-center justify-center gap-10 md:gap-0 w-full">
                
                {/* Meetup */}
                <div className="platform-card-item platform-item-meetup relative flex flex-col items-center justify-center group w-full md:w-[200px]">
                  <a href="https://www.meetup.com/aws-sbg-at-prmceam/" target="_blank" rel="noopener noreferrer" className="platform-link text-[32px] font-bold text-[#6B7280] transition-all duration-300 group-hover:text-[#ED1C40]">
                    Meetup
                  </a>
                  <span className="text-[13px] text-[#6B7280] mt-2 opacity-100 md:opacity-0 md:group-hover:opacity-100 md:translate-y-1 md:group-hover:translate-y-0 transition-all duration-300">
                    Events & Workshops
                  </span>
                </div>

                <div className="hidden md:block h-10 w-[1px] bg-white/10 mx-12"></div>

                {/* WhatsApp */}
                <div className="platform-card-item platform-item-whatsapp relative flex flex-col items-center justify-center group w-full md:w-[200px]">
                  <a href="https://chat.whatsapp.com/FNPZwwmvIpn1RXvkFFGghW" target="_blank" rel="noopener noreferrer" className="platform-link text-[32px] font-bold text-[#6B7280] transition-all duration-300 group-hover:text-[#25D366]">
                    WhatsApp
                  </a>
                  <span className="text-[13px] text-[#6B7280] mt-2 opacity-100 md:opacity-0 md:group-hover:opacity-100 md:translate-y-1 md:group-hover:translate-y-0 transition-all duration-300">
                    Community Chat
                  </span>
                </div>

                <div className="hidden md:block h-10 w-[1px] bg-white/10 mx-12"></div>

                {/* LinkedIn */}
                <div className="platform-card-item platform-item-linkedin relative flex flex-col items-center justify-center group w-full md:w-[200px]">
                  <a href="https://www.linkedin.com/company/aws-student-builder-group-at-prmceam/" target="_blank" rel="noopener noreferrer" className="platform-link text-[32px] font-bold text-[#6B7280] transition-all duration-300 group-hover:text-[#0A66C2]">
                    LinkedIn
                  </a>
                  <span className="text-[13px] text-[#6B7280] mt-2 opacity-100 md:opacity-0 md:group-hover:opacity-100 md:translate-y-1 md:group-hover:translate-y-0 transition-all duration-300">
                    News & Opportunities
                  </span>
                </div>

              </div>
            </div>
          </section>

          {/* MINIMAL FOOTER */}
          <footer className="bg-[#08090C] border-t border-white/[0.06] py-12 px-6 sm:px-12">
            <div className="max-w-7xl mx-auto">
              
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 pb-6">
                <span className="text-[14px] font-medium text-[#F0F0F0]">
                  AWS Student Builder Group at PRMCEAM
                </span>
                <div className="flex items-center gap-4 text-[13px] text-[#6B7280]">
                  <a href="https://www.meetup.com/aws-sbg-at-prmceam/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Meetup</a>
                  <span>·</span>
                  <a href="https://chat.whatsapp.com/FNPZwwmvIpn1RXvkFFGghW" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">WhatsApp</a>
                  <span>·</span>
                  <a href="https://www.linkedin.com/company/aws-student-builder-group-at-prmceam/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
                </div>
              </div>

              <div className="w-full h-[1px] bg-white/[0.04] my-6"></div>

              <div className="flex flex-col-reverse sm:flex-row justify-between items-start sm:items-center gap-4">
                <span className="font-mono text-[11px] text-[#6B7280]">
                  © 2026 AWS SBG at PRMCEAM
                </span>
                <span className="font-mono text-[11px] text-[#6B7280]">
                  Built with ☁️ and passion.
                </span>
              </div>

            </div>
          </footer>

        </main>
      )}

    </div>
  );
}
