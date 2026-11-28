
import React, { useState, useEffect, useCallback, useRef } from "react";
import Footer from "../../componnets/Footer/Footer";
import Navbar from "../../componnets/Navbar/Navbar";

import mineCar from "../../../public/images/Marble Quarry Under Blue Skies.png"
import "./Home.css";
import { FaArrowLeft, FaShoppingCart } from "react-icons/fa";


import { AnimatePresence, motion } from "framer-motion";
import ConsultationBanner from "../AboutUs/ConsultationBanner/ConsultationBanner";

function Home() {
  // =========================
  // Hero Slider
  // =========================

  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const slides = [
    {
      id: 1,
      image:
        "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1920&q=80",
      title: "سنگ، هنر، معماری",
      subtitle:
        "بازارگاه تخصصی خرید و فروش انواع سنگ طبیعی و محصولات سنگی از تولیدکنندگان معتبر",
    },
    {
      id: 2,
      image:
        "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1920&q=80",
      title: "زیبایی ماندگار از دل سنگ",
      subtitle:
        "مجموعه‌ای بی‌نظیر از سنگ‌های لوکس و کمیاب برای پروژه‌های خاص معماری و دکوراسیون",
    },
    {
      id: 3,
      image:
        "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=1920&q=80",
      title: "طبیعت در دستان شما",
      subtitle:
        "تجربه‌ای متفاوت از دنیای سنگ‌های طبیعی با کیفیت برتر و قیمت رقابتی",
    },
  ];

  const features = [
    {
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="M9 12l2 2 4-4" />
        </svg>
      ),
      label: "فروشندگان تاییدشده",
    },
    {
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="1" y="3" width="15" height="13" rx="2" />
          <path d="M16 8h4l3 3v5h-7V8z" />
          <circle cx="5.5" cy="18.5" r="2.5" />
          <circle cx="18.5" cy="18.5" r="2.5" />
        </svg>
      ),
      label: "ارسال ایمن و مطمئن",
    },
    {
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 2L2 7l10 5 10-5-10-5z" />
          <path d="M2 17l10 5 10-5" />
          <path d="M2 12l10 5 10-5" />
        </svg>
      ),
      label: "تنوع گسترده محصولات",
    },
    {
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 18v-6a9 9 0 0118 0v6" />
          <path d="M21 19a2 2 0 01-2 2h-1a2 2 0 01-2-2v-3a2 2 0 012-2h3zM3 19a2 2 0 002 2h1a2 2 0 002-2v-3a2 2 0 00-2-2H3z" />
        </svg>
      ),
      label: "پشتیبانی تخصصی",
    },
  ];

  const goToSlide = useCallback(
    (index) => {
      if (isAnimating || index === currentSlide) return;

      setIsAnimating(true);
      setCurrentSlide(index);

      setTimeout(() => setIsAnimating(false), 700);
    },
    [isAnimating, currentSlide]
  );

  const nextSlide = useCallback(() => {
    goToSlide((currentSlide + 1) % slides.length);
  }, [currentSlide, slides.length, goToSlide]);

  const prevSlide = useCallback(() => {
    goToSlide((currentSlide - 1 + slides.length) % slides.length);
  }, [currentSlide, slides.length, goToSlide]);

  useEffect(() => {
    const timer = setInterval(nextSlide, 6000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  // جلوگیری از حرکت لینک‌های نمایشی
  const handlePreventNavigate = (e) => e.preventDefault();

  // =========================
  // Categories
  // =========================

  const categoriesRef = useRef(null);
  const [categoriesVisible, setCategoriesVisible] = useState(false);

  const FALLBACK_IMAGE =
    "https://images.pexels.com/photos/39429359/pexels-photo-39429359.jpeg?auto=compress&cs=tinysrgb&w=600";

  const categories = [
    {
      id: 1,
      title: "سنگ ساختمانی",
      image:
        "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=500&q=80",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 2L2 7l10 5 10-5-10-5z" />
          <path d="M2 12l10 5 10-5" />
          <path d="M2 17l10 5 10-5" />
        </svg>
      ),
      desc: "سنگ‌های طبیعی برای زیبایی و استحکام ساختمان.",
    },
    {
      id: 2,
      title: "سنگ‌های دکوراتیو",
      image:
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=500&q=80",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M9 18V5l12-2v13" />
          <circle cx="6" cy="18" r="3" />
          <circle cx="18" cy="16" r="3" />
        </svg>
      ),
      desc: "زیبایی‌بخش فضاهای داخلی و خارجی.",
    },
    {
      id: 3,
      title: "مصنوعات سنگی",
      image:
        "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=500&q=80",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path d="M3 9h18" />
          <path d="M9 21V9" />
        </svg>
      ),
      desc: "محصولاتی کاربردی با زیبایی و دوام سنگ طبیعی.",
    },
    {
      id: 4,
      title: "مبلمان سنگی",
      image:
        "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=500&q=80",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M2 20h20" />
          <path d="M4 20V10l8-4 8 4v10" />
          <path d="M8 20v-4h8v4" />
        </svg>
      ),
      desc: "مبلمان سنگی؛ ترکیبی از زیبایی، استحکام و طراحی منحصربه‌فرد.",
    },
    {
      id: 5,
      title: "کانی‌ها و سنگ‌های طبیعی",
      image:
        "https://images.pexels.com/photos/37924947/pexels-photo-37924947.jpeg?auto=compress&cs=tinysrgb&w=600",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 2l4 8-4 12-4-12z" />
          <path d="M6 10l-4 4 4 4" />
          <path d="M18 10l4 4-4 4" />
        </svg>
      ),
      desc: "کانی‌ها و سنگ‌های طبیعی؛ جلوه‌ای از زیبایی و شگفتی طبیعت.",
    },
    {
      id: 6,
      title: "تجهیزات و ملزومات سنگ",
      image:
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=500&q=80",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 01-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" />
        </svg>
      ),
      desc: "تجهیزات و ملزومات سنگ؛ ابزارهای کاربردی برای برش، فرآوری و اجرای سنگ.",
    },
  ];

  useEffect(() => {
  const element = productsRef.current;

  if (!element) return;

  const observer = new IntersectionObserver(
    ([entry]) => {
      setProductsVisible(entry.isIntersecting);
    },
    {
      threshold: 0.1,
    }
  );

  observer.observe(element);

  return () => observer.disconnect();
}, []);

  const handleCategoryPreventNavigate = (e) => e.preventDefault();

  const handleImgError = (e) => {
    const img = e.currentTarget;

    if (img.dataset.fallbackApplied) return;

    img.dataset.fallbackApplied = "true";
    img.src = FALLBACK_IMAGE;
  };

  // =========================
  // Selected Products
  // =========================

  const productsRef = useRef(null);
  const [productsVisible, setProductsVisible] = useState(false);

  const [likedProducts, setLikedProducts] = useState(new Set());
  const [cartQuantities, setCartQuantities] = useState({});
  const [flyingItems, setFlyingItems] = useState([]);

  const products = [
    {
      id: 1,
      title: "اسلب مرمریت امیرآدور",
      vendor: "سنگ پارسبان",
      price: "۶,۸۰۰,۰۰۰",
      unit: "متری",
      image:
        "https://image.qwenlm.ai/public_source/7f9e9d8a-8b2d-4b2a-9031-2dd8132b2c3b/6f00c253e-37f1-48b0-b7ff-214a7b502ffa5868.png",
    },
    {
      id: 2,
      title: "سنگ آلاباستر نورگذر",
      vendor: "معادن آریا",
      price: "۱۲,۵۰۰,۰۰۰",
      unit: "متری",
      image:
        "https://image.qwenlm.ai/public_source/7f9e9d8a-8b2d-4b2a-9031-2dd8132b2c3b/5f00c253e-37f1-48b0-b7ff-214a7b502ffa1762.png",
    },
    {
      id: 3,
      title: "تراورتن کاشان ممتاز",
      vendor: "سنگ نگین",
      price: "۴,۲۰۰,۰۰۰",
      unit: "متری",
      image:
        "https://image.qwenlm.ai/public_source/7f9e9d8a-8b2d-4b2a-9031-2dd8132b2c3b/4f00c253e-37f1-48b0-b7ff-214a7b502ffa9457.png",
    },
    {
      id: 4,
      title: "مرمریت سیلور",
      vendor: "سنگ زرین",
      price: "۷,۶۰۰,۰۰۰",
      unit: "متری",
      image:
        "https://image.qwenlm.ai/public_source/7f9e9d8a-8b2d-4b2a-9031-2dd8132b2c3b/2f00c253e-37f1-48b0-b7ff-214a7b502ffa7741.png",
    },
    {
      id: 5,
      title: "اونیکس سبز",
      vendor: "معادن نگین",
      price: "۱۵,۹۰۰,۰۰۰",
      unit: "متری",
      image:
        "https://image.qwenlm.ai/public_source/7f9e9d8a-8b2d-4b2a-9031-2dd8132b2c3b/1f00c253e-37f1-48b0-b7ff-214a7b502ffa2317.png",
    },
    {
      id: 6,
      title: "گلدان سنگی دست‌ساز",
      vendor: "کارگاه سنگ هنر",
      price: "۳,۹۸۰,۰۰۰",
      unit: "تومان",
      image:
        "https://image.qwenlm.ai/public_source/7f9e9d8a-8b2d-4b2a-9031-2dd8132b2c3b/7f00c253e-37f1-48b0-b7ff-214a7b502ffa2009.png",
    },
  ];

  useEffect(() => {
    const element = productsRef.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setProductsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const getQty = (id) => cartQuantities[id] || 0;

  const changeQty = (id, delta) => {
    setCartQuantities((prev) => {
      const current = prev[id] || 0;
      const next = Math.max(0, current + delta);

      if (next === 0) {
        const updated = { ...prev };
        delete updated[id];
        return updated;
      }

      return { ...prev, [id]: next };
    });
  };

  const handleAddToCart = (id) => {
    changeQty(id, 1);

    const flyId = `${id}-${Date.now()}`;

    setFlyingItems((prev) => [
      ...prev,
      { flyId, productId: id },
    ]);

    setTimeout(() => {
      setFlyingItems((prev) =>
        prev.filter((f) => f.flyId !== flyId)
      );
    }, 850);
  };

  const toggleLike = (id) => {
    setLikedProducts((prev) => {
      const next = new Set(prev);

      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }

      return next;
    });
  };

  // =========================
  // Render
  // =========================

  return (
    <main>
      <Navbar />

      {/* =========================
          Hero Section
      ========================= */}

      <section className="hero-section" dir="rtl">
       
<div className="hero-slides">

  <AnimatePresence initial={false} mode="sync">

    {slides.map((slide, index) => (

      index === currentSlide && (

        <motion.div
          key={slide.id}
          className="hero-slide active"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: "easeInOut" }}
        >

          <motion.div
            className="slide-image"
            style={{
              backgroundImage: `url(${slide.image})`
            }}
            initial={{ scale: 1.12 }}
            animate={{ scale: 1 }}
            transition={{
              duration: 1.5,
              ease: [0.22, 1, 0.36, 1]
            }}
          />

          <div className="slide-overlay" />
          <div className="slide-gradient" />

        </motion.div>

      )

    ))}

  </AnimatePresence>

