import React, { useEffect, useRef, useState, useCallback } from "react";
import "./StoneBanner.css";

const StoneBanner = () => {
  const sectionRef = useRef(null);
  const imageRef = useRef(null);
  const contentRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const features = [
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="draw-icon">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="M9 12l2 2 4-4" />
        </svg>
      ),
      label: "کیفیت تضمینی",
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="draw-icon">
          <path d="M12 2L2 7l10 5 10-5-10-5z" />
          <path d="M2 17l10 5 10-5" />
          <path d="M2 12l10 5 10-5" />
        </svg>
      ),
      label: "تنوع بالا",
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="draw-icon">
          <path d="M3 18v-6a9 9 0 0118 0v6" />
          <path d="M21 19a2 2 0 01-2 2h-1a2 2 0 01-2-2v-3a2 2 0 012-2h3zM3 19a2 2 0 002 2h1a2 2 0 002-2v-3a2 2 0 00-2-2H3z" />
        </svg>
      ),
      label: "مشاوره تخصصی",
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="draw-icon">
          <rect x="1" y="3" width="15" height="13" rx="2" />
          <path d="M16 8h4l3 3v5h-7V8z" />
          <circle cx="5.5" cy="18.5" r="2.5" />
          <circle cx="18.5" cy="18.5" r="2.5" />
        </svg>
      ),
      label: "ارسال ایمن و سریع",
    },
  ];

  // Intersection Observer for scroll reveal
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Parallax scroll effect
  useEffect(() => {
    if (!isVisible) return;

    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrolled = window.pageYOffset;
          const rate = scrolled * 0.3;
          
          if (imageRef.current) {
            imageRef.current.style.transform = `translate3d(0, ${rate}px, 0) scale(1.1)`;
          }
          if (contentRef.current) {
            contentRef.current.style.transform = `translate3d(0, ${rate * 0.5}px, 0)`;
          }
          
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isVisible]);

  // Mouse tracking for magnetic effect
  const handleMouseMove = useCallback((e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setMousePos({ x, y });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setMousePos({ x: 0, y: 0 });
  }, []);

  // 3D tilt for feature items
  const handleFeatureTilt = useCallback((e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = (y - centerY) / 10;
    const rotateY = (centerX - x) / 10;
    
    e.currentTarget.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
  }, []);

  const handleFeatureTiltReset = useCallback((e) => {
    e.currentTarget.style.transform = "";
  }, []);

  return (
    <section className="stone-banner" dir="rtl" ref={sectionRef}>
      {/* Main Banner Area */}
      <div className="banner-main">
        {/* Background Image with Ken Burns */}
        <div className="banner-bg">
          <img
            ref={imageRef}
            src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1920&q=90"
            alt="سنگ مرمر با نورپردازی دراماتیک"
            className="banner-image"
          />
          <div className="banner-overlay" />
          <div className="banner-gradient" />
          <div className="banner-grain" />
        </div>

        {/* Floating Orbs */}
        <div className="floating-orbs">
          <div className="orb orb-1" />
          <div className="orb orb-2" />
          <div className="orb orb-3" />
        </div>

        {/* Dust Particles */}
        <div className="dust-particles">
          {Array.from({ length: 12 }).map((_, i) => (
            <span key={i} className={`dust dust-${i + 1}`} />
          ))}
        </div>

        {/* Content */}
        <div className="banner-content" ref={contentRef}>
          <div className="banner-container">
            <div className="banner-text-wrapper">
              <span className={`banner-subtitle ${isVisible ? "visible" : ""}`}>
                مجموعه‌ای از برترین سنگ‌های طبیعی
              </span>
              
              <h1 className={`banner-title ${isVisible ? "visible" : ""}`}>
                {["محصولات", "سنگی"].map((word, i) => (
                  <span key={i} className="title-word" style={{ animationDelay: `${i * 0.15}s` }}>
                    {word}
                  </span>
                ))}
                <span className="title-line" />
                <span className="title-shimmer" />
              </h1>
              
              <p className={`banner-description ${isVisible ? "visible" : ""}`}>
                انواع سنگ‌های ساختمانی با بالاترین کیفیت
                <br />
                مناسب پروژه‌های لوکس و مدرن
              </p>
              
              <div className={`banner-cta ${isVisible ? "visible" : ""}`}>
                <a
                  href="#"
                  className="cta-primary magnetic-btn"
                  onMouseMove={handleMouseMove}
                  onMouseLeave={handleMouseLeave}
                  style={{
                    transform: `translate(${mousePos.x * 0.02}px, ${mousePos.y * 0.02}px)`
                  }}
                >
                  <span>مشاهده محصولات</span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M19 12H5" />
                    <path d="M12 19l-7-7 7-7" />
                  </svg>
                  <span className="btn-shine" />
                </a>
                <a href="#" className="cta-secondary">
                  <span>تماس با ما</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative Lines */}
        <div className="banner-decor">
          <div className="decor-line decor-line-1" />
          <div className="decor-line decor-line-2" />
          <div className="decor-line decor-line-3" />
        </div>
      </div>

      {/* Features Bar */}
      <div className="features-bar">
        <div className="features-container">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`feature-item ${isVisible ? "visible" : ""}`}
              style={{ transitionDelay: `${index * 100 + 600}ms` }}
              onMouseMove={handleFeatureTilt}
              onMouseLeave={handleFeatureTiltReset}
            >
              <div className="feature-icon">{feature.icon}</div>
              <span className="feature-label">{feature.label}</span>
              <div className="feature-glow" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StoneBanner;