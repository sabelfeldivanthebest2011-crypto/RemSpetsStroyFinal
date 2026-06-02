/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent, useTransform, useSpring } from "motion/react";
import Lenis from "lenis";
import {
  servicesData,
  processStepsData,
  advantagesData,
  documentsData,
  partnersData,
  soutData,
} from "./data";

function StepIllustration({ stepId }: { stepId: string }) {
  const baseClass = "w-full h-full bg-[#1e2325] flex items-center justify-center relative overflow-hidden group-hover:brightness-110 transition-all duration-300";
  
  const GridOverlay = () => (
    <div className="absolute inset-0 opacity-[0.25]" style={{
      backgroundImage: "linear-gradient(to right, rgba(56,82,149,0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(56,82,149,0.1) 1px, transparent 1px)",
      backgroundSize: "16px 16px"
    }} />
  );

  const CircleGlow = () => (
    <div className="absolute w-20 h-20 rounded-full bg-industrial-blue/10 blur-xl pointer-events-none group-hover:bg-industrial-blue/20 transition-all duration-300" />
  );

  switch (stepId) {
    case "step-1": // Заявка
      return (
        <div className={baseClass}>
          <GridOverlay />
          <CircleGlow />
          <svg className="w-10 h-10 text-[#bdc5c8] group-hover:text-industrial-blue transition-all duration-300 relative z-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
        </div>
      );
    case "step-2": // Консультация
      return (
        <div className={baseClass}>
          <GridOverlay />
          <CircleGlow />
          <svg className="w-10 h-10 text-[#bdc5c8] group-hover:text-industrial-blue transition-all duration-300 relative z-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
        </div>
      );
    case "step-3": // Смета
      return (
        <div className={baseClass}>
          <GridOverlay />
          <CircleGlow />
          <svg className="w-10 h-10 text-[#bdc5c8] group-hover:text-industrial-blue transition-all duration-300 relative z-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 11h.01M12 14h.01M15 11h.01M12 7h.01M15 3h4a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h4" />
          </svg>
        </div>
      );
    case "step-4": // Договор
      return (
        <div className={baseClass}>
          <GridOverlay />
          <CircleGlow />
          <svg className="w-10 h-10 text-[#bdc5c8] group-hover:text-industrial-blue transition-all duration-300 relative z-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        </div>
      );
    case "step-5": // Работы
      return (
        <div className={baseClass}>
          <GridOverlay />
          <CircleGlow />
          <svg className="w-10 h-10 text-[#bdc5c8] group-hover:text-industrial-blue transition-all duration-300 relative z-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </div>
      );
    case "step-6": // Сдача
      return (
        <div className={baseClass}>
          <GridOverlay />
          <CircleGlow />
          <svg className="w-10 h-10 text-[#bdc5c8] group-hover:text-industrial-blue transition-all duration-300 relative z-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
      );
    default:
      return (
        <div className={baseClass}>
          <GridOverlay />
          <CircleGlow />
        </div>
      );
  }
}

function ProjectIllustration({ projectId }: { projectId: string }) {
  const baseClass = "w-full h-full bg-[#181f21] flex flex-col justify-center items-center relative overflow-hidden group-hover:brightness-105 transition-all duration-500 p-8";
  
  const TechGrid = () => (
    <div className="absolute inset-0 opacity-[0.1]" style={{
      backgroundImage: "linear-gradient(to right, rgba(56,82,149,0.15) 1px, transparent 1px), linear-gradient(to bottom, rgba(56,82,149,0.15) 1px, transparent 1px)",
      backgroundSize: "24px 24px"
    }} />
  );

  const Glow = () => (
    <div className="absolute w-44 h-44 rounded-full bg-industrial-blue/5 blur-3xl pointer-events-none group-hover:bg-industrial-blue/10 transition-all duration-500" />
  );

  if (projectId === "pumping") {
    return (
      <div className={baseClass}>
        <TechGrid />
        <Glow />
        <div className="relative z-10 w-full max-w-sm flex flex-col gap-4 text-center">
          <svg className="w-14 h-14 text-industrial-blue mx-auto animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
          </svg>
          <div className="space-y-1">
            <span className="text-[9px] font-mono text-industrial-blue tracking-widest block font-medium">[ ГИДРАВЛИЧЕСКИЙ КОНТУР ]</span>
            <div className="text-sm font-bold text-white uppercase tracking-tight font-sans">SYS_PUMP_STATION_B4</div>
            <p className="text-[10px] font-mono text-[#bdc5c8] opacity-60">PRESSURE: 12.4 BAR | REVOLUTIONS: 2900 RPM | TEMP: 42°C</p>
          </div>
          <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden relative">
            <div className="bg-industrial-blue h-full rounded-full w-4/5 animate-[pulse_2s_infinite]" />
          </div>
        </div>
        <div className="absolute top-4 left-4 font-mono text-[8.5px] text-[#bdc5c8]/30">[CAD SCHEMATIC DESIGN]</div>
      </div>
    );
  } else {
    return (
      <div className={baseClass}>
        <TechGrid />
        <Glow />
        <div className="relative z-10 w-full max-w-sm flex flex-col gap-4 text-center">
          <svg className="w-14 h-14 text-industrial-blue mx-auto opacity-90" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
          </svg>
          <div className="space-y-1">
            <span className="text-[9px] font-mono text-industrial-blue tracking-widest block font-medium">[ ГЕОДЕЗИЧЕСКАЯ СЕТКА ]</span>
            <div className="text-sm font-bold text-white uppercase tracking-tight font-sans">AREA_LANDSCAPE_ZONE_G</div>
            <p className="text-[10px] font-mono text-[#bdc5c8] opacity-60">SCALE: 1:250 | ELEVATION: +114.50 | SLOPE: 2.5%</p>
          </div>
          <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden relative">
            <div className="bg-industrial-blue h-full rounded-full w-[92%] animate-[pulse_2s_infinite]" />
          </div>
        </div>
        <div className="absolute top-4 left-4 font-mono text-[8.5px] text-[#bdc5c8]/30">[GEODESIC MAP DATA]</div>
      </div>
    );
  }
}