</div>


        <div className="hero-content">
          <div className="hero-container">
            <div className="hero-text-wrapper">
                <AnimatePresence mode="wait">

    <motion.div
      key={currentSlide}
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{
        duration: 0.65,
        ease: [0.22, 1, 0.36, 1]
      }}
    >

      <h1 className="hero-title">
        {slides[currentSlide].title
          .split("،")
          .map((word, i, arr) => (
            <span key={i} className="title-word">
              {word.trim()}
              {i < arr.length - 1 && (
                <span className="title-comma">،</span>
              )}
            </span>
          ))}
      </h1>

      <p className="hero-subtitle">
        {slides[currentSlide].subtitle}
      </p>

    </motion.div>

  </AnimatePresence>

              <div className="hero-buttons">
                <a
                  href="#"
                  className="btn-primary"
                  onClick={handlePreventNavigate}
                >
                  <span>مشاهده محصولات</span>

                  <svg
                    className="btn-arrow"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M19 12H5" />
                    <path d="M12 19l-7-7 7-7" />
                  </svg>
                </a>

                <a
                  href="#"
                  className="btn-secondary"
                  onClick={handlePreventNavigate}
                >
                  <span>ثبت‌نام فروشنده</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Features Bar */}

        <div className="hero-features">
          <div className="hero-container">
            <div className="features-grid">
              {features.map((feature, index) => (
                <div className="feature-item" key={index}>
                  <div className="feature-icon">
                    {feature.icon}
                  </div>

                  <span className="feature-label">
                    {feature.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Carousel Controls */}

        <div className="hero-controls">
          <button
            className="control-btn prev-btn"
            onClick={prevSlide}
            aria-label="اسلاید قبلی"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>

          <div className="carousel-dots">
            {slides.map((_, index) => (
              <button
                key={index}
                className={`dot ${
                  index === currentSlide ? "active" : ""
                }`}
                onClick={() => goToSlide(index)}
                aria-label={`اسلاید ${index + 1}`}
              >
                <span className="dot-fill" />
              </button>
            ))}
          </div>

          <button
            className="control-btn next-btn"
            onClick={nextSlide}
            aria-label="اسلاید بعدی"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
        </div>
      </section>

      {/* =========================
          Categories Section
      ========================= */}

      <section
        className="categories-section"
        dir="rtl"
        ref={categoriesRef}
      >
        <div className="categories-container">
          
<motion.div
  className="categories-grid"
  initial="hidden"
  whileInView="visible"
  viewport={{ once: false, amount: 0.15 }}
  variants={{
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.12
      }
    }
  }}
>

  {categories.map((category, index) => (

    <motion.a
      href="#"
      key={category.id}
      className="category-card visible"
      onClick={handleCategoryPreventNavigate}
      variants={{
        hidden: {
          opacity: 0,
          y: 35,
          scale: 0.97
        },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: {
            duration: 0.65,
            ease: [0.22, 1, 0.36, 1]
          }
        }
      }}
      whileHover={{
        y: -7,
        transition: { duration: 0.3 }
      }}
    >

      <div className="card-image-wrapper">

        <motion.img
          src={category.image}
          alt={category.title}
          className="card-image"
          loading="lazy"
          onError={handleImgError}
          whileHover={{ scale: 1.06 }}
          transition={{ duration: 0.6 }}
        />

      </div>

      <div className="card-content">

        <h3 className="card-title">
          {category.title}
        </h3>

        <div className="card-icon">
          {category.icon}
        </div>

      </div>

      <p>{category.desc}</p>

    </motion.a>

  ))}

