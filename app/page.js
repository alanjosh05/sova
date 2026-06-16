"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import AOS from "aos";
import {
  Globe,
  Bot,
  Package,
  GraduationCap,
  Smartphone,
  Lightbulb,
  ShoppingBag,
  Coffee,
  Diamond,
  Activity,
  Brain,
  Building2,
  Truck,
  BookOpen,
  Target,
  Building,
  Settings,
  Phone,
  Mail,
  MapPin,
  Zap,
  Menu,
  X
} from "lucide-react";

export default function Home() {
  const [activeSection, setActiveSection] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    AOS.init({
      duration: 600,
      once: true,
      offset: 100,
    });

    const glow = document.getElementById("glow");
    const handleMouseMove = (e) => {
      if (glow) {
        glow.style.left = e.clientX + "px";
        glow.style.top = e.clientY + "px";
      }
    };
    document.addEventListener("mousemove", handleMouseMove);

    const handleScroll = () => {
      const sections = document.querySelectorAll("section[id]");
      let cur = "";
      sections.forEach((s) => {
        if (window.scrollY >= s.offsetTop - 80) cur = s.id;
      });
      setActiveSection(cur);
    };
    window.addEventListener("scroll", handleScroll);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      <div className="cursor-glow" id="glow"></div>

      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-[200] flex items-center justify-between px-[5%] h-[68px] bg-[rgba(247,245,240,0.94)] backdrop-blur-[24px] border-b border-[var(--border)]">
        <a className="font-playfair text-[22px] font-black text-[var(--ink)] no-underline tracking-[-0.02em]" href="#">
          SOVA<em className="italic text-[var(--terra)]"> Tech</em>
        </a>
        <ul className="hidden md:flex gap-8 list-none m-0 p-0">
          <li>
            <a href="#services" className="text-[13px] font-medium text-[var(--muted)] no-underline transition-colors tracking-[0.01em] hover:text-[var(--ink)]" style={{ color: activeSection === "services" ? "var(--ink)" : "" }}>
              Services
            </a>
          </li>
          <li>
            <a href="#results" className="text-[13px] font-medium text-[var(--muted)] no-underline transition-colors tracking-[0.01em] hover:text-[var(--ink)]" style={{ color: activeSection === "results" ? "var(--ink)" : "" }}>
              Results
            </a>
          </li>
          <li>
            <a href="#how" className="text-[13px] font-medium text-[var(--muted)] no-underline transition-colors tracking-[0.01em] hover:text-[var(--ink)]" style={{ color: activeSection === "how" ? "var(--ink)" : "" }}>
              How It Works
            </a>
          </li>
          <li>
            <a href="#industries" className="text-[13px] font-medium text-[var(--muted)] no-underline transition-colors tracking-[0.01em] hover:text-[var(--ink)]" style={{ color: activeSection === "industries" ? "var(--ink)" : "" }}>
              Industries
            </a>
          </li>
          <li>
            <a href="#contact" className="text-[13px] font-medium text-[var(--muted)] no-underline transition-colors tracking-[0.01em] hover:text-[var(--ink)]" style={{ color: activeSection === "contact" ? "var(--ink)" : "" }}>
              Contact
            </a>
          </li>
        </ul>
        <a className="hidden md:flex items-center gap-2 bg-[var(--ink)] text-[var(--cream)] px-[22px] py-2.5 rounded-full text-[13px] font-semibold no-underline tracking-[0.02em] transition-all duration-200 hover:bg-[var(--sage)] hover:-translate-y-[1px] before:content-[''] before:text-[14px]" href="#schedule">
          Schedule a Call
        </a>
        <button 
          className="md:hidden flex items-center justify-center p-2 text-[var(--ink)]"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle mobile menu"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* MOBILE MENU */}
      <div 
        className={`fixed inset-0 z-[190] bg-[rgba(247,245,240,0.98)] backdrop-blur-md pt-[100px] px-[5%] pb-8 flex flex-col md:hidden transition-transform duration-300 ease-in-out ${isMobileMenuOpen ? "translate-y-0" : "-translate-y-full"}`}
      >
        <ul className="flex flex-col gap-6 list-none m-0 p-0 mb-10 text-center">
          <li>
            <a href="#services" onClick={() => setIsMobileMenuOpen(false)} className="text-[20px] font-medium text-[var(--ink)] no-underline">
              Services
            </a>
          </li>
          <li>
            <a href="#results" onClick={() => setIsMobileMenuOpen(false)} className="text-[20px] font-medium text-[var(--ink)] no-underline">
              Results
            </a>
          </li>
          <li>
            <a href="#how" onClick={() => setIsMobileMenuOpen(false)} className="text-[20px] font-medium text-[var(--ink)] no-underline">
              How It Works
            </a>
          </li>
          <li>
            <a href="#industries" onClick={() => setIsMobileMenuOpen(false)} className="text-[20px] font-medium text-[var(--ink)] no-underline">
              Industries
            </a>
          </li>
          <li>
            <a href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="text-[20px] font-medium text-[var(--ink)] no-underline">
              Contact
            </a>
          </li>
        </ul>
        <a href="#schedule" onClick={() => setIsMobileMenuOpen(false)} className="inline-flex justify-center items-center gap-2 bg-[var(--ink)] text-[var(--cream)] px-[22px] py-4 rounded-full text-[15px] font-semibold no-underline tracking-[0.02em] w-full max-w-[300px] mx-auto">
          Schedule a Call
        </a>
      </div>

      {/* HERO */}
      <section className="relative min-h-screen flex items-center overflow-hidden px-[5%] pt-[100px] pb-20 lg:pt-[120px]">
        {/* diagonal ink stripe background */}
        <div className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(-55deg,transparent,transparent_80px,rgba(61,90,62,0.025)_80px,rgba(61,90,62,0.025)_81px)]"></div>

        {/* floating orbs */}
        <div className="pointer-events-none absolute -top-[100px] right-0 h-[600px] w-[600px] animate-[float1_10s_ease-in-out_infinite] rounded-full bg-[radial-gradient(circle,rgba(196,92,58,0.08)_0%,transparent_65%)]"></div>
        <div className="pointer-events-none absolute -bottom-20 -left-[60px] h-[420px] w-[420px] animate-[float2_13s_ease-in-out_infinite] rounded-full bg-[radial-gradient(circle,rgba(61,90,62,0.08)_0%,transparent_65%)]"></div>

        <div className="relative z-[1] mx-auto flex w-full max-w-[1320px] flex-col lg:flex-row lg:items-center gap-12">
          <div className="relative z-[1] w-full lg:max-w-[680px] lg:flex-1">
            <h1 className="mb-8 alan text-[clamp(42px,4.5vw,100px)] font-black leading-[0.95] tracking-[-0.03em] text-[var(--ink)]" data-aos="fade-up">
              Quality Software.<br />
              <span className="block italic text-[var(--terra)]">Real Results.</span>
            </h1>
            <p className="mb-12 max-w-[480px] text-[16px] md:text-[17px] leading-[1.85] text-[var(--muted)]" data-aos="fade-up" data-aos-delay="100">
              We build software that clients love. Our core focus is <strong className="font-semibold text-[var(--sage)]">AI Automation</strong>, backed by full-stack delivery across websites, ERP, LMS, and mobile apps. Every product we ship is built to last and built to perform.
            </p>
            <div className="mb-14 flex flex-wrap gap-4" data-aos="fade-up" data-aos-delay="200">
              <a href="#schedule" className="cta-primary">
                Schedule a Free Call
              </a>
              <a href="#services" className="cta-secondary">
                See What We Do
              </a>
            </div>
            <div className="grid grid-cols-3 md:grid-cols-4 border-t gap-4 border-[var(--border)] pt-8" data-aos="fade-up" data-aos-delay="300">
              <div>
                <div className="alan text-[38px] md:text-[44px] font-black italic leading-none text-center text-[var(--ink)]">5+</div>
                <div className="mt-3 text-[11px] md:text-[12px] uppercase tracking-[0.04em] text-center text-[var(--muted)]">Projects Delivered</div>
              </div>

              <div>
                <div className="alan text-[38px] md:text-[44px] font-black italic leading-none text-center text-[var(--ink)]">24h</div>
                <div className="mt-3 text-[11px] md:text-[12px] uppercase tracking-[0.04em] text-center text-[var(--muted)]">Response Time</div>
              </div>

              <div>
                <div className="alan text-[38px] md:text-[44px] font-black italic leading-none text-center text-[var(--ink)]">100%</div>
                <div className="mt-3 text-[11px] md:text-[12px] uppercase tracking-[0.04em] text-center text-[var(--muted)]">Client Satisfaction</div>
              </div>
            </div>
          </div>
          <div className="relative flex w-full items-center justify-center lg:w-auto lg:flex-shrink-0 mt-8 lg:mt-0" data-aos="fade-left" data-aos-delay="200">
            <div className="absolute -z-10 h-[80%] w-[80%] -translate-x-6 -translate-y-6 rounded-full bg-[radial-gradient(circle,rgba(196,92,58,0.14)_0%,transparent_70%)] blur-3xl"></div>
            <div className="absolute -z-10 h-[90%] w-[90%] translate-x-10 translate-y-10 rounded-full bg-[radial-gradient(circle,rgba(61,90,62,0.16)_0%,transparent_70%)] blur-3xl"></div>
            <Image
              src="/hero.png"
              alt="SOVA Tech product dashboard preview"
              width={897}
              height={651}
              className="h-auto xs:w-full sm:max-w-[500px] md:max-w-[550px] lg:max-w-[600px] object-contain animate-float [filter:drop-shadow(0_30px_60px_rgba(61,90,62,0.22))_saturate(0.72)]"
              priority
            />
          </div>
        </div>
      </section>

      {/* TICKER */}
      <div className="bg-[var(--ink)] py-[14px] overflow-hidden relative z-[1]">
        <div className="flex animate-[ticker_22s_linear_infinite]">
          {/* Group 1 */}
          <span className="inline-flex items-center gap-[14px] whitespace-nowrap px-[44px] text-[12px] font-semibold text-[var(--sage-pale)] tracking-[0.14em] uppercase">
            <Globe size={16} /> Websites <span className="text-[var(--terra)] text-[16px]">✦</span>
          </span>
          <span className="inline-flex items-center gap-[14px] whitespace-nowrap px-[44px] text-[12px] font-semibold text-[var(--sage-pale)] tracking-[0.14em] uppercase">
            <Bot size={16} /> AI Automation <span className="text-[var(--terra)] text-[16px]">✦</span>
          </span>
          <span className="inline-flex items-center gap-[14px] whitespace-nowrap px-[44px] text-[12px] font-semibold text-[var(--sage-pale)] tracking-[0.14em] uppercase">
            <Package size={16} /> ERP Systems <span className="text-[var(--terra)] text-[16px]">✦</span>
          </span>
          <span className="inline-flex items-center gap-[14px] whitespace-nowrap px-[44px] text-[12px] font-semibold text-[var(--sage-pale)] tracking-[0.14em] uppercase">
            <GraduationCap size={16} /> LMS Platforms <span className="text-[var(--terra)] text-[16px]">✦</span>
          </span>
          <span className="inline-flex items-center gap-[14px] whitespace-nowrap px-[44px] text-[12px] font-semibold text-[var(--sage-pale)] tracking-[0.14em] uppercase">
            <Smartphone size={16} /> Mobile Apps <span className="text-[var(--terra)] text-[16px]">✦</span>
          </span>
          {/* Group 2 (Duplicate for continuous scroll) */}
          <span className="inline-flex items-center gap-[14px] whitespace-nowrap px-[44px] text-[12px] font-semibold text-[var(--sage-pale)] tracking-[0.14em] uppercase">
            <Globe size={16} /> Websites <span className="text-[var(--terra)] text-[16px]">✦</span>
          </span>
          <span className="inline-flex items-center gap-[14px] whitespace-nowrap px-[44px] text-[12px] font-semibold text-[var(--sage-pale)] tracking-[0.14em] uppercase">
            <Bot size={16} /> AI Automation <span className="text-[var(--terra)] text-[16px]">✦</span>
          </span>
          <span className="inline-flex items-center gap-[14px] whitespace-nowrap px-[44px] text-[12px] font-semibold text-[var(--sage-pale)] tracking-[0.14em] uppercase">
            <Package size={16} /> ERP Systems <span className="text-[var(--terra)] text-[16px]">✦</span>
          </span>
          <span className="inline-flex items-center gap-[14px] whitespace-nowrap px-[44px] text-[12px] font-semibold text-[var(--sage-pale)] tracking-[0.14em] uppercase">
            <GraduationCap size={16} /> LMS Platforms <span className="text-[var(--terra)] text-[16px]">✦</span>
          </span>
          <span className="inline-flex items-center gap-[14px] whitespace-nowrap px-[44px] text-[12px] font-semibold text-[var(--sage-pale)] tracking-[0.14em] uppercase">
            <Smartphone size={16} /> Mobile Apps <span className="text-[var(--terra)] text-[16px]">✦</span>
          </span>
        </div>
      </div>

      {/* SERVICES */}
      <section className="px-[5%] py-[110px] bg-[var(--cream2)]" id="services">
        <div className="mx-auto w-full max-w-[1320px]">
          <span className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--terra)] mb-4 before:block before:w-6 before:h-[1.5px] before:bg-[var(--terra)]">What We Build</span>
          <h2 className="font-playfair text-[clamp(36px,5vw,62px)] font-black text-[var(--ink)] tracking-[-0.02em] leading-[1.05] mb-4">
            AI-powered solutions for<br />
            <em className="italic text-[var(--terra)]">modern businesses.</em>
          </h2>
          <p className="text-[16px] text-[var(--muted)] max-w-[500px] leading-[1.85]">From intelligent automation to complete digital platforms, one team handles everything your business needs to grow.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border-[1.5px] border-[var(--border)] rounded-[16px] overflow-hidden mt-16 bg-[var(--border)]">
            <div className="bg-[var(--card)] p-[44px_36px] relative overflow-hidden transition-colors duration-300 hover:bg-[#f0f6f1] group cursor-default after:absolute after:top-0 after:left-0 after:w-[3px] after:h-0 after:bg-[var(--terra)] after:transition-all after:duration-400 hover:after:h-full">
              <div data-aos="fade-up" data-aos-delay="0">
                <div className="font-playfair text-[11px] font-bold text-[var(--sand)] tracking-[0.2em] uppercase mb-7 flex items-center gap-2.5 after:flex-1 after:h-[1px] after:bg-[var(--border)]">01</div>
                <span className="block mb-5 text-[var(--terra)]"><Globe size={32} /></span>
                <h3 className="font-space text-[19px] font-bold text-[var(--ink)] mb-3 tracking-[-0.01em]">Website Development</h3>
                <p className="text-[13.5px] text-[var(--muted)] leading-[1.8] mb-[22px]">
                  Fast, mobile-first websites that make your business look credible and professional: landing pages, e-commerce, portfolios, and school sites. Delivered in 2 weeks.
                </p>
                
              </div>
            </div>
            
            <div className="bg-[var(--ink)] p-[44px_36px] relative overflow-hidden transition-colors duration-300 hover:bg-[#1a2e1a] group cursor-default after:absolute after:top-0 after:left-0 after:w-[3px] after:h-full after:bg-[var(--terra)]">
              <div data-aos="fade-up" data-aos-delay="100">
                <div className="font-playfair text-[11px] font-bold text-[rgba(247,245,240,0.3)] tracking-[0.2em] uppercase mb-7 flex items-center gap-2.5 after:flex-1 after:h-[1px] after:bg-[rgba(255,255,255,0.1)]">02 · Core Focus</div>
                <span className="block mb-5 text-[var(--terra)]"><Bot size={32} /></span>
                <h3 className="font-space text-[19px] font-bold text-[var(--cream)] mb-3 tracking-[-0.01em]">AI Automation</h3>
                <p className="text-[13.5px] text-[rgba(247,245,240,0.65)] leading-[1.8] mb-4">
                  This is where we invest most of our expertise. We design and deploy AI workflows that handle your follow-ups, lead qualification, customer support, reporting, and repetitive tasks, so your team focuses on work that actually matters.
                </p>
                
              </div>
            </div>

            <div className="bg-[var(--card)] p-[44px_36px] relative overflow-hidden transition-colors duration-300 hover:bg-[#f0f6f1] group cursor-default after:absolute after:top-0 after:left-0 after:w-[3px] after:h-0 after:bg-[var(--terra)] after:transition-all after:duration-400 hover:after:h-full">
              <div data-aos="fade-up" data-aos-delay="200">
                <div className="font-playfair text-[11px] font-bold text-[var(--sand)] tracking-[0.2em] uppercase mb-7 flex items-center gap-2.5 after:flex-1 after:h-[1px] after:bg-[var(--border)]">03</div>
                <span className="block mb-5 text-[var(--terra)]"><Package size={32} /></span>
                <h3 className="font-space text-[19px] font-bold text-[var(--ink)] mb-3 tracking-[-0.01em]">ERP Systems</h3>
                <p className="text-[13.5px] text-[var(--muted)] leading-[1.8] mb-[22px]">
                  Manage your entire business from one screen: inventory, billing, HR, accounts, and operations. Built for Indian SMBs who want control without complexity.
                </p>
                
              </div>
            </div>

            <div className="bg-[var(--card)] p-[44px_36px] relative overflow-hidden transition-colors duration-300 hover:bg-[#f0f6f1] group cursor-default after:absolute after:top-0 after:left-0 after:w-[3px] after:h-0 after:bg-[var(--terra)] after:transition-all after:duration-400 hover:after:h-full">
              <div data-aos="fade-up" data-aos-delay="300">
                <div className="font-playfair text-[11px] font-bold text-[var(--sand)] tracking-[0.2em] uppercase mb-7 flex items-center gap-2.5 after:flex-1 after:h-[1px] after:bg-[var(--border)]">04</div>
                <span className="block mb-5 text-[var(--terra)]"><GraduationCap size={32} /></span>
                <h3 className="font-space text-[19px] font-bold text-[var(--ink)] mb-3 tracking-[-0.01em]">LMS Platforms</h3>
                <p className="text-[13.5px] text-[var(--muted)] leading-[1.8] mb-[22px]">
                  Your own online learning platform with video lessons, quizzes, progress tracking, and certificates. Built for schools, coaching centers, and corporate training teams.
                </p>
                
              </div>
            </div>

            <div className="bg-[var(--card)] p-[44px_36px] relative overflow-hidden transition-colors duration-300 hover:bg-[#f0f6f1] group cursor-default after:absolute after:top-0 after:left-0 after:w-[3px] after:h-0 after:bg-[var(--terra)] after:transition-all after:duration-400 hover:after:h-full">
              <div data-aos="fade-up" data-aos-delay="400">
                <div className="font-playfair text-[11px] font-bold text-[var(--sand)] tracking-[0.2em] uppercase mb-7 flex items-center gap-2.5 after:flex-1 after:h-[1px] after:bg-[var(--border)]">05</div>
                <span className="block mb-5 text-[var(--terra)]"><Smartphone size={32} /></span>
                <h3 className="font-space text-[19px] font-bold text-[var(--ink)] mb-3 tracking-[-0.01em]">Mobile Apps</h3>
                <p className="text-[13.5px] text-[var(--muted)] leading-[1.8] mb-[22px]">
                  Android and iOS apps that work beautifully: booking systems, delivery apps, customer portals, and internal tools. Fast, clean, and built for real users.
                </p>
                
              </div>
            </div>

            <div className="bg-[#f0f6f1] p-[44px_36px] relative overflow-hidden transition-colors duration-300 group cursor-default after:absolute after:top-0 after:left-0 after:w-[3px] after:h-0 after:bg-[var(--terra)] after:transition-all after:duration-400 hover:after:h-full">
              <div data-aos="fade-up" data-aos-delay="500">
                <div className="font-playfair text-[11px] font-bold text-[var(--sand)] tracking-[0.2em] uppercase mb-7 flex items-center gap-2.5 after:flex-1 after:h-[1px] after:bg-[var(--border)]">?</div>
                <span className="block mb-5 text-[var(--terra)]"><Lightbulb size={32} /></span>
                <h3 className="font-space text-[19px] font-bold text-[var(--ink)] mb-3 tracking-[-0.01em]">Not Sure Yet?</h3>
                <p className="text-[13.5px] text-[var(--muted)] leading-[1.8] mb-[22px]">
                  Tell us your problem, not the solution. We will figure out the right approach for you in a free 30-minute call. No jargon, no pressure, just clarity.
                </p>
                <a
                  href="#schedule"
                  className="cta-primary mt-2 text-[13px] px-[28px] py-[12px] inline-flex"
                >
                  Book Free Call
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* RESULTS BAND */}
      <section className="bg-[var(--ink2)] py-[88px] px-[5%]" id="results">
        <div className="mx-auto w-full max-w-[1320px] grid grid-cols-1 lg:grid-cols-2 gap-[80px] items-center">
          <div>
            <span className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--terra-light)] mb-4 before:block before:w-6 before:h-[1.5px] before:bg-[var(--terra)]">
              Proven Track Record
            </span>
            <h2 className="font-playfair text-[clamp(36px,5vw,62px)] font-black text-[var(--cream)] tracking-[-0.02em] leading-[1.05] mb-[18px]">
              Numbers that<br />
              <em className="italic text-[var(--terra)]">don&apos;t lie.</em>
            </h2>
            <p className="text-[16px] text-[var(--sage-pale)] leading-[1.85] mb-10 opacity-85">
              Businesses trust us to build, automate, and grow their digital presence. Every project we take on is handled with focus and care, and the results speak for themselves.
            </p>
            <a href="#schedule" className="big-cta inline-flex items-center gap-3 bg-[var(--terra)] text-white px-10 py-[18px] rounded-full text-[15px] font-semibold no-underline transition-all duration-250 hover:bg-[var(--terra-light)] hover:shadow-[0_8px_32px_rgba(196,92,58,0.4)] hover:-translate-y-[3px]">
              I Want Results Too
            </a>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-[2px]">
            <div className="bg-[rgba(255,255,255,0.04)] p-[32px_28px] border border-[rgba(255,255,255,0.07)] relative overflow-hidden transition-colors hover:bg-[rgba(255,255,255,0.07)] before:absolute before:top-0 before:left-0 before:right-0 before:h-[2px] before:bg-gradient-to-r before:from-[var(--terra)] before:to-[var(--terra-light)]" data-aos="fade-up" data-aos-delay="0">
              <div className="font-playfair text-[54px] font-black italic text-center text-[var(--cream)] leading-none">5+</div>
              <div className="text-[12.5px] text-[var(--sage-pale)] mt-4 leading-[1.6] text-center opacity-80">Projects delivered, each with measurable business impact</div>
            </div>
            <div className="bg-[rgba(255,255,255,0.04)] p-[32px_28px] border border-[rgba(255,255,255,0.07)] relative overflow-hidden transition-colors hover:bg-[rgba(255,255,255,0.07)] before:absolute before:top-0 before:left-0 before:right-0 before:h-[2px] before:bg-gradient-to-r before:from-[var(--terra)] before:to-[var(--terra-light)]" data-aos="fade-up" data-aos-delay="100">
              <div className="font-playfair text-[54px] font-black italic text-center text-[var(--cream)] leading-none">5</div>
              <div className="text-[12.5px] text-[var(--sage-pale)] mt-4 leading-[1.6] text-center opacity-80">Service verticals under one expert team</div>
            </div>
            <div className="bg-[rgba(255,255,255,0.04)] p-[32px_28px] border border-[rgba(255,255,255,0.07)] relative overflow-hidden transition-colors hover:bg-[rgba(255,255,255,0.07)] before:absolute before:top-0 before:left-0 before:right-0 before:h-[2px] before:bg-gradient-to-r before:from-[var(--terra)] before:to-[var(--terra-light)]" data-aos="fade-up" data-aos-delay="200">
              <div className="font-playfair text-[54px] font-black italic text-center text-[var(--cream)] leading-none">2wk</div>
              <div className="text-[12.5px] text-[var(--sage-pale)] mt-4 leading-[1.6] text-center opacity-80">Average website delivery timeline</div>
            </div>
            <div className="bg-[rgba(255,255,255,0.04)] p-[32px_28px] border border-[rgba(255,255,255,0.07)] relative overflow-hidden transition-colors hover:bg-[rgba(255,255,255,0.07)] before:absolute before:top-0 before:left-0 before:right-0 before:h-[2px] before:bg-gradient-to-r before:from-[var(--terra)] before:to-[var(--terra-light)]" data-aos="fade-up" data-aos-delay="300">
              <div className="font-playfair text-[54px] font-black italic text-center text-[var(--cream)] leading-none">∞</div>
              <div className="text-[12.5px] text-[var(--sage-pale)] mt-4 leading-[1.6] text-center opacity-80">Post-launch support, we stay with you long after delivery</div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-[var(--cream2)] px-[5%] py-[110px]" id="how">
        <div className="mx-auto w-full max-w-[1320px]">
          <span className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--terra)] mb-4 before:block before:w-6 before:h-[1.5px] before:bg-[var(--terra)]">The Process</span>
          <h2 className="font-playfair text-[clamp(36px,5vw,62px)] font-black text-[var(--ink)] tracking-[-0.02em] leading-[1.05] mb-4">
            Simple. Transparent.<br />
            <em className="italic text-[var(--terra)]">No surprises.</em>
          </h2>
          <p className="text-[16px] text-[var(--muted)] max-w-[500px] leading-[1.85]">From your first message to your product going live — here&apos;s exactly how we work.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-[2px] mt-[64px] bg-[var(--border)]">
            <div className="flex gap-6 items-start bg-[var(--cream)] p-[36px_32px] transition-colors duration-250 hover:bg-white group" data-aos="fade-up" data-aos-delay="0">
              <div className="font-playfair text-[56px] font-black italic text-[var(--sage-pale)] leading-[0.9] shrink-0 min-w-[52px] transition-colors duration-250 group-hover:text-[var(--terra)]">1</div>
              <div>
                <h3 className="font-space text-[16px] font-bold text-[var(--ink)] mb-2">You Tell Us the Problem</h3>
                <p className="text-[13.5px] text-[var(--muted)] leading-[1.8]">
                  Book a free call. Tell us about your business: what is slowing you down, what you need, and what you have already tried. We listen first, pitch later.
                </p>
              </div>
            </div>
            <div className="flex gap-6 items-start bg-[var(--cream)] p-[36px_32px] transition-colors duration-250 hover:bg-white group" data-aos="fade-up" data-aos-delay="100">
              <div className="font-playfair text-[56px] font-black italic text-[var(--sage-pale)] leading-[0.9] shrink-0 min-w-[52px] transition-colors duration-250 group-hover:text-[var(--terra)]">2</div>
              <div>
                <h3 className="font-space text-[16px] font-bold text-[var(--ink)] mb-2">We Build the Plan</h3>
                <p className="text-[13.5px] text-[var(--muted)] leading-[1.8]">
                  We design a clear roadmap with the timeline, budget, and exactly what we will build. You see everything before we start. No hidden surprises.
                </p>
              </div>
            </div>
            <div className="flex gap-6 items-start bg-[var(--cream)] p-[36px_32px] transition-colors duration-250 hover:bg-white group" data-aos="fade-up" data-aos-delay="200">
              <div className="font-playfair text-[56px] font-black italic text-[var(--sage-pale)] leading-[0.9] shrink-0 min-w-[52px] transition-colors duration-250 group-hover:text-[var(--terra)]">3</div>
              <div>
                <h3 className="font-space text-[16px] font-bold text-[var(--ink)] mb-2">We Build. You Watch It Grow.</h3>
                <p className="text-[13.5px] text-[var(--muted)] leading-[1.8]">
                  Regular updates, working demos, and full visibility at every step. You are involved throughout, not just handed a product at the end.
                </p>
              </div>
            </div>
            <div className="flex gap-6 items-start bg-[var(--cream)] p-[36px_32px] transition-colors duration-250 hover:bg-white group" data-aos="fade-up" data-aos-delay="300">
              <div className="font-playfair text-[56px] font-black italic text-[var(--sage-pale)] leading-[0.9] shrink-0 min-w-[52px] transition-colors duration-250 group-hover:text-[var(--terra)]">4</div>
              <div>
                <h3 className="font-space text-[16px] font-bold text-[var(--ink)] mb-2">Launch + Long-Term Support</h3>
                <p className="text-[13.5px] text-[var(--muted)] leading-[1.8]">
                  We go live together, then we stay. Updates, fixes, new features: we are your ongoing technology partner, not a one-time vendor.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="bg-[var(--cream)] px-[5%] py-[110px]" id="industries">
        <div className="mx-auto w-full max-w-[1320px]">
          <span className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--terra)] mb-4 before:block before:w-6 before:h-[1.5px] before:bg-[var(--terra)]">Who We Serve</span>
          <h2 className="font-playfair text-[clamp(36px,5vw,62px)] font-black text-[var(--ink)] tracking-[-0.02em] leading-[1.05] mb-4">
            If you run it,<br />
            <em className="italic text-[var(--terra)]">we can digitise it.</em>
          </h2>
          <p className="text-[16px] text-[var(--muted)] max-w-[500px] leading-[1.85]">We&apos;ve built solutions across sectors. If your business has a process, we can automate or digitise it.</p>
          <div className="flex flex-wrap gap-2.5 mt-14">
            <div className="inline-flex items-center gap-2.5 border-[1.5px] border-[var(--border)] bg-white rounded-full px-6 py-3 text-[13.5px] font-medium text-[var(--text)] transition-all duration-200 cursor-default hover:border-[var(--sage)] hover:bg-[rgba(61,90,62,0.05)] hover:-translate-y-[2px]" data-aos="fade-up" data-aos-delay="0">
              <span className="flex items-center text-[var(--terra)]"><ShoppingBag size={18} /></span> Retail & Boutiques
            </div>
            <div className="inline-flex items-center gap-2.5 border-[1.5px] border-[var(--border)] bg-white rounded-full px-6 py-3 text-[13.5px] font-medium text-[var(--text)] transition-all duration-200 cursor-default hover:border-[var(--sage)] hover:bg-[rgba(61,90,62,0.05)] hover:-translate-y-[2px]" data-aos="fade-up" data-aos-delay="50">
              <span className="flex items-center text-[var(--terra)]"><GraduationCap size={18} /></span> Schools & Colleges
            </div>
            <div className="inline-flex items-center gap-2.5 border-[1.5px] border-[var(--border)] bg-white rounded-full px-6 py-3 text-[13.5px] font-medium text-[var(--text)] transition-all duration-200 cursor-default hover:border-[var(--sage)] hover:bg-[rgba(61,90,62,0.05)] hover:-translate-y-[2px]" data-aos="fade-up" data-aos-delay="100">
              <span className="flex items-center text-[var(--terra)]"><Coffee size={18} /></span> Cafes & Restaurants
            </div>
            <div className="inline-flex items-center gap-2.5 border-[1.5px] border-[var(--border)] bg-white rounded-full px-6 py-3 text-[13.5px] font-medium text-[var(--text)] transition-all duration-200 cursor-default hover:border-[var(--sage)] hover:bg-[rgba(61,90,62,0.05)] hover:-translate-y-[2px]" data-aos="fade-up" data-aos-delay="150">
              <span className="flex items-center text-[var(--terra)]"><Diamond size={18} /></span> Jewellery Brands
            </div>
            <div className="inline-flex items-center gap-2.5 border-[1.5px] border-[var(--border)] bg-white rounded-full px-6 py-3 text-[13.5px] font-medium text-[var(--text)] transition-all duration-200 cursor-default hover:border-[var(--sage)] hover:bg-[rgba(61,90,62,0.05)] hover:-translate-y-[2px]" data-aos="fade-up" data-aos-delay="200">
              <span className="flex items-center text-[var(--terra)]"><Activity size={18} /></span> Clinics & Healthcare
            </div>
            <div className="inline-flex items-center gap-2.5 border-[1.5px] border-[var(--border)] bg-white rounded-full px-6 py-3 text-[13.5px] font-medium text-[var(--text)] transition-all duration-200 cursor-default hover:border-[var(--sage)] hover:bg-[rgba(61,90,62,0.05)] hover:-translate-y-[2px]" data-aos="fade-up" data-aos-delay="250">
              <span className="flex items-center text-[var(--terra)]"><Brain size={18} /></span> Mental Health & Wellness
            </div>
            <div className="inline-flex items-center gap-2.5 border-[1.5px] border-[var(--border)] bg-white rounded-full px-6 py-3 text-[13.5px] font-medium text-[var(--text)] transition-all duration-200 cursor-default hover:border-[var(--sage)] hover:bg-[rgba(61,90,62,0.05)] hover:-translate-y-[2px]" data-aos="fade-up" data-aos-delay="300">
              <span className="flex items-center text-[var(--terra)]"><Building2 size={18} /></span> Real Estate
            </div>
            <div className="inline-flex items-center gap-2.5 border-[1.5px] border-[var(--border)] bg-white rounded-full px-6 py-3 text-[13.5px] font-medium text-[var(--text)] transition-all duration-200 cursor-default hover:border-[var(--sage)] hover:bg-[rgba(61,90,62,0.05)] hover:-translate-y-[2px]" data-aos="fade-up" data-aos-delay="350">
              <span className="flex items-center text-[var(--terra)]"><Truck size={18} /></span> Logistics
            </div>
            <div className="inline-flex items-center gap-2.5 border-[1.5px] border-[var(--border)] bg-white rounded-full px-6 py-3 text-[13.5px] font-medium text-[var(--text)] transition-all duration-200 cursor-default hover:border-[var(--sage)] hover:bg-[rgba(61,90,62,0.05)] hover:-translate-y-[2px]" data-aos="fade-up" data-aos-delay="400">
              <span className="flex items-center text-[var(--terra)]"><BookOpen size={18} /></span> Coaching Centers
            </div>
            <div className="inline-flex items-center gap-2.5 border-[1.5px] border-[var(--border)] bg-white rounded-full px-6 py-3 text-[13.5px] font-medium text-[var(--text)] transition-all duration-200 cursor-default hover:border-[var(--sage)] hover:bg-[rgba(61,90,62,0.05)] hover:-translate-y-[2px]" data-aos="fade-up" data-aos-delay="450">
              <span className="flex items-center text-[var(--terra)]"><Target size={18} /></span> Startups
            </div>
            <div className="inline-flex items-center gap-2.5 border-[1.5px] border-[var(--border)] bg-white rounded-full px-6 py-3 text-[13.5px] font-medium text-[var(--text)] transition-all duration-200 cursor-default hover:border-[var(--sage)] hover:bg-[rgba(61,90,62,0.05)] hover:-translate-y-[2px]" data-aos="fade-up" data-aos-delay="500">
              <span className="flex items-center text-[var(--terra)]"><Building size={18} /></span> SMBs & Enterprises
            </div>
            <div className="inline-flex items-center gap-2.5 border-[1.5px] border-[var(--border)] bg-white rounded-full px-6 py-3 text-[13.5px] font-medium text-[var(--text)] transition-all duration-200 cursor-default hover:border-[var(--sage)] hover:bg-[rgba(61,90,62,0.05)] hover:-translate-y-[2px]" data-aos="fade-up" data-aos-delay="550">
              <span className="flex items-center text-[var(--terra)]"><Settings size={18} /></span> Manufacturing
            </div>
          </div>
        </div>
      </section>

      {/* TRUST BAR */}
      <section className="bg-[var(--sage)] px-[5%] py-[88px] text-center mb-24">
        <div className="mx-auto w-full max-w-[1320px]">
          <h2 className="font-playfair text-[clamp(36px,5vw,62px)] font-black text-[var(--cream)] tracking-[-0.02em] leading-[1.05] mb-3">Why businesses choose us</h2>
          <p className="text-[rgba(247,245,240,0.7)] text-[16px] mb-14">We are not just developers. We are your AI and technology partner, focused on delivering real business outcomes.</p>
          <div className="flex flex-col md:flex-row justify-center flex-wrap items-center">
            <div className="flex flex-col items-center gap-2 p-[32px_48px] border-b md:border-b-0 md:border-r border-[rgba(255,255,255,0.15)] last:border-0" data-aos="fade-up" data-aos-delay="0">
              <div className="font-playfair text-[52px] font-black italic text-[var(--cream)] leading-none">5+</div>
              <div className="text-[12px] text-[rgba(247,245,240,0.6)] mt-4 uppercase tracking-[0.1em]">Projects Delivered</div>
            </div>
            <div className="flex flex-col items-center gap-2 p-[32px_48px] border-b md:border-b-0 md:border-r border-[rgba(255,255,255,0.15)] last:border-0" data-aos="fade-up" data-aos-delay="100">
              <div className="font-playfair text-[52px] font-black italic text-[var(--cream)] leading-none">100%</div>
              <div className="text-[12px] text-[rgba(247,245,240,0.6)] mt-4 uppercase tracking-[0.1em]">Client Satisfaction</div>
            </div>
            <div className="flex flex-col items-center gap-2 p-[32px_48px] border-b md:border-b-0 md:border-r border-[rgba(255,255,255,0.15)] last:border-0" data-aos="fade-up" data-aos-delay="200">
              <div className="font-playfair text-[52px] font-black italic text-[var(--cream)] leading-none">2wk</div>
              <div className="text-[12px] text-[rgba(247,245,240,0.6)] mt-4 uppercase tracking-[0.1em]">Avg. Delivery</div>
            </div>
            <div className="flex flex-col items-center gap-2 p-[32px_48px] border-b md:border-b-0 md:border-r border-[rgba(255,255,255,0.15)] last:border-0" data-aos="fade-up" data-aos-delay="300">
              <div className="font-playfair text-[52px] font-black italic text-[var(--cream)] leading-none">24/7</div>
              <div className="text-[12px] text-[rgba(247,245,240,0.6)] mt-4 uppercase tracking-[0.1em]">Support</div>
            </div>
            <div className="flex flex-col items-center gap-2 p-[32px_48px] border-b md:border-b-0 md:border-r border-[rgba(255,255,255,0.15)] last:border-0" data-aos="fade-up" data-aos-delay="400">
              <div className="font-playfair text-[52px] font-black italic text-[var(--cream)] leading-none">5★</div>
              <div className="text-[12px] text-[rgba(247,245,240,0.6)] mt-4 uppercase tracking-[0.1em]">Client Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* SCHEDULE CALL */}
      <div className="mx-[5%] mb-[110px] rounded-[20px] bg-[var(--ink)] border border-[rgba(247,245,240,0.06)] p-[56px_32px] md:p-[88px_72px] relative overflow-hidden text-center max-w-[1320px] xl:mx-auto before:absolute before:inset-0 before:bg-[repeating-linear-gradient(-55deg,transparent,transparent_60px,rgba(247,245,240,0.015)_60px,rgba(247,245,240,0.015)_61px)]" id="schedule">
        <div className="absolute -top-[120px] -left-[80px] w-[400px] h-[400px] rounded-full bg-[radial-gradient(circle,rgba(196,92,58,0.12)_0%,transparent_70%)]"></div>
        <div className="absolute -bottom-[120px] -right-[80px] w-[400px] h-[400px] rounded-full bg-[radial-gradient(circle,rgba(61,90,62,0.15)_0%,transparent_70%)]"></div>
        <div className="relative z-[1]">
          <div className="inline-flex items-center gap-2.5 border border-[rgba(200,219,201,0.25)] bg-[rgba(200,219,201,0.07)] rounded-[4px] px-5 py-2 text-[11px] font-semibold text-[var(--sage-pale)] tracking-[0.14em] uppercase mb-8">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--terra)] animate-[livepulse_1.8s_infinite]"></span>
            Free · No Commitment · 30 Minutes
          </div>
          <h2 className="font-playfair text-[clamp(36px,4.5vw,68px)] font-black italic text-[var(--cream)] mb-5 max-w-[720px] mx-auto leading-[1.05]">
            Let&apos;s find the hours<br />
            your business is wasting.
          </h2>
          <p className="text-[17px] text-[rgba(247,245,240,0.6)] mb-12 max-w-[480px] mx-auto leading-[1.85]">
            In a 30-minute call, we identify exactly which parts of your workflow can be automated or improved with AI. Free, practical, and no obligation.
          </p>
          <a href="#contact" className="inline-flex items-center gap-3.5 bg-[var(--terra)] text-white px-14 py-[22px] rounded-full text-[14px] font-semibold no-underline shadow-[0_8px_40px_rgba(196,92,58,0.35)] transition-all duration-250 hover:bg-[var(--terra-light)] hover:shadow-[0_14px_56px_rgba(196,92,58,0.5)] hover:-translate-y-1 mb-6">
            Schedule Your Free Call
          </a>
          <br />
          <p className="text-[13px] text-[rgba(247,245,240,0.4)]">
            We respond within <span className="text-[var(--terra-light)]">2 hours</span> · Slots are limited, book yours today
          </p>
        </div>
      </div>

      {/* CONTACT */}
      <section className="bg-[var(--cream)] px-[5%] ]" id="contact">
        <div className="mx-auto w-full max-w-[1320px]">
          <span className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--terra)] mb-4 before:block before:w-6 before:h-[1.5px] before:bg-[var(--terra)]">Get In Touch</span>
          <h2 className="font-playfair text-[clamp(36px,5vw,62px)] font-black text-[var(--ink)] tracking-[-0.02em] leading-[1.05] mb-4">
            Let&apos;s talk about<br />
            <em className="italic text-[var(--terra)]">your business.</em>
          </h2>
          <p className="text-[16px] text-[var(--muted)] max-w-[500px] leading-[1.85]">Fill this in and we&apos;ll reach out within 2 hours, or WhatsApp us directly, whichever is easier for you.</p>
          <div className="grid grid-cols-1 md:grid-cols-[1fr_1.1fr] gap-[72px] items-start mt-16">
            <div className="flex flex-col">
              <h3 className="font-playfair text-[32px] font-black text-[var(--ink)] mb-3.5 tracking-[-0.02em]">Reach us directly</h3>
              <p className="text-[15px] text-[var(--muted)] leading-[1.85] mb-9">
                We work with businesses across India. Whether you need AI automation, a new website, or a complete digital system, we&apos;re here to help you get there.
              </p>
              <div className="flex gap-4 items-center p-[18px_22px] bg-white border-[1.5px] border-[var(--border)] rounded-[12px] mb-3 transition-all duration-200 hover:border-[var(--sage)] hover:shadow-[0_4px_16px_rgba(61,90,62,0.08)]" data-aos="fade-up">
                <div className="w-[44px] h-[44px] rounded-[10px] shrink-0 bg-[rgba(61,90,62,0.08)] flex items-center justify-center text-[18px] text-[var(--terra)]"><Phone size={20} /></div>
                <div>
                  <strong className="text-[10.5px] text-[var(--sage)] block mb-0.5 uppercase tracking-[0.1em] font-semibold">WhatsApp / Phone</strong>
                  <span className="text-[14.5px] text-[var(--text)] no-underline">+91 XXXXX XXXXX</span>
                </div>
              </div>
              <div className="flex gap-4 items-center p-[18px_22px] bg-white border-[1.5px] border-[var(--border)] rounded-[12px] mb-3 transition-all duration-200 hover:border-[var(--sage)] hover:shadow-[0_4px_16px_rgba(61,90,62,0.08)]" data-aos="fade-up" data-aos-delay="100">
                <div className="w-[44px] h-[44px] rounded-[10px] shrink-0 bg-[rgba(61,90,62,0.08)] flex items-center justify-center text-[18px] text-[var(--terra)]"><Mail size={20} /></div>
                <div>
                  <strong className="text-[10.5px] text-[var(--sage)] block mb-0.5 uppercase tracking-[0.1em] font-semibold">Email</strong>
                  <a href="mailto:hello@sovatech.in" className="text-[14.5px] text-[var(--text)] no-underline">hello@sovatech.in</a>
                </div>
              </div>
              <div className="flex gap-4 items-center p-[18px_22px] bg-white border-[1.5px] border-[var(--border)] rounded-[12px] mb-3 transition-all duration-200 hover:border-[var(--sage)] hover:shadow-[0_4px_16px_rgba(61,90,62,0.08)]" data-aos="fade-up" data-aos-delay="200">
                <div className="w-[44px] h-[44px] rounded-[10px] shrink-0 bg-[rgba(61,90,62,0.08)] flex items-center justify-center text-[18px] text-[var(--terra)]"><MapPin size={20} /></div>
                <div>
                  <strong className="text-[10.5px] text-[var(--sage)] block mb-0.5 uppercase tracking-[0.1em] font-semibold">Location</strong>
                  <span className="text-[14.5px] text-[var(--text)] no-underline">Tamil Nadu, India</span>
                </div>
              </div>
              <div className="flex gap-4 items-center p-[18px_22px] bg-white border-[1.5px] border-[var(--border)] rounded-[12px] mb-3 transition-all duration-200 hover:border-[var(--sage)] hover:shadow-[0_4px_16px_rgba(61,90,62,0.08)]" data-aos="fade-up" data-aos-delay="300">
                <div className="w-[44px] h-[44px] rounded-[10px] shrink-0 bg-[rgba(61,90,62,0.08)] flex items-center justify-center text-[18px] text-[var(--terra)]"><Zap size={20} /></div>
                <div>
                  <strong className="text-[10.5px] text-[var(--sage)] block mb-0.5 uppercase tracking-[0.1em] font-semibold">Response Time</strong>
                  <span className="text-[14.5px] text-[var(--text)] no-underline">Within 2 hours, always</span>
                </div>
              </div>
            </div>
            <div className="bg-white border-[1.5px] border-[var(--border)] rounded-[16px] p-[22px] lg:p-[40px]">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-[14px]">
                <div>
                  <label className="text-[11px] font-semibold text-[var(--muted)] uppercase tracking-[0.1em] block mb-2">Your Name</label>
                  <input className="w-full bg-[var(--cream)] border-[1.5px] border-[var(--border)] rounded-[10px] p-[14px_18px] text-[14px] font-inter text-[var(--text)] outline-none transition-colors duration-200 focus:border-[var(--sage)] focus:bg-white mb-5" type="text" placeholder="Your full name" />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-[var(--muted)] uppercase tracking-[0.1em] block mb-2">WhatsApp Number</label>
                  <input className="w-full bg-[var(--cream)] border-[1.5px] border-[var(--border)] rounded-[10px] p-[14px_18px] text-[14px] font-inter text-[var(--text)] outline-none transition-colors duration-200 focus:border-[var(--sage)] focus:bg-white mb-5" type="tel" placeholder="+91 XXXXX XXXXX" />
                </div>
              </div>
              <label className="text-[11px] font-semibold text-[var(--muted)] uppercase tracking-[0.1em] block mb-2">Email Address</label>
              <input className="w-full bg-[var(--cream)] border-[1.5px] border-[var(--border)] rounded-[10px] p-[14px_18px] text-[14px] font-inter text-[var(--text)] outline-none transition-colors duration-200 focus:border-[var(--sage)] focus:bg-white mb-5" type="email" placeholder="your@email.com" />
              <label className="text-[11px] font-semibold text-[var(--muted)] uppercase tracking-[0.1em] block mb-2">What do you need?</label>
              <select className="w-full bg-[var(--cream)] border-[1.5px] border-[var(--border)] rounded-[10px] p-[14px_18px] text-[14px] font-inter text-[var(--text)] outline-none transition-colors duration-200 focus:border-[var(--sage)] focus:bg-white mb-5">
                <option value="">Choose a service...</option>
                <option>Website Development</option>
                <option>AI Automation</option>
                <option>ERP System</option>
                <option>LMS Platform</option>
                <option>Mobile App</option>
                <option>Not sure, let&apos;s talk</option>
              </select>
              <label className="text-[11px] font-semibold text-[var(--muted)] uppercase tracking-[0.1em] block mb-2">Tell us about your business</label>
              <textarea
                className="w-full bg-[var(--cream)] border-[1.5px] border-[var(--border)] rounded-[10px] p-[14px_18px] text-[14px] font-inter text-[var(--text)] outline-none transition-colors duration-200 focus:border-[var(--sage)] focus:bg-white mb-5 min-h-[110px] resize-y"
                placeholder="What does your business do? What problem are you trying to solve? Any budget in mind?"
              ></textarea>
              <button className="w-full bg-[var(--ink)] text-[var(--cream)] border-none rounded-full p-[17px] text-[15px] font-semibold cursor-pointer font-space tracking-[0.04em] transition-all duration-250 hover:bg-[var(--sage)] hover:-translate-y-0.5 hover:shadow-[0_8px_28px_rgba(61,90,62,0.25)]">Schedule My Free Call </button>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="mt-[110px] bg-[var(--ink)] p-[72px_5%_32px]">
        <div className="mx-auto w-full max-w-[1320px]">
          <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr_1fr] gap-[48px] mb-[56px]">
            <div>
              <a className="font-playfair text-[22px] font-black text-[var(--cream)] no-underline tracking-[-0.02em]" href="#">
                SOVA<em className="italic text-[var(--terra)]"> Tech</em>
              </a>
              <p className="text-[13.5px] text-[rgba(247,245,240,0.45)] leading-[1.85] mt-4 max-w-[260px]">
                AI automation and digital solutions for growing businesses. Websites, ERP, LMS, Apps, all under one expert team.
              </p>
              <div className="flex gap-2.5 mt-5">
                <a className="w-[38px] h-[38px] rounded-[10px] bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.08)] flex items-center justify-center text-[rgba(247,245,240,0.5)] no-underline text-[16px] font-semibold transition-colors duration-200 hover:bg-[rgba(61,90,62,0.3)] hover:text-[var(--sage-pale)]" href="#">in</a>
                <a className="w-[38px] h-[38px] rounded-[10px] bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.08)] flex items-center justify-center text-[rgba(247,245,240,0.5)] no-underline text-[16px] font-semibold transition-colors duration-200 hover:bg-[rgba(61,90,62,0.3)] hover:text-[var(--sage-pale)]" href="#">ig</a>
                <a className="w-[38px] h-[38px] rounded-[10px] bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.08)] flex items-center justify-center text-[rgba(247,245,240,0.5)] no-underline text-[16px] font-semibold transition-colors duration-200 hover:bg-[rgba(61,90,62,0.3)] hover:text-[var(--sage-pale)]" href="#">wa</a>
                <a className="w-[38px] h-[38px] rounded-[10px] bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.08)] flex items-center justify-center text-[rgba(247,245,240,0.5)] no-underline text-[16px] font-semibold transition-colors duration-200 hover:bg-[rgba(61,90,62,0.3)] hover:text-[var(--sage-pale)]" href="#">yt</a>
              </div>
            </div>
            <div>
              <h4 className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[var(--sage-pale)] mb-5 opacity-70">Services</h4>
              <ul className="list-none flex flex-col gap-3 p-0 m-0">
                <li><a className="text-[13.5px] text-[rgba(247,245,240,0.4)] no-underline transition-colors duration-200 hover:text-[var(--cream)]" href="#services">Website Development</a></li>
                <li><a className="text-[13.5px] text-[rgba(247,245,240,0.4)] no-underline transition-colors duration-200 hover:text-[var(--cream)]" href="#services">AI Automation</a></li>
                <li><a className="text-[13.5px] text-[rgba(247,245,240,0.4)] no-underline transition-colors duration-200 hover:text-[var(--cream)]" href="#services">ERP Systems</a></li>
                <li><a className="text-[13.5px] text-[rgba(247,245,240,0.4)] no-underline transition-colors duration-200 hover:text-[var(--cream)]" href="#services">LMS Platforms</a></li>
                <li><a className="text-[13.5px] text-[rgba(247,245,240,0.4)] no-underline transition-colors duration-200 hover:text-[var(--cream)]" href="#services">Mobile Apps</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[var(--sage-pale)] mb-5 opacity-70">Company</h4>
              <ul className="list-none flex flex-col gap-3 p-0 m-0">
                <li><a className="text-[13.5px] text-[rgba(247,245,240,0.4)] no-underline transition-colors duration-200 hover:text-[var(--cream)]" href="#results">Results</a></li>
                <li><a className="text-[13.5px] text-[rgba(247,245,240,0.4)] no-underline transition-colors duration-200 hover:text-[var(--cream)]" href="#how">How We Work</a></li>
                <li><a className="text-[13.5px] text-[rgba(247,245,240,0.4)] no-underline transition-colors duration-200 hover:text-[var(--cream)]" href="#industries">Industries</a></li>
                <li><a className="text-[13.5px] text-[rgba(247,245,240,0.4)] no-underline transition-colors duration-200 hover:text-[var(--cream)]" href="#schedule">Schedule a Call</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[var(--sage-pale)] mb-5 opacity-70">Contact</h4>
              <ul className="list-none flex flex-col gap-3 p-0 m-0">
                <li><a className="text-[13.5px] text-[rgba(247,245,240,0.4)] no-underline transition-colors duration-200 hover:text-[var(--cream)]" href="#">+91 XXXXX XXXXX</a></li>
                <li><a className="text-[13.5px] text-[rgba(247,245,240,0.4)] no-underline transition-colors duration-200 hover:text-[var(--cream)]" href="#">hello@sovatech.in</a></li>
                <li><a className="text-[13.5px] text-[rgba(247,245,240,0.4)] no-underline transition-colors duration-200 hover:text-[var(--cream)]" href="#">Tamil Nadu, India</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-[rgba(255,255,255,0.07)] pt-7 flex justify-between items-center text-[12px] text-[rgba(247,245,240,0.3)]">
            <span>© 2025 SOVA Tech. All rights reserved.</span>
            
          </div>
        </div>
      </footer>
    </>
  );
}