export default function App() {
  // Navigation states
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [showHeader, setShowHeader] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showRequisites, setShowRequisites] = useState(false);
  const [showSout, setShowSout] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  
  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };
  
  const lastScrollY = useRef(0);
  const lenisRef = useRef<Lenis | null>(null);

  // Block body scroll when requisites or SOUT modal is active
  useEffect(() => {
    if (showRequisites || showSout) {
      document.body.classList.add("modal-open");
    } else {
      document.body.classList.remove("modal-open");
    }
    return () => {
      document.body.classList.remove("modal-open");
    };
  }, [showRequisites, showSout]);

  // Handle Escape key to close modals
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setShowRequisites(false);
        setShowSout(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Clean and robust Yandex Maps initializer
  useEffect(() => {
    let mapInstance: any = null;
    let isMounted = true;

    const initYandexMap = () => {
      const ymaps = (window as any).ymaps;
      if (!ymaps) return;

      const mapContainer = document.getElementById("remspetsstroy-yandex-map");
      if (!mapContainer) return;

      // Prevent duplicate initialization on the same DOM node
      if ((mapContainer as any)._ymaps_initialized) return;

      ymaps.ready(() => {
        if (!isMounted) return;

        const el = document.getElementById("remspetsstroy-yandex-map");
        if (!el) return;
        if ((el as any)._ymaps_initialized) return;

        try {
          // Clear container to avoid visual duplication
          el.innerHTML = "";

          // Абсолютно точные координаты здания Музейная, 10
          const finalCoordinates = [53.768927, 87.099716];

          // Создаем карту и центрируем её по найденным координатам
          mapInstance = new ymaps.Map("remspetsstroy-yandex-map", {
            center: finalCoordinates,
            zoom: 16,
            controls: ["zoomControl", "fullscreenControl"]
          });

          // Отключаем зум колесиком мыши
          mapInstance.behaviors.disable("scrollZoom");

          // Создаем оранжевую метку ровно по этому адресу
          const myPlacemark = new ymaps.Placemark(finalCoordinates, {
            balloonContentHeader: "<strong>ООО «РемСпецСтрой»</strong>",
            balloonContentBody: "г. Новокузнецк, ул. Музейная, 10",
            hintContent: "ООО «РемСпецСтрой»"
          }, {
            preset: "islands#orangeDotIcon"
          });

          // Добавляем метку на карту
          mapInstance.geoObjects.add(myPlacemark);

          // Mark container as initialized
          (el as any)._ymaps_initialized = true;
        } catch (err) {
          console.error("Yandex Maps loader error:", err);
        }
      });
    };

    // Periodically poll for ymaps load
    const intervalId = setInterval(() => {
      if ((window as any).ymaps && (window as any).ymaps.ready) {
        clearInterval(intervalId);
        initYandexMap();
      }
    }, 150);

    // If ymaps is already loaded, initialize immediately
    if ((window as any).ymaps && (window as any).ymaps.ready) {
      clearInterval(intervalId);
      initYandexMap();
    }

    return () => {
      isMounted = false;
      clearInterval(intervalId);
      if (mapInstance && typeof mapInstance.destroy === "function") {
        try {
          mapInstance.destroy();
        } catch (e) {
          // Silence cleanup events on unmount
        }
      }
      const el = document.getElementById("remspetsstroy-yandex-map");
      if (el) {
        (el as any)._ymaps_initialized = false;
      }
    };
  }, []);

  // Lenis Inertial Smooth Scrolling Hook
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), 
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  // Motion useScroll hook for Smart Header and Parallax effects
  const { scrollY } = useScroll();

  // Custom Transform equations for subtle, performance-optimized parallax
  const yHeroImage = useTransform(scrollY, [0, 800], [0, 60]);
  const yHeroGrid = useTransform(scrollY, [0, 800], [0, -35]);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const isDown = latest > lastScrollY.current;
    
    // Header styling based on scroll depth
    if (latest > 80) {
      setIsScrolled(true);
      // Smart hide-on-scroll logic
      if (isDown && latest > 250) {
        setShowHeader(false); // Hide when scrolling down
      } else {
        setShowHeader(true); // Show on scroll up
      }
    } else {
      setIsScrolled(false);
      setShowHeader(true);
    }
    lastScrollY.current = latest;
  });

  // Precise scrollspy calculating closest active screen sector
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "about", "services", "projects", "process", "team", "advantages", "documents", "contacts"];
      const scrollPosition = window.scrollY + window.innerHeight * 0.40; // Mid-screen trigger

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Trigger initial computation
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Handle smooth anchor clicks using Lenis controller
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>, targetId: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.getElementById(targetId);
    if (element) {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(element, {
          offset: -80,
          duration: 1.2,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        });
      } else {
        const offset = 80;
        const bodyRect = document.body.getBoundingClientRect().top;
        const elementRect = element.getBoundingClientRect().top;
        const elementPosition = elementRect - bodyRect;
        const offsetPosition = elementPosition - offset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth"
        });
      }
    }
  };

  // Modern Animation Presets for Framer Motion
  const revealContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.1,
      }
    }
  } as any;

  const revealItem = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1] // Elegant cubic-bezier
      }
    }
  } as any;

  const textReveal = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] }
    }
  } as any;

  return (
    <div className="font-body-md text-body-md text-on-surface bg-surface antialiased selection:bg-industrial-blue selection:text-white min-h-screen flex flex-col justify-between overflow-x-hidden">
      
      {/* Smart TopAppBar Header */}
      <motion.header 
        animate={{ 
          y: showHeader ? 0 : -85,
          backgroundColor: isScrolled ? "rgba(249, 249, 249, 0.88)" : "rgba(249, 249, 249, 0)",
          borderBottomColor: isScrolled ? "rgba(195, 199, 200, 0.35)" : "rgba(195, 199, 200, 0)",
          boxShadow: isScrolled ? "0 4px 30px rgba(0, 0, 0, 0.02)" : "0 4px 30px rgba(0, 0, 0, 0)"
        }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 right-0 w-full z-50 backdrop-blur-md border-b"
        style={{ borderBottomWidth: "1px" }}
      >
        <div className="flex justify-between items-center max-w-max-width mx-auto px-margin-desktop h-20 md:px-margin-desktop px-margin-mobile">
          
          {/* Brand Logo */}
          <div 
            onClick={() => lenisRef.current?.scrollTo(0, { duration: 1.2 })}
            className="font-headline-md text-headline-md font-bold text-primary flex items-center gap-2.5 shrink-0 select-none cursor-pointer group"
          >
            <img 
              src="/images/logo.png" 
              alt="РемСпецСтрой" 
              className="h-[30px] md:h-[40px] w-auto object-contain select-none shrink-0 transition-opacity duration-300 hover:opacity-85"
            />
            <span className="tracking-tight text-xl font-extrabold uppercase">РемСпецСтрой</span>
          </div>

          {/* Navigation Links (Desktop with sliding underline animation) */}
          <nav className="hidden xl:flex flex-1 justify-center items-center h-full gap-7">
            {[
              { id: "home", label: "Главная" },
              { id: "about", label: "О нас" },
              { id: "services", label: "Услуги" },
              { id: "projects", label: "Проекты" },
              { id: "process", label: "Процесс" },
              { id: "team", label: "Команда" },
              { id: "advantages", label: "Преимущества" },
              { id: "documents", label: "Документы" },
              { id: "contacts", label: "Контакты" },
            ].map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  onClick={(e) => handleNavClick(e, link.id)}
                  href={`#${link.id}`}
                  className={`relative font-body-md text-[13px] uppercase tracking-wider transition-colors duration-300 cursor-pointer py-1.5 hover:text-industrial-blue ${
                    isActive ? "text-industrial-blue font-bold" : "text-on-surface-variant font-medium"
                  }`}
                >
                  <span className="relative z-10">{link.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-industrial-blue"
                      transition={{ type: "spring", stiffness: 350, damping: 28 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Header Action Button */}
          <div className="flex items-center gap-4 shrink-0">
            {/* Mobile hamburger menu toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2 rounded text-primary hover:bg-surface-container transition-all cursor-pointer"
              aria-label="Toggle Navigation Menu"
            >
              <span className="material-symbols-outlined text-3xl">
                {mobileMenuOpen ? "close" : "menu"}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile slide drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="xl:hidden border-t border-outline-variant bg-surface overflow-hidden absolute w-full left-0 z-50 shadow-md"
            >
              <div className="flex flex-col p-5 gap-2 bg-surface">
                {[
                  { id: "home", label: "Главная" },
                  { id: "about", label: "О нас" },
                  { id: "services", label: "Услуги" },
                  { id: "projects", label: "Проекты" },
                  { id: "process", label: "Процесс" },
                  { id: "team", label: "Команда" },
                  { id: "advantages", label: "Преимущества" },
                  { id: "documents", label: "Документы" },
                  { id: "contacts", label: "Контакты" },
                ].map((link) => (
                  <a
                    key={link.id}
                    onClick={(e) => handleNavClick(e, link.id)}
                    href={`#${link.id}`}
                    className={`block py-3 px-4 text-xs font-bold rounded uppercase tracking-wider transition-all ${
                      activeSection === link.id 
                        ? "bg-industrial-blue/10 text-industrial-blue" 
                        : "text-primary hover:bg-surface-container"
                    }`}
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      <main className="flex-grow">
        
        {/* Hero Section */}
        <section id="home" className="relative pt-24 pb-16 overflow-hidden min-h-screen flex items-center bg-surface">
          <div className="max-w-max-width mx-auto px-margin-desktop md:px-margin-desktop px-margin-mobile grid grid-cols-1 md:grid-cols-12 gap-gutter items-center relative z-10 w-full">
            
            {/* Left Narrative Frame */}
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={revealContainer}
              className="col-span-1 md:col-span-6 space-y-8 relative z-20"
            >
              <motion.div variants={textReveal} className="inline-flex items-center gap-2 bg-industrial-blue/10 border border-industrial-blue/30 text-industrial-blue font-mono-technical text-[11px] font-medium uppercase tracking-widest px-3 py-1 rounded">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-industrial-lightblue animate-pulse" />
                Строительство высшего стандарта
              </motion.div>

              <motion.h1 
                variants={textReveal}
                className="font-headline-xl text-3xl md:text-5xl text-primary font-bold max-w-2xl select-text tracking-[0.015em] leading-[1.1] md:leading-[1.15]"
              >
                Комплексное проектирование и строительство промышленных объектов
              </motion.h1>
              
              <motion.p 
                variants={textReveal}
                className="font-body-lg text-sm md:text-base text-on-surface-variant max-w-xl select-text leading-relaxed font-medium"
              >
                Профессиональный подход к реализации сложных инженерных задач любой сложности. От концепции до сдачи объекта в эксплуатацию и гарантированным качеством СНиП.
              </motion.p>
              
              <motion.div variants={textReveal} className="flex flex-wrap gap-4 pt-4">
                <button
                  onClick={(e) => handleNavClick(e, "contacts")}
                  className="bg-industrial-blue text-white font-label-sm text-xs uppercase px-8 py-4 rounded hover:bg-industrial-lightblue transition-colors duration-300 shadow-sm hover:shadow-xs font-bold cursor-pointer hover:-translate-y-0.5 active:translate-y-0"
                >
                  Связаться с нами
                </button>
                <button
                  onClick={(e) => handleNavClick(e, "projects")}
                  className="border border-outline-variant hover:border-industrial-blue text-primary font-label-sm text-xs uppercase px-8 py-4 rounded hover:bg-surface-container-low transition-colors duration-300 inline-block text-center cursor-pointer font-bold hover:-translate-y-0.5 active:translate-y-0"
                >
                  Смотреть проекты
                </button>
              </motion.div>

              {/* Trust Indicators */}
              <motion.div 
                variants={revealContainer}
                className="grid grid-cols-3 gap-6 pt-8 mt-12 border-t border-outline-variant/30 select-none text-left"
              >
                <motion.div variants={textReveal} className="space-y-1">
                  <div className="font-headline-md text-3xl text-primary font-extrabold tracking-tight">20+</div>
                  <div className="font-label-sm text-[10px] text-on-surface-variant uppercase tracking-wider font-bold leading-tight">лет опыта</div>
                </motion.div>
                <motion.div variants={textReveal} className="space-y-1">
                  <div className="font-headline-md text-3xl text-primary font-extrabold tracking-tight">260+</div>
                  <div className="font-label-sm text-[10px] text-on-surface-variant uppercase tracking-wider font-bold leading-tight">км построенных сетей</div>
                </motion.div>
                <motion.div variants={textReveal} className="space-y-1">
                  <div className="font-headline-md text-3xl text-primary font-extrabold tracking-tight">100%</div>
                  <div className="font-label-sm text-[10px] text-on-surface-variant uppercase tracking-wider font-bold leading-tight">сдано объектов в срок</div>
                </motion.div>
              </motion.div>
            </motion.div>

            {/* Industrial Banner block (Right side image with buttery parallax) */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.98, x: 25 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
              className="hidden md:block col-span-1 md:col-span-6 relative h-[420px] md:h-[580px] w-full mt-12 md:mt-0 select-none hero-image-portrait-hide"
            >
              {/* Soft decorative shadows/glow beneath picture */}
              <div className="absolute -inset-1.5 bg-gradient-to-r from-industrial-blue/10 to-transparent blur-2xl rounded opacity-50 z-0 pointer-events-none" />
              
              <div className="absolute inset-0 z-10 bg-surface-container-high border border-outline-variant/50 shadow-xs rounded overflow-hidden">
                <motion.img
                  style={{ y: yHeroImage }}
                  alt="Industrial construction layout"
                  className="w-full h-[calc(100%+80px)] -mt-[40px] object-cover opacity-95 transition-all duration-700 hover:brightness-105"
                  src="/images/compressed_летний-домик.webp"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Suspended Technical Plaque */}
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="absolute -bottom-6 -left-6 bg-surface-container-lowest p-6 border border-outline-variant/60 shadow-xs hidden md:block z-20 rounded"
              >
                <div className="font-mono-technical text-xs text-on-surface-variant mb-2 uppercase tracking-wide font-medium">Текущая статистика</div>
                <div className="font-headline-lg text-4xl text-primary font-extrabold tracking-tight">200+</div>
                <div className="font-label-sm text-[10px] text-industrial-blue uppercase mt-1 tracking-wider font-bold">ШТАТНЫХ СПЕЦИАЛИСТОВ</div>
              </motion.div>
            </motion.div>

          </div>

          {/* Grid decorative backdrop inside Hero */}
          <motion.div
            className="absolute inset-0 z-0 pointer-events-none opacity-[0.035]"
            style={{
              y: yHeroGrid,
              backgroundImage: "linear-gradient(to right, #1a1c1c 1px, transparent 1px), linear-gradient(to bottom, #1a1c1c 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />

          {/* Glowing orbital lights for depth */}
          <motion.div 
            animate={{ 
              x: [0, 45, -45, 0],
              y: [0, -50, 45, 0]
            }}
            transition={{
              duration: 16,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-industrial-blue/5 blur-3xl pointer-events-none z-0"
          />
        </section>

        {/* Partners infinite horizontal scroll */}
        <section className="border-b border-outline-variant/15 bg-surface overflow-hidden py-14 select-none">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-max-width mx-auto px-margin-desktop md:px-margin-desktop px-margin-mobile mb-8"
          >
            <h3 className="font-headline-md text-sm uppercase tracking-widest text-[#5e6264] text-center font-bold">
              Нам доверяют лидеры промышленной отрасли
            </h3>
          </motion.div>
          <div className="flex overflow-hidden w-full relative">
            {/* Gradient fade borders */}
            <div className="absolute left-0 top-0 bottom-0 w-16 md:w-36 bg-gradient-to-r from-surface to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-16 md:w-36 bg-gradient-to-l from-surface to-transparent z-10 pointer-events-none" />
            
            <div className="flex gap-8 shrink-0 animate-marquee py-2 whitespace-nowrap pr-8">
              {partnersData.concat(partnersData).map((partner, idx) => (
                <div
                  key={`partner-${idx}`}
                  className="inline-flex items-center text-primary font-body-md font-semibold tracking-wide text-xs md:text-sm px-6 py-4 bg-surface-container-lowest border border-outline-variant/50 rounded shadow-2xs hover:border-industrial-blue/40 hover:text-industrial-blue transition-all duration-300"
                >
                  <span className="material-symbols-outlined text-industrial-blue mr-2 text-base">corporate_fare</span>
                  {partner}
                </div>
              ))}
            </div>
            {/* Duplicated track for smooth loop */}
            <div className="flex gap-8 shrink-0 animate-marquee py-2 whitespace-nowrap pr-8" aria-hidden="true">
              {partnersData.concat(partnersData).map((partner, idx) => (
                <div
                  key={`partner-dup-${idx}`}
                  className="inline-flex items-center text-primary font-body-md font-semibold tracking-wide text-xs md:text-sm px-6 py-4 bg-surface-container-lowest border border-outline-variant/50 rounded shadow-2xs hover:border-industrial-blue/40 hover:text-industrial-blue transition-all duration-300"
                >
                  <span className="material-symbols-outlined text-industrial-blue mr-2 text-base">corporate_fare</span>
                  {partner}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About Section */}
        <section className="bg-surface py-24 relative overflow-hidden border-b border-outline-variant/15" id="about">
          <div className="max-w-max-width mx-auto px-margin-desktop md:px-margin-desktop px-margin-mobile relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
              
              {/* Blueprint lines backdrop */}
              <div className="absolute inset-0 opacity-[0.035] pointer-events-none">
                <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                  <path d="M50,0 Q180,180 300,100 T450,220" fill="none" stroke="var(--color-industrial-blue)" strokeWidth="1.5" strokeDasharray="4,4" />
                </svg>
              </div>

              <motion.div 
                initial={{ opacity: 0, x: -25 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-7 space-y-8 max-w-2xl font-medium"
              >
                <div className="space-y-6 relative z-10">
                  <motion.div variants={revealItem} className="font-mono-technical text-[10px] uppercase text-industrial-blue tracking-widest font-medium">
                    [ СТАБИЛЬНОСТЬ С 2005 ГОДА ]
                  </motion.div>
                  <motion.h2 
                    variants={revealItem}
                    className="font-headline-lg text-3xl md:text-5xl font-extrabold tracking-tight text-primary leading-tight"
                  >
                    О компании РемСпецСтрой
                  </motion.h2>
                  <motion.p 
                    variants={revealItem}
                    className="font-body-lg text-sm md:text-base text-on-surface-variant leading-relaxed select-text font-medium"
                  >
                    Мы специализируемся на промышленном строительстве, сложных инженерных решениях и прокладке трубопроводов любого уровня сложности с марта 2005 года. Наш подход основан на жестком контроле качества, строгом соблюдении сроков и применении передовых технологий на каждом этапе жизненного цикла объекта.
                  </motion.p>
                  <motion.p 
                    variants={revealItem}
                    className="font-body-md text-xs md:text-sm text-on-surface-variant/85 leading-relaxed select-text"
                  >
                    Имея собственный штат высококвалифицированных инженеров и современный парк техники, мы способны решать задачи любой сложности в качестве генерального подрядчика: от бестраншейной прокладки сетей методом ГНБ (более 260 км сетей) до возведения масштабных очистных сооружений и монтажа высокотехнологичного оборудования.
                  </motion.p>
                </div>
                
                <motion.div 
                  variants={revealContainer}
                  className="mt-8 relative z-10"
                >
                  <ul className="space-y-4 font-body-md text-xs md:text-sm text-primary font-bold">
                    <motion.li variants={revealItem} className="flex items-start gap-3">
                      <span className="text-industrial-blue font-extrabold text-base select-none flex-shrink-0 mt-0.5">✓</span>
                      <span>Членство в СРО Ассоциация «ОСОКО» с правом заключения договоров до 3 млрд руб.</span>
                    </motion.li>
                    <motion.li variants={revealItem} className="flex items-start gap-3 w-full">
                      <span className="text-industrial-blue font-extrabold text-base select-none flex-shrink-0 mt-0.5">✓</span>
                      <span>Допуски к работам на особо опасных, технически сложных и уникальных объектах.</span>
                    </motion.li>
                    <motion.li variants={revealItem} className="flex items-start gap-3 w-full">
                      <span className="text-industrial-blue font-extrabold text-base select-none flex-shrink-0 mt-0.5">✓</span>
                      <span>Аттестация специалистов в НОСТРОЙ, Ростехнадзоре и НАКС (СК, КО, ГО, НГДО).</span>
                    </motion.li>
                    <motion.li variants={revealItem} className="flex items-start gap-3 w-full">
                      <span className="text-industrial-blue font-extrabold text-base select-none flex-shrink-0 mt-0.5">✓</span>
                      <span>Действующая лицензия МЧС РФ и обязательное страхование строительно-монтажных рисков.</span>
                    </motion.li>
                  </ul>
                </motion.div>
              </motion.div>

              {/* Right Column: Информационные плитки и метрики */}
              <motion.div 
                initial={{ opacity: 0, x: 25 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-5 bg-surface-container-low p-8 md:p-12 rounded flex flex-col justify-center relative overflow-hidden group shadow-3xs border border-outline-variant/65 hover:shadow-2xs transition-all duration-400"
              >
                {/* Subtle light pulse background */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-industrial-blue/5 rounded-full blur-3xl pointer-events-none animate-pulse" style={{ animationDuration: '6s' }} />
                
                <div className="space-y-5 relative z-10">
                  
                  {/* Grid of clean matching cards */}
                  <div className="grid grid-cols-2 gap-4">
                    
                    {/* Card 1: Engineers PROFILE */}
                    <div className="bg-surface-container-lowest border border-outline-variant/30 rounded p-5 text-center relative overflow-hidden shadow-3xs hover:border-industrial-blue/40 hover:shadow-2xs transition-all duration-300 min-h-[165px] flex flex-col justify-between items-center group/card">
                      <div className="absolute inset-0 opacity-[0.035] pointer-events-none">
                        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                          <path d="M-10,30 Q80,120 190,50" fill="none" stroke="var(--color-industrial-blue)" strokeWidth="1.5" />
                        </svg>
                      </div>
                      
                      <div className="relative z-10 flex flex-col items-center flex-grow justify-between w-full">
                        <span className="material-symbols-outlined text-3xl text-industrial-blue mb-2 block font-light group-hover/card:scale-110 transition-transform duration-300">
                          engineering
                        </span>
                        <div>
                          <div className="text-3xl font-extrabold text-primary tracking-tight mb-0.5">200+</div>
                          <div className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider leading-tight">ШТАТНЫХ СПЕЦИАЛИСТОВ</div>
                        </div>
                      </div>
                    </div>

                    {/* Card 2: Crane / спецтехника */}
                    <div className="bg-surface-container-lowest border border-outline-variant/30 rounded p-5 text-center relative overflow-hidden shadow-3xs hover:border-industrial-blue/40 hover:shadow-2xs transition-all duration-300 min-h-[165px] flex flex-col justify-between items-center group/card">
                      <div className="absolute inset-0 opacity-[0.035] pointer-events-none">
                        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                          <path d="M80,-10 Q160,110 240,60" fill="none" stroke="var(--color-industrial-blue)" strokeWidth="1" />
                        </svg>
                      </div>
                      
                      <div className="relative z-10 flex flex-col items-center flex-grow justify-between w-full">
                        <span className="material-symbols-outlined text-3xl text-industrial-blue mb-2 block font-light group-hover/card:scale-110 transition-transform duration-300">
                          precision_manufacturing
                        </span>
                        <div>
                          <div className="text-3xl font-extrabold text-primary tracking-tight mb-0.5">45+</div>
                          <div className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider leading-tight">ЕДИНИЦ СПЕЦТЕХНИКИ</div>
                        </div>
                      </div>
                    </div>

                    {/* Card 3: Pipe diameter Cross-section */}
                    <div className="bg-surface-container-lowest border border-outline-variant/30 rounded p-5 text-center relative overflow-hidden shadow-3xs hover:border-industrial-blue/40 hover:shadow-2xs transition-all duration-300 min-h-[165px] flex flex-col justify-between items-center group/card">
                      <div className="absolute inset-0 opacity-[0.035] pointer-events-none">
                        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                          <path d="M10,80 Q90,10 180,90" fill="none" stroke="var(--color-industrial-blue)" strokeWidth="1" />
                        </svg>
                      </div>
                      
                      <div className="relative z-10 flex flex-col items-center flex-grow justify-between w-full">
                        <div className="mb-2 group-hover/card:scale-110 transition-transform duration-300">
                          <svg className="w-8 h-8 text-industrial-blue" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <circle cx="12" cy="12" r="8" />
                            <line x1="4.5" y1="19.5" x2="19.5" y2="4.5" />
                          </svg>
                        </div>
                        <div>
                          <div className="text-2xl font-extrabold text-primary tracking-tight mb-0.5 leading-none">до 2000 мм</div>
                          <div className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider leading-tight mt-1">ДИАМЕТР МОНТИРУЕМЫХ СЕТЕЙ</div>
                        </div>
                      </div>
                    </div>

                    {/* Card 4: ISO Star badge */}
                    <div className="bg-surface-container-lowest border border-outline-variant/30 rounded p-5 text-center relative overflow-hidden shadow-3xs hover:border-industrial-blue/40 hover:shadow-2xs transition-all duration-300 min-h-[165px] flex flex-col justify-between items-center group/card">
                      <div className="absolute inset-0 opacity-[0.035] pointer-events-none">
                        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                          <path d="M-10,30 Q80,120 190,50" fill="none" stroke="var(--color-industrial-blue)" strokeWidth="1" />
                        </svg>
                      </div>
                      
                      <div className="relative z-10 flex flex-col items-center flex-grow justify-between w-full">
                        <span className="material-symbols-outlined text-3xl text-industrial-blue mb-2 block font-light group-hover/card:scale-110 transition-transform duration-300">
                          workspace_premium
                        </span>
                        <div>
                          <div className="text-3xl font-extrabold text-primary tracking-tight mb-0.5">ISO</div>
                          <div className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider leading-tight">СЕРТИФИКАЦИЯ 9001</div>
                        </div>
                      </div>
                    </div>

                  </div>

                  {/* Horizontal Plaque */}
                  <div className="bg-surface-container-lowest border border-outline-variant/30 rounded p-6 relative overflow-hidden shadow-3xs hover:border-industrial-blue/40 transition-all duration-300 flex items-start gap-4">
                    <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
                      <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                        <path d="M0,40 Q150,80 300,30 T450,90" fill="none" stroke="var(--color-industrial-blue)" strokeWidth="1" />
                      </svg>
                    </div>
                    
                    <div className="relative z-10 flex-shrink-0 bg-industrial-blue/10 p-2.5 rounded border border-industrial-blue/20">
                      <span className="material-symbols-outlined text-2xl text-industrial-blue block">emoji_events</span>
                    </div>
                    
                    <div className="relative z-10 space-y-1">
                      <h4 className="font-headline-md text-xs text-primary font-bold tracking-wider uppercase">21+ ГОД ОПЫТА В СИБИРИ</h4>
                      <p className="text-[11px] text-on-surface-variant leading-relaxed font-semibold">
                        Первыми в Сибири внедрили сложную бестраншейную технологию ГНБ, снижая затраты заказчиков на благоустройство территории более чем на 30%.
                      </p>
                    </div>
                  </div>

                </div>
              </motion.div>

            </div>
          </div>
        </section>

        {/* Services mapping */}
        <section className="py-32 bg-surface-container-lowest border-y border-outline-variant/20 min-h-screen flex items-center" id="services">
          <div className="max-w-max-width mx-auto px-margin-desktop md:px-margin-desktop px-margin-mobile w-full">
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="mb-16 text-left"
            >
              <span className="font-mono-technical text-[10px] uppercase text-industrial-blue tracking-widest font-medium block mb-2">
                [ СПЕКТР РАБОТ ]
              </span>
              <h2 className="font-headline-lg text-3xl md:text-5xl font-extrabold text-primary tracking-tight leading-tight mb-4">
                Наши Строительные Услуги
              </h2>
              <p className="font-body-lg text-sm md:text-base text-on-surface-variant max-w-2xl select-text leading-relaxed font-medium">
                Полный спектр строительно-монтажных и высокотехнологичных инженерных работ для объектов промышленного и гражданского назначения с гарантией соблюдения ГОСТ.
              </p>
            </motion.div>

            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-10%" }}
              variants={revealContainer}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {servicesData.map((srv) => (
                <motion.div
                  key={srv.id}
                  variants={revealItem}
                  whileHover={{ y: -6, scale: 1.01 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="bg-surface border border-outline-variant/60 p-8 flex flex-col justify-between group min-h-[300px] cursor-pointer hover:border-industrial-blue/50 hover:shadow-3xs"
                >
                  <div className="flex justify-between items-start">
                    <span 
                      className="material-symbols-outlined text-4xl text-industrial-blue group-hover:rotate-6 transition-transform duration-300"
                      style={{ fontVariationSettings: '"wght" 300' }}
                    >
                      {srv.icon}
                    </span>
                    <span className="font-mono-technical text-xs text-on-surface-variant select-none tracking-wider font-semibold opacity-60">
                      {srv.num}
                    </span>
                  </div>
                  <div className="mt-8 space-y-3">
                    <h3 className="font-headline-md text-base md:text-lg text-primary font-bold group-hover:text-industrial-blue transition-colors tracking-tight leading-snug">
                      {srv.title}
                    </h3>
                    <p className="text-xs text-on-surface-variant/85 leading-relaxed font-medium">
                      {srv.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

          </div>
        </section>

        {/* Portfolio Section */}
        <section className="py-32 bg-surface min-h-screen flex items-center relative overflow-hidden animate-none" id="projects">
          <div className="max-w-max-width mx-auto px-margin-desktop md:px-margin-desktop px-margin-mobile w-full relative z-10">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-between mb-16 text-left"
            >
              <span className="font-mono-technical text-[10px] uppercase text-industrial-blue tracking-widest font-medium block mb-2">
                [ НАШЕ ПОРТФОЛИО ]
              </span>
              <h2 className="font-headline-lg text-3xl md:text-5xl font-extrabold text-primary tracking-tight leading-tight mb-4">
                Крупные Реализованные Проекты
              </h2>
              <p className="font-body-lg text-sm md:text-base text-on-surface-variant max-w-2xl select-text leading-relaxed font-medium">
                Реальные примеры успешно сданных в эксплуатацию объектов высокой степени сложности.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* Case index 1 */}
              <motion.div 
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="border border-outline-variant/60 rounded overflow-hidden bg-surface-container-lowest hover:border-industrial-blue/40 hover:shadow-2xs transition-all duration-500 flex flex-col justify-between group cursor-pointer"
              >
                <div className="h-64 md:h-[350px] overflow-hidden relative select-none">
                  <img
                    alt="Ремонт промышленного насосного оборудования"
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700"
                    src="/images/compressed_группа-насосных-агрегатов-фото-1.webp"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="p-8 space-y-3">
                  <div className="text-[10px] text-industrial-blue uppercase tracking-widest font-mono-technical font-medium">Оборудование & Монтаж</div>
                  <h3 className="font-headline-md text-xl text-primary font-bold mb-2 group-hover:text-industrial-blue transition-colors">
                    Ремонт и наладка промышленного насосного оборудования
                  </h3>
                  <p className="font-body-md text-xs md:text-sm text-on-surface-variant/90 leading-relaxed font-medium">
                    Проведено планово-предупредительное техническое обслуживание, диагностический замер биения массивных валов и полное регламентированное восстановление промышленной запорной арматуры и насосных узлов высокого давления.
                  </p>
                </div>
              </motion.div>

              {/* Case index 2 */}
              <motion.div 
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
                className="border border-outline-variant/60 rounded overflow-hidden bg-surface-container-lowest hover:border-industrial-blue/40 hover:shadow-2xs transition-all duration-500 flex flex-col justify-between group cursor-pointer"
              >
                <div className="h-64 md:h-[350px] overflow-hidden relative select-none">
                  <img
                    alt="Благоустройство территорий"
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700"
                    src="/images/compressed_Укладка-тротуарной-плитки-и-озеленение-фото-1.webp"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="p-8 space-y-3">
                  <div className="text-[10px] text-industrial-blue uppercase tracking-widest font-mono-technical font-medium">Благоустройство территорий</div>
                  <h3 className="font-headline-md text-xl text-primary font-bold mb-2 group-hover:text-industrial-blue transition-colors">
                    Капитальное благоустройство промышленных зон
                  </h3>
                  <p className="font-body-md text-xs md:text-sm text-on-surface-variant/90 leading-relaxed font-medium">
                    Специалистами выполнена профессиональная укладка вибропрессованной тротуарной плитки под экстремальные весовые нагрузки, капитальное озеленение санитарной зоны предприятия и создание эргономичных зон рекреации.
                  </p>
                </div>
              </motion.div>
              
            </div>
          </div>
          
          <motion.div 
            animate={{ 
              x: [0, -30, 30, 0],
              y: [0, 40, -40, 0]
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-industrial-blue/5 blur-3xl pointer-events-none"
          />
        </section>

        {/* Process step mapping */}
        <section className="py-32 bg-tertiary text-surface-container-lowest overflow-hidden min-h-screen flex items-center relative" id="process">
          <div className="max-w-max-width mx-auto px-margin-desktop md:px-margin-desktop px-margin-mobile w-full relative z-10">
            
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="text-center mb-20"
            >
              <span className="font-mono-technical text-[10px] uppercase text-industrial-blue tracking-widest font-medium block mb-2">
                [ ЭТАПЫ ИНТЕНСИВНОСТИ ]
              </span>
              <h2 className="font-headline-lg text-3xl md:text-5xl font-extrabold text-white tracking-tight lead-none">
                Как Мы Работаем
              </h2>
            </motion.div>

            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-10%" }}
              variants={revealContainer}
              className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-6 items-stretch w-full"
            >
              {processStepsData.map((step) => {
                // Generates subtle lagging parallax inside steps
                return (
                  <motion.div 
                    key={step.id} 
                    variants={revealItem}
                    whileHover={{ scale: 1.015, y: -4 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="flex flex-col border border-outline-variant/30 rounded bg-slate-grey/25 relative group h-full w-full max-w-full overflow-hidden"
                  >
                    <div className="aspect-video w-full overflow-hidden rounded-t relative select-none">
                      <StepIllustration stepId={step.id} />
                    </div>
                    
                    <div className="p-6 pt-10 relative flex-grow flex flex-col justify-between">
                      {/* Orange Ring Number Tag */}
                      <div className="absolute -top-5 left-6 w-9 h-9 rounded-full bg-tertiary border-2 border-industrial-blue flex items-center justify-center z-20 group-hover:bg-industrial-blue transition-colors duration-300">
                        <span className="font-mono-technical text-mono-technical text-industrial-blue group-hover:text-white text-xs font-medium transition-colors">
                          {step.num}
                        </span>
                      </div>
                      
                      <div className="space-y-2">
                        <h4 className="font-headline-md text-[15px] text-white mb-2 uppercase tracking-wide font-extrabold whitespace-normal break-words">
                          {step.title}
                        </h4>
                        <p className="font-body-md text-[11px] text-[#bdc5c8] leading-relaxed select-text font-medium whitespace-normal break-words">
                          {step.desc}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>

          </div>
          
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(56,82,149,0.03),transparent)] pointer-events-none" />
        </section>

        {/* Team specialists mapping */}
        <section className="py-32 bg-surface-container-lowest border-b border-outline-variant/20 min-h-screen flex items-center relative overflow-hidden" id="team">
          <div className="max-w-max-width mx-auto px-margin-desktop md:px-margin-desktop px-margin-mobile w-full relative z-10">
            
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="text-center mb-16"
            >
              <span className="font-mono-technical text-[10px] uppercase text-industrial-blue tracking-widest font-medium block mb-2">
                [ НАША ОПОРА ]
              </span>
              <h2 className="font-headline-lg text-3xl md:text-5xl font-extrabold text-primary tracking-tight leading-tight mb-2">
                Инженерный Штат Профессионалов
              </h2>
            </motion.div>



            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-10%" }}
              className="mb-8"
            >
              <h3 className="font-headline-md text-sm uppercase text-[#6e7274] tracking-widest text-center font-bold">
                Отдел материально-технического снабжения и закупок
              </h3>
            </motion.div>
            
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-10%" }}
              variants={revealContainer}
              className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto"
            >
              {/* Member 1 */}
              <motion.div 
                variants={revealItem}
                className="bg-surface border border-outline-variant/65 rounded-lg overflow-hidden flex flex-col items-center justify-between p-6 text-center shadow-3xs hover:border-industrial-blue/40 transition-colors h-full"
              >
                <div className="flex flex-col items-center">
                  <div className="w-14 h-14 rounded-full bg-surface-container-high flex items-center justify-center mb-4 border border-slate-grey/10 text-[#4c5153]">
                    <span className="material-symbols-outlined text-2xl">gavel</span>
                  </div>
                  <h3 className="font-headline-md text-base text-primary font-bold mb-1">Девяшина Юлия Андреевна</h3>
                  <p className="font-label-sm text-on-surface-variant uppercase mb-4 tracking-wider text-[10px] font-medium">Начальник отдела конкурсных процедур</p>
                </div>
                <div className="font-body-md text-xs text-on-surface-variant/90 space-y-1 bg-surface-container-low px-4 py-2 rounded w-full">
                  <p className="flex items-center justify-center gap-1.5 select-text font-medium"><span className="material-symbols-outlined text-sm text-industrial-blue">call</span> 8 (3843) 790-597</p>
                  <p className="flex items-center justify-center gap-1.5 select-text font-medium"><span className="material-symbols-outlined text-sm text-industrial-blue">mail</span> rss@vdk.ru</p>
                </div>
              </motion.div>

              {/* Member 2 */}
              <motion.div 
                variants={revealItem}
                className="bg-surface border border-outline-variant/65 rounded-lg overflow-hidden flex flex-col items-center justify-between p-6 text-center shadow-3xs hover:border-industrial-blue/40 transition-colors h-full"
              >
                <div className="flex flex-col items-center">
                  <div className="w-14 h-14 rounded-full bg-surface-container-high flex items-center justify-center mb-4 border border-slate-grey/10 text-[#4c5153]">
                    <span className="material-symbols-outlined text-2xl">local_shipping</span>
                  </div>
                  <h3 className="font-headline-md text-base text-primary font-bold mb-1">Рожнова Ксения Николаевна</h3>
                  <p className="font-label-sm text-on-surface-variant uppercase mb-4 tracking-wider text-[10px] font-medium">Начальник отдела закупок и логистики</p>
                </div>
                <div className="font-body-md text-xs text-on-surface-variant/90 space-y-1 bg-surface-container-low px-4 py-2 rounded w-full">
                  <p className="flex items-center justify-center gap-1.5 select-text font-medium"><span className="material-symbols-outlined text-sm text-industrial-blue">call</span> 8 (3843) 900-907</p>
                  <p className="flex items-center justify-center gap-1.5 select-text font-medium"><span className="material-symbols-outlined text-sm text-industrial-blue">mail</span> snab@vdk.ru</p>
                </div>
              </motion.div>

              {/* Member 3 (Recruitment / HR) */}
              <motion.div 
                variants={revealItem}
                className="bg-surface border border-outline-variant/65 rounded-lg overflow-hidden flex flex-col items-center justify-between p-6 text-center shadow-3xs hover:border-industrial-blue/40 transition-colors h-full"
              >
                <div className="flex flex-col items-center">
                  <div className="w-14 h-14 rounded-full bg-surface-container-high flex items-center justify-center mb-4 border border-slate-grey/10 text-[#4c5153]">
                    <span className="material-symbols-outlined text-2xl">handshake</span>
                  </div>
                  <h3 className="font-headline-md text-base text-primary font-bold mb-1">Трудоустройство / Отдел кадров</h3>
                  <p className="font-label-sm text-on-surface-variant uppercase mb-4 tracking-wider text-[10px] font-medium">ПОДБОР ПЕРСОНАЛА И РАЗВИТИЕ</p>
                </div>
                <div className="font-body-md text-xs text-on-surface-variant/90 space-y-1 bg-surface-container-low px-4 py-2 rounded w-full">
                  <p className="flex items-center justify-center gap-1.5 select-text font-medium"><span className="material-symbols-outlined text-sm text-industrial-blue">call</span> 8 (3843) 900-975</p>
                </div>
              </motion.div>
            </motion.div>

          </div>
          
          {/* Subtle background industrial decor */}
          <div className="absolute left-10 top-1/2 -translate-y-1/2 pointer-events-none opacity-[0.015] z-0 hidden lg:block">
            <span className="material-symbols-outlined text-[180px] font-extralight text-primary">square_foot</span>
          </div>
        </section>

        {/* Benefits Advantage mapping */}
        <section className="py-32 bg-surface min-h-screen flex items-center" id="advantages">
          <div className="max-w-max-width mx-auto px-margin-desktop md:px-margin-desktop px-margin-mobile w-full">
            
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="text-center mb-20"
            >
              <span className="font-mono-technical text-[10px] uppercase text-industrial-blue tracking-widest font-medium block mb-2">
                [ ПОЧЕМУ МЫ ]
              </span>
              <h2 className="font-headline-lg text-3xl md:text-5xl font-extrabold text-primary tracking-tight leading-tight mb-4">
                Ключевые Преимущества Сотрудничества
              </h2>
            </motion.div>
            
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-10%" }}
              variants={revealContainer}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {advantagesData.map((adv) => (
                <motion.div 
                  key={adv.id} 
                  variants={revealItem}
                  whileHover={{ y: -5, scale: 1.015 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="p-8 border border-outline-variant/60 rounded bg-surface-container-lowest shadow-3xs hover:border-industrial-blue/50 hover:shadow-2xs transition-all duration-300 flex flex-col justify-between cursor-pointer"
                >
                  <div>
                    <span className="material-symbols-outlined text-industrial-blue text-3xl mb-6 block font-light">
                      {adv.icon}
                    </span>
                    <h4 className="font-headline-md text-[15px] text-primary font-extrabold mb-3 leading-tight tracking-tight">
                      {adv.title}
                    </h4>
                    <p className="font-body-md text-xs text-on-surface-variant/85 leading-relaxed select-text font-medium">
                      {adv.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Docs licenses certification list mapping */}
        <section className="py-32 bg-surface-container-lowest border-y border-outline-variant/20 min-h-screen flex items-center relative overflow-hidden" id="documents">
          <div className="max-w-max-width mx-auto px-margin-desktop md:px-margin-desktop px-margin-mobile w-full relative z-10">
            
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="text-center mb-16"
            >
              <span className="font-mono-technical text-[10px] uppercase text-industrial-blue tracking-widest font-medium block mb-2">
                [ ЛЕГАЛЬНЫЕ ДОПУСКИ ]
              </span>
              <h2 className="font-headline-lg text-3xl md:text-5xl font-extrabold text-primary tracking-tight leading-tight mb-4">
                Сертификация, Документы и Лицензии
              </h2>
            </motion.div>
            
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-10%" }}
              variants={revealContainer}
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
            >
              {documentsData.map((doc) => (
                <motion.div 
                  key={doc.id} 
                  variants={revealItem}
                  whileHover={{ y: -5, scale: 1.015 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="border border-outline-variant/60 p-8 rounded bg-surface flex flex-col items-center text-center group cursor-pointer hover:border-industrial-blue/40 hover:shadow-3xs"
                >
                  <span className="material-symbols-outlined text-5xl text-[#525759] mb-6 group-hover:text-industrial-blue transition-colors duration-400 group-hover:scale-105">
                    {doc.icon}
                  </span>
                  <h4 className="font-headline-md text-sm md:text-base text-primary font-extrabold mb-3 tracking-tight">
                    {doc.title}
                  </h4>
                  <p className="font-body-md text-[11px] md:text-xs text-on-surface-variant/85 leading-relaxed select-text font-medium">
                    {doc.desc}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
          
          {/* Subtle layout grid backing */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(56,82,149,0.02),transparent)] pointer-events-none" />
        </section>

      </main>

      {/* Footer / Contacts (ocupying full final viewport smoothly) */}
      <footer className="bg-tertiary w-full pt-32 pb-8 border-t-[5px] border-industrial-blue relative overflow-hidden min-h-screen flex flex-col justify-between" id="contacts">
        
        <div className="max-w-max-width mx-auto px-margin-desktop md:px-margin-desktop px-margin-mobile w-full z-10 flex-grow flex items-center">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch w-full">
            
            {/* Contact Details */}
            <motion.div 
               initial={{ opacity: 0, x: -20 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true, margin: "-10%" }}
               transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
               className="lg:col-span-6 space-y-6 flex flex-col justify-center"
            >
              <span className="font-mono-technical text-[10px] uppercase text-industrial-blue tracking-widest font-medium">
                [ СВЯЗЬ С ОФИСОМ ]
              </span>
              <h2 className="font-headline-lg text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-tight mb-4">
                Контакты
              </h2>
              
              <div className="space-y-6 text-surface-dim">
                <div className="flex items-start gap-4 group cursor-pointer">
                  <span className="material-symbols-outlined text-industrial-blue text-2xl group-hover:scale-110 transition-transform">
                    location_on
                  </span>
                  <div>
                    <h4 className="font-bold text-white text-[13px] uppercase tracking-wider mb-1">Центральный офис и Юр. адрес:</h4>
                    <p className="text-xs md:text-sm select-text font-medium text-[#bdc5c8]">654006, Кемеровская область - Кузбасс, г. Новокузнецк, ул. Музейная, д. 10</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4 group cursor-pointer">
                  <span className="material-symbols-outlined text-industrial-blue text-2xl group-hover:scale-110 transition-transform">
                    call
                  </span>
                  <div>
                    <h4 className="font-bold text-white text-[13px] uppercase tracking-wider mb-1">Телефон приемной и факс:</h4>
                    <p className="text-xs md:text-sm select-text font-medium text-[#bdc5c8] leading-relaxed">
                      8 (3843) 790-555 (Приемная) <br />
                      8 (3843) 790-682 (Факс)
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4 group cursor-pointer">
                  <span className="material-symbols-outlined text-industrial-blue text-2xl group-hover:scale-110 transition-transform">
                    mail
                  </span>
                  <div>
                    <h4 className="font-bold text-white text-[13px] uppercase tracking-wider mb-1">Электронная почта:</h4>
                    <p className="text-xs md:text-sm select-text font-medium text-[#bdc5c8] leading-relaxed">
                      rss@vdk.ru (Технический отдел)<br />
                      snab@vdk.ru (Коммерческие предложения снабжения)
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <span className="material-symbols-outlined text-industrial-blue text-2xl">
                    schedule
                  </span>
                  <div>
                    <h4 className="font-bold text-white text-[13px] uppercase tracking-wider mb-1">График работы:</h4>
                    <p className="text-xs md:text-sm select-text font-medium text-[#bdc5c8]">Понедельник — Пятница: 08:00 - 17:00 (Обед с 13:00 до 14:00)</p>
                  </div>
                </div>
              </div>
              
              {/* Requisites Trigger Button */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4 select-none">
                <button
                  type="button"
                  onClick={() => setShowRequisites(true)}
                  className="bg-transparent hover:bg-industrial-blue/10 text-white font-mono-technical text-[10px] uppercase font-bold tracking-widest border border-white/20 hover:border-industrial-blue px-5 py-3.5 rounded-md flex items-center justify-center gap-2 transition-all duration-300 transform active:scale-98"
                >
                  <span className="material-symbols-outlined text-sm">assignment_ind</span>
                  Реквизиты компании
                </button>
              </div>
            </motion.div>

            {/* Yandex Map frame with smooth reveal */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
              className="lg:col-span-6 bg-surface-container-high rounded border border-outline-variant/30 h-80 lg:h-[450px] relative overflow-hidden group flex flex-col justify-center"
            >
              <div 
                id="remspetsstroy-yandex-map" 
                style={{ width: "100%", height: "450px", backgroundColor: "#f5f5f5" }}
                className="w-full h-full min-h-[320px] lg:min-h-[450px] z-0 focus:outline-none"
              ></div>
              <div className="absolute top-4 right-4 bg-[#181f21]/95 text-white py-2 px-4 border-l-2 border-industrial-blue text-[10px] font-mono-technical rounded z-10 shadow-md pointer-events-none select-none uppercase tracking-wider font-semibold">
                г. Новокузнецк, ул. Музейная 10
              </div>
            </motion.div>

          </div>
        </div>

        {/* Closing Foot Link Row */}
        <div className="border-t border-white/5 pt-8 mt-12 w-full z-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter max-w-max-width mx-auto px-margin-desktop md:px-margin-desktop px-margin-mobile">
            <div className="col-span-1 flex flex-col gap-2">
              <div 
                onClick={() => lenisRef.current?.scrollTo(0, { duration: 1.2 })}
                className="font-headline-md text-headline-md font-bold text-surface-container-lowest flex items-center gap-2 select-none cursor-pointer"
              >
                <img 
                  src="/images/logo.png" 
                  alt="РемСпецСтрой" 
                  className="h-[30px] md:h-[36px] w-auto object-contain select-none shrink-0 transition-opacity duration-300 hover:opacity-85"
                />
                <span className="font-extrabold tracking-tight uppercase text-base">РемСпецСтрой</span>
              </div>
              <p className="font-body-md text-[11px] text-[#bdc5c8] mt-2 leading-relaxed font-semibold">
                ООО «РемСпецСтрой» — Профессионализм, технологичность и полное следование нормам ГОСТ при проектировании промышленных объектов.
              </p>
            </div>
            
            <div className="col-span-1 md:col-span-3 grid grid-cols-2 gap-8">
              <div>
                <h4 className="font-label-sm text-[10px] text-surface-container-lowest uppercase mb-4 opacity-40 tracking-widest font-extrabold">Навигация</h4>
                <ul className="flex flex-col gap-2 font-body-md text-xs font-semibold">
                  <li><button onClick={(e) => handleNavClick(e, "about")} className="text-[#bdc5c8] hover:text-industrial-blue transition-colors duration-200 cursor-pointer bg-transparent border-0 text-left">О нас</button></li>
                  <li><button onClick={(e) => handleNavClick(e, "services")} className="text-[#bdc5c8] hover:text-industrial-blue transition-colors duration-200 cursor-pointer bg-transparent border-0 text-left">Наши услуги</button></li>
                  <li><button onClick={(e) => handleNavClick(e, "projects")} className="text-[#bdc5c8] hover:text-industrial-blue transition-colors duration-200 cursor-pointer bg-transparent border-0 text-left">Успешные проекты</button></li>
                </ul>
              </div>
              <div>
                <h4 className="font-label-sm text-[10px] text-surface-container-lowest uppercase mb-4 opacity-40 tracking-widest font-extrabold">Правовая информация</h4>
                <ul className="flex flex-col gap-2 font-body-md text-xs font-semibold">
                  <li><button onClick={(e) => handleNavClick(e, "contacts")} className="text-[#bdc5c8] hover:text-industrial-blue transition-colors duration-200 cursor-pointer bg-transparent border-0 text-left">Реквизиты компании</button></li>
                  <li><button onClick={(e) => handleNavClick(e, "documents")} className="text-[#bdc5c8] hover:text-industrial-blue transition-colors duration-200 cursor-pointer bg-transparent border-0 text-left">Лицензии и СРО Ассоциация</button></li>
                  <li><button onClick={() => setShowSout(true)} className="text-[#bdc5c8] hover:text-industrial-blue transition-colors duration-200 cursor-pointer bg-transparent border-0 text-left">СОУТ</button></li>
                </ul>
              </div>
            </div>
          </div>
          <div className="text-center mt-12 flex flex-col gap-1.5 items-center text-[10px] text-[#bdc5c8]/30 max-w-max-width mx-auto px-margin-desktop md:px-margin-desktop px-margin-mobile font-semibold">
            <span>© {new Date().getFullYear()} ООО «РемСпецСтрой». Все права защищены.</span>
            <span className="text-[9px] font-normal text-[#bdc5c8]/20">
              <a 
                href="mailto:sabelfeld.i@icloud.com" 
                className="hover:text-industrial-blue/60 transition-colors duration-200 underline underline-offset-2"
              >
                sabelfeld.i@icloud.com
              </a> — разработчик сайта
            </span>
          </div>
        </div>

      </footer>

      {/* Requisites Modal Dialog */}
      <AnimatePresence>
        {showRequisites && (
          <div data-lenis-prevent className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowRequisites(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-xs cursor-pointer"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="bg-[#181f21] border border-outline-variant/60 rounded-lg shadow-2xl w-full max-w-2xl max-h-[85vh] overflow-hidden relative z-10 flex flex-col cursor-default font-sans"
            >
              {/* Modal Header */}
              <div className="p-6 border-b border-white/10 flex items-center justify-between sticky top-0 bg-[#181f21] z-20 shrink-0">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-industrial-blue">assignment</span>
                  <h3 className="font-headline-md text-sm md:text-base text-white font-extrabold uppercase tracking-wide">
                    Реквизиты ООО «Ремспецстрой»
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowRequisites(false)}
                  className="text-[#bdc5c8] hover:text-white transition-colors p-1 flex items-center justify-center rounded-full hover:bg-white/10"
                  title="Закрыть"
                >
                  <span className="material-symbols-outlined text-xl">close</span>
                </button>
              </div>

              {/* Modal Body (scrollable) */}
              <div data-lenis-prevent className="p-6 space-y-6 overflow-y-auto flex-grow scrollbar-thin overscroll-contain">
                {/* Copy All Section */}
                <div className="bg-white/5 border border-white/5 rounded p-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                  <div className="space-y-0.5">
                    <p className="text-xs font-bold text-white">Быстрый экспорт данных</p>
                    <p className="text-[10px] text-[#bdc5c8]/70 leading-normal">Скопируйте все реквизиты одним нажатием кнопки для договоров и счетов</p>
                  </div>
                  <button
                    onClick={() => handleCopy(`ФИРМЕННОЕ НАИМЕНОВАНИЕ: ООО «Ремспецстрой»
ПОЛНОЕ НАИМЕНОВАНИЕ: Общество с ограниченной ответственностью «Ремспецстрой»
ОПФ: Общество с ограниченной ответственностью
ГЕНЕРАЛЬНЫЙ ДИРЕКТОР: Черемнов Павел Сергеевич (на основании Устава)
ИНН: 4217168687
КПП: 421701001
ОГРН: 1154217001443
АДРЕС (Юридический, Фактический, Почтовый): 654006, Кемеровская область - Кузбасс, г. Новокузнецк, ул. Музейная, д. 10
ФАКС/ТЕЛЕФОН: 8 (3843) 790-555, 8 (3843) 790-682 (факс)
EMAIL: rss@vdk.ru

БАНКОВСКИЕ РЕКВИЗИТЫ:
Банк: АО «Кузнецкбизнесбанк» г. Новокузнецка
Р/сч: 40702810700000003700
БИК: 043207740
К/сч: 30101810945373207740`, "all")}
                    className={`font-mono-technical text-[9px] uppercase font-bold tracking-widest px-4 py-2.5 border transition-all duration-300 flex items-center justify-center gap-2 rounded select-none shrink-0 ${
                      copiedKey === "all"
                        ? "bg-green-600/20 border-green-500 text-green-400"
                        : "bg-industrial-blue/15 hover:bg-industrial-blue/25 border-industrial-blue/40 text-industrial-blue"
                    }`}
                  >
                    <span className="material-symbols-outlined text-xs">
                      {copiedKey === "all" ? "check" : "content_copy"}
                    </span>
                    {copiedKey === "all" ? "Скопировано!" : "Копировать всё"}
                  </button>
                </div>

                {/* General Info Grid */}
                <div className="space-y-3">
                  <h4 className="text-[10px] text-industrial-blue font-bold font-mono-technical uppercase tracking-wider">
                    [ Общие сведения ]
                  </h4>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    <div className="border border-white/5 bg-white/[0.02] p-3.5 rounded space-y-1 relative group hover:border-white/10 transition-colors">
                      <span className="text-[9px] text-[#bdc5c8]/50 uppercase tracking-widest font-semibold block">Фирменное наименование</span>
                      <div className="text-xs text-white select-text font-bold">ООО «Ремспецстрой»</div>
                      <button 
                        onClick={() => handleCopy("ООО «Ремспецстрой»", "firm_name")}
                        className="absolute right-2 top-2 opacity-0 group-hover:opacity-100 text-[#bdc5c8] hover:text-white transition-opacity p-0.5"
                        title="Скопировать"
                      >
                        <span className="material-symbols-outlined text-xs">{copiedKey === "firm_name" ? "check" : "content_copy"}</span>
                      </button>
                    </div>

                    <div className="border border-white/5 bg-white/[0.02] p-3.5 rounded space-y-1 relative group hover:border-white/10 transition-colors">
                      <span className="text-[9px] text-[#bdc5c8]/50 uppercase tracking-widest font-semibold block">Полное наименование по ЕГРЮЛ</span>
                      <div className="text-xs text-white select-text font-bold leading-tight">Общество с ограниченной ответственностью «Ремспецстрой»</div>
                      <button 
                        onClick={() => handleCopy("Общество с ограниченной ответственностью «Ремспецстрой»", "full_name")}
                        className="absolute right-2 top-2 opacity-0 group-hover:opacity-100 text-[#bdc5c8] hover:text-white transition-opacity p-0.5"
                        title="Скопировать"
                      >
                        <span className="material-symbols-outlined text-xs">{copiedKey === "full_name" ? "check" : "content_copy"}</span>
                      </button>
                    </div>

                    <div className="border border-white/5 bg-white/[0.02] p-3.5 rounded space-y-1 relative group hover:border-white/10 transition-colors">
                      <span className="text-[9px] text-[#bdc5c8]/50 uppercase tracking-widest font-semibold block">Организационно-правовая форма</span>
                      <div className="text-xs text-white select-text font-medium text-[#bdc5c8]">Общество с ограниченной ответственностью (ООО)</div>
                    </div>

                    <div className="border border-white/5 bg-white/[0.02] p-3.5 rounded space-y-1 relative group hover:border-white/10 transition-colors">
                      <span className="text-[9px] text-[#bdc5c8]/50 uppercase tracking-widest font-semibold block">Единоличный исполнительный орган</span>
                      <div className="text-xs text-white select-text font-bold">Генеральный директор Черемнов Павел Сергеевич</div>
                      <div className="text-[9.5px] text-[#bdc5c8]/50 leading-none mt-1">Действует на основании Устава</div>
                      <button 
                        onClick={() => handleCopy("Черемнов Павел Сергеевич", "director")}
                        className="absolute right-2 top-2 opacity-0 group-hover:opacity-100 text-[#bdc5c8] hover:text-white transition-opacity p-0.5"
                        title="Скопировать"
                      >
                        <span className="material-symbols-outlined text-xs">{copiedKey === "director" ? "check" : "content_copy"}</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Tax Codes Grid */}
                <div className="space-y-3">
                  <h4 className="text-[10px] text-industrial-blue font-bold font-mono-technical uppercase tracking-wider">
                    [ Идентификационные коды ]
                  </h4>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                    <div className="border border-white/5 bg-white/[0.02] p-3.5 rounded space-y-1 relative group hover:border-white/10 transition-colors">
                      <span className="text-[9px] text-[#bdc5c8]/50 uppercase tracking-widest font-semibold block">ИНН</span>
                      <div className="text-xs text-white select-text font-mono font-bold tracking-wider">4217168687</div>
                      <button 
                        onClick={() => handleCopy("4217168687", "inn")}
                        className="absolute right-2 top-2 opacity-0 group-hover:opacity-100 text-[#bdc5c8] hover:text-white transition-opacity p-0.5"
                        title="Скопировать"
                      >
                        <span className="material-symbols-outlined text-xs">{copiedKey === "inn" ? "check" : "content_copy"}</span>
                      </button>
                    </div>

                    <div className="border border-white/5 bg-white/[0.02] p-3.5 rounded space-y-1 relative group hover:border-white/10 transition-colors">
                      <span className="text-[9px] text-[#bdc5c8]/50 uppercase tracking-widest font-semibold block">КПП</span>
                      <div className="text-xs text-white select-text font-mono font-bold tracking-wider">421701001</div>
                      <button 
                        onClick={() => handleCopy("421701001", "kpp")}
                        className="absolute right-2 top-2 opacity-0 group-hover:opacity-100 text-[#bdc5c8] hover:text-white transition-opacity p-0.5"
                        title="Скопировать"
                      >
                        <span className="material-symbols-outlined text-xs">{copiedKey === "kpp" ? "check" : "content_copy"}</span>
                      </button>
                    </div>

                    <div className="border border-white/5 bg-white/[0.02] p-3.5 rounded space-y-1 relative group hover:border-white/10 transition-colors">
                      <span className="text-[9px] text-[#bdc5c8]/50 uppercase tracking-widest font-semibold block">ОГРН</span>
                      <div className="text-xs text-white select-text font-mono font-bold tracking-wider">1154217001443</div>
                      <button 
                        onClick={() => handleCopy("1154217001443", "ogrn")}
                        className="absolute right-2 top-2 opacity-0 group-hover:opacity-100 text-[#bdc5c8] hover:text-white transition-opacity p-0.5"
                        title="Скопировать"
                      >
                        <span className="material-symbols-outlined text-xs">{copiedKey === "ogrn" ? "check" : "content_copy"}</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Registered Addresses */}
                <div className="space-y-3">
                  <h4 className="text-[10px] text-industrial-blue font-bold font-mono-technical uppercase tracking-wider">
                    [ Адреса организации ]
                  </h4>
                  
                  <div className="border border-white/5 bg-white/[0.02] p-4 rounded space-y-3 relative group hover:border-white/10 transition-colors">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <span className="text-[9px] text-[#bdc5c8]/40 uppercase tracking-widest block font-semibold mb-1">Юридический адрес</span>
                        <p className="text-xs text-white font-medium select-text">654006, Кемеровская область - Кузбасс, г. Новокузнецк, ул. Музейная, д. 10</p>
                      </div>
                      <div>
                        <span className="text-[9px] text-[#bdc5c8]/40 uppercase tracking-widest block font-semibold mb-1">Фактический адрес</span>
                        <p className="text-xs text-white font-medium select-text">654006, Кемеровская область - Кузбасс, г. Новокузнецк, ул. Музейная, д. 10</p>
                      </div>
                      <div>
                        <span className="text-[9px] text-[#bdc5c8]/40 uppercase tracking-widest block font-semibold mb-1">Почтовый адрес</span>
                        <p className="text-xs text-white font-medium select-text">654006, Кемеровская область - Кузбасс, г. Новокузнецк, ул. Музейная, д. 10</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => handleCopy("654006, Кемеровская область - Кузбасс, г. Новокузнецк, ул. Музейная, д. 10", "address")}
                      className="absolute right-3 bottom-3 opacity-0 group-hover:opacity-100 text-[#bdc5c8] hover:text-white transition-opacity p-1.5"
                      title="Скопировать адрес"
                    >
                      <span className="material-symbols-outlined text-sm">{copiedKey === "address" ? "check" : "content_copy"}</span>
                    </button>
                  </div>
                </div>

                {/* Bank Accounts Grid */}
                <div className="space-y-3">
                  <h4 className="text-[10px] text-industrial-blue font-bold font-mono-technical uppercase tracking-wider">
                    [ Банковские реквизиты ]
                  </h4>
                  
                  <div className="border border-white/5 bg-white/[0.02] p-4 rounded space-y-4 relative group hover:border-white/10 transition-colors">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <span className="text-[9px] text-[#bdc5c8]/50 uppercase tracking-widest font-semibold block">Наименование обслуживающего банка</span>
                        <div className="text-xs text-white font-bold leading-tight">АО «Кузнецкбизнесбанк» г. Новокузнецка</div>
                      </div>

                      <div className="space-y-1 relative group hover:border-white/10 transition-colors">
                        <span className="text-[9px] text-[#bdc5c8]/50 uppercase tracking-widest font-semibold block">БИК банка</span>
                        <div className="text-xs text-white select-text font-mono font-bold tracking-wider">043207740</div>
                        <button 
                          onClick={(e) => { e.stopPropagation(); handleCopy("043207740", "bik"); }}
                          className="absolute right-0 top-0 opacity-0 group-hover:opacity-100 text-[#bdc5c8] hover:text-white transition-opacity p-0.5"
                          title="Скопировать БИК"
                        >
                          <span className="material-symbols-outlined text-[11px]">{copiedKey === "bik" ? "check" : "content_copy"}</span>
                        </button>
                      </div>

                      <div className="space-y-1 relative group hover:border-white/10 transition-colors md:col-span-2">
                        <span className="text-[9px] text-[#bdc5c8]/50 uppercase tracking-widest font-semibold block">Расчетный счет (Р/сч)</span>
                        <div className="text-xs text-white select-text font-mono font-bold tracking-widest">40702810700000003700</div>
                        <button 
                          onClick={(e) => { e.stopPropagation(); handleCopy("40702810700000003700", "rs"); }}
                          className="absolute right-0 top-0 opacity-0 group-hover:opacity-100 text-[#bdc5c8] hover:text-white transition-opacity p-0.5"
                          title="Скопировать расчетный счет"
                        >
                          <span className="material-symbols-outlined text-[11px]">{copiedKey === "rs" ? "check" : "content_copy"}</span>
                        </button>
                      </div>

                      <div className="space-y-1 relative group hover:border-white/10 transition-colors md:col-span-2">
                        <span className="text-[9px] text-[#bdc5c8]/50 uppercase tracking-widest font-semibold block">Корреспондентский счет (К/сч)</span>
                        <div className="text-xs text-white select-text font-mono font-bold tracking-widest">30101810945373207740</div>
                        <button 
                          onClick={(e) => { e.stopPropagation(); handleCopy("30101810945373207740", "ks"); }}
                          className="absolute right-0 top-0 opacity-0 group-hover:opacity-100 text-[#bdc5c8] hover:text-white transition-opacity p-0.5"
                          title="Скопировать К/сч"
                        >
                          <span className="material-symbols-outlined text-[11px]">{copiedKey === "ks" ? "check" : "content_copy"}</span>
                        </button>
                      </div>
                    </div>
                    <button 
                      onClick={() => handleCopy(`Банк: АО «Кузнецкбизнесбанк» г. Новокузнецка\nБИК: 043207740\nР/сч: 40702810700000003700\nК/сч: 30101810945373207740`, "bank_all")}
                      className="absolute right-3 bottom-0 opacity-0 group-hover:opacity-100 text-[#bdc5c8] hover:text-white transition-opacity p-1.5"
                      title="Скопировать все банковские реквизиты"
                    >
                      <span className="material-symbols-outlined text-sm">{copiedKey === "bank_all" ? "check" : "content_copy"}</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="p-4 border-t border-white/10 bg-white/[0.01] flex justify-end shrink-0">
                <button
                  type="button"
                  onClick={() => setShowRequisites(false)}
                  className="bg-zinc-800 hover:bg-zinc-750 text-[#bdc5c8] hover:text-white transition-colors font-mono-technical text-[9px] uppercase font-bold tracking-widest py-2 px-5 rounded-md"
                >
                  Закрыть окно
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* SOUT Modal Dialog */}
      <AnimatePresence>
        {showSout && (
          <div data-lenis-prevent className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowSout(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-xs cursor-pointer"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="bg-[#181f21] border border-outline-variant/60 rounded-lg shadow-2xl w-full max-w-xl max-h-[85vh] overflow-hidden relative z-10 flex flex-col cursor-default font-sans"
            >
              {/* Modal Header */}
              <div className="p-6 border-b border-white/10 flex items-center justify-between sticky top-0 bg-[#181f21]/95 backdrop-blur-md z-20 shrink-0">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-industrial-blue">verified_user</span>
                  <h3 className="font-headline-md text-sm md:text-base text-white font-extrabold uppercase tracking-wide">
                    Результаты СОУТ
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowSout(false)}
                  className="text-[#bdc5c8] hover:text-white transition-colors p-1 flex items-center justify-center rounded-full hover:bg-white/10"
                  title="Закрыть"
                >
                  <span className="material-symbols-outlined text-xl">close</span>
                </button>
              </div>

              {/* Modal Body */}
              <div data-lenis-prevent className="p-6 space-y-6 overflow-y-auto flex-grow scrollbar-thin overscroll-contain">
                <p className="text-[11px] text-[#bdc5c8]/80 leading-relaxed font-semibold">
                  В соответствии с Федеральным законом № 426-ФЗ «О специальной оценке условий труда» ниже представлены официальные результаты проведения специальной оценки условий труда (СОУТ) в ООО «РемСпецСтрой» по годам.
                </p>

                <div className="space-y-6">
                  {soutData.map((group) => (
                    <div key={group.year} className="space-y-2 border-b border-white/5 pb-4 last:border-0 last:pb-0">
                      <div className="flex items-center gap-2 text-white font-bold text-sm border-l-2 border-industrial-blue pl-2.5 select-none">
                        <span>{group.year} год</span>
                      </div>
                      
                      <div className="flex flex-col gap-2 pt-1">
                        {group.documents.map((doc, idx) => (
                          <a
                            key={idx}
                            href={doc.file}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-start gap-3 p-3 rounded bg-white/5 border border-white/5 hover:border-industrial-blue/40 hover:bg-white/10 transition-all duration-300 group/link text-left outline-none focus-visible:ring-1 focus-visible:ring-industrial-blue"
                          >
                            <span className="material-symbols-outlined text-industrial-blue mt-0.5 group-hover/link:text-industrial-lightblue transition-colors text-base select-none">
                              picture_as_pdf
                            </span>
                            <span className="text-xs font-semibold text-[#bdc5c8] group-hover/link:text-white transition-colors leading-relaxed">
                              {doc.title}
                            </span>
                          </a>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Modal Footer */}
              <div className="p-4 border-t border-white/10 bg-white/[0.01] flex justify-end shrink-0">
                <button
                  type="button"
                  onClick={() => setShowSout(false)}
                  className="bg-[#2a2f31] hover:bg-[#343a3c] text-[#bdc5c8] hover:text-white transition-colors font-mono-technical text-[9px] uppercase font-bold tracking-widest py-2 px-5 rounded-md"
                >
                  Закрыть окно
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