</motion.div>

        </div>
      </section>

      {/* =========================
          Selected Products Section
      ========================= */}

      <section
        className="selected-products"
        dir="rtl"
        ref={productsRef}
      >
        <div className="sp-container">
          {/* Section Header */}

          <div className="sp-header">
            <div className="sp-title-wrapper">
              <h2
                className={`sp-title ${
                  productsVisible ? "visible" : ""
                }`}
              >
                محصولات منتخب

                <span className="title-underline" />
              </h2>
            </div>

            <a
              href="#"
              className={`sp-view-all ${
                productsVisible ? "visible" : ""
              }`}
              onClick={handlePreventNavigate}
            >
              <span>مشاهده همه محصولات</span>

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M19 12H5" />
                <path d="M12 19l-7-7 7-7" />
              </svg>
            </a>
          </div>

          {/* Products Grid */}

          
<motion.div
   className="products-grid"
  initial="hidden"
  whileInView="visible"
  viewport={{ once: false, amount: 0.1 }}
>

  {products.map((product) => {

    const qty = getQty(product.id);
    const isExpanded = qty > 0;

    return (

      <motion.article
        key={product.id}
        className="product-card visible"
        layout
        variants={{
          hidden: {
            opacity: 0,
            y: 35,
            scale: 0.96
          },
          visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: {
              duration: 0.65,
              ease: [0.22, 1, 0.36, 1]
            }
          }
        }}
        whileHover={{
          y: -5,
          transition: { duration: 0.3 }
        }}
      >

        <div className="product-image-wrapper">

          <motion.img
            src={product.image}
            alt={product.title}
            className="product-image"
            loading="lazy"
            whileHover={{ scale: 1.055 }}
            transition={{ duration: 0.65 }}
          />

          <div className="image-overlay" />

          {/* دکمه علاقه‌مندی فعلی */}
          <button
            className={`like-btn ${
              likedProducts.has(product.id) ? "liked" : ""
            }`}
            onClick={() => toggleLike(product.id)}
            aria-label="افزودن به علاقه‌مندی"
          >

            {/* SVG قلب فعلی خودت را اینجا قرار بده */}

          </button>

        </div>

        <div className="product-content">

          <h3 className="product-title">
            {product.title}
          </h3>

          <div className="product-vendor">
            {/* SVG فروشنده فعلی */}
            <span>{product.vendor}</span>
          </div>

          <div className="product-footer">

            <div className="product-price">

              <span className="price-label">
                {product.unit === "تومان" ? "" : "از متری "}
              </span>

              <span className="price-value">
                {product.price}
              </span>

              <span className="price-unit">
                {" "}{product.unit}
              </span>

            </div>

            {/* منطق سبد خرید قبلی بدون تغییر */}
            <div
              className={`cart-zone ${
                isExpanded ? "expanded" : ""
              }`}
            >

              <button
                className="add-to-cart"
                onClick={() => handleAddToCart(product.id)}
                aria-label="افزودن به سبد خرید"
                tabIndex={isExpanded ? -1 : 0}
              >
                <FaShoppingCart/>
              </button>

              <div
                className="qty-stepper"
                aria-hidden={!isExpanded}
              >

                <button
                  className="qty-btn qty-minus"
                  onClick={() => changeQty(product.id, -1)}
                  tabIndex={isExpanded ? 0 : -1}
                >
                  −
                </button>

                <span className="qty-num" key={qty}>
                  {qty.toLocaleString("fa-IR")}
                </span>

                <button
                  className="qty-btn qty-plus"
                  onClick={() => changeQty(product.id, 1)}
                  tabIndex={isExpanded ? 0 : -1}
                >
                  +
                </button>

              </div>

            </div>

          </div>

        </div>

      </motion.article>

    );

  })}

</motion.div>

        </div>
      </section>

      {/* =========================
          Description Hero
      ========================= */}

      <motion.section  className="description-hero"
  dir="rtl"
  initial={{ opacity: 0, y: 45 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: false, amount: 0.2 }}
  transition={{
    duration: 0.9,
    ease: [0.22, 1, 0.36, 1]
  }}>
        <div className="description-background">
          <div className="description-container">
            <div className="description-title">
              <h2>از معدن تا بازار جهانی</h2>

              <p>فرصتی برای معرفی، فروش و صادرات</p>
              <p>محصولات سنگی ایران</p>

              <a
                href="#"
                onClick={handlePreventNavigate}
              >
                <span>بخش صادرات</span>
                <FaArrowLeft className="icon" />
              </a>
            </div>
          </div>
        </div>
      </motion.section>

      <motion.section
  className="mine-banner"
  initial={{ opacity: 0, y: 45 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: false, amount: 0.2 }}
  transition={{
    duration: 1,
    ease: [0.22, 1, 0.36, 1]
  }}
>

      {/* Image Section */}
      <div className="mine-banner-image">
        <img
          src={mineCar}
          alt="معدن سنگ و محصولات معدنی"
        />
      </div>

      {/* Content Section */}
      <div className="mine-banner-content">

        <div className="mine-banner-label">
          <span className="label-line"></span>
          درباره کافه معدن
        </div>

        <h2>
          کافه معدن؛ مرجع تخصصی سنگ و محصولات معدنی
        </h2>

        <p>
          کافه معدن یک پلتفرم تخصصی و فروشگاه آنلاین در حوزه سنگ‌های
          طبیعی و محصولات معدنی است. هدف ما ایجاد تجربه‌ای مطمئن،
          ساده و حرفه‌ای برای خرید انواع سنگ‌های ساختمانی، تزئینی،
          اسلب و سنگ‌های قیمتی، همراه با مشاوره تخصصی و اطلاعات
          کاربردی در زمینه انتخاب، استفاده و نگهداری از سنگ‌هاست.
        </p>

        <a href="/about" className="mine-banner-button">
          بیشتر درباره ما
          <span><FaArrowLeft fontSize={15}/></span>
        </a>

      </div>
    </motion.section>

<ConsultationBanner/>
      <Footer />
    </main>
  );
}

export default Home;
