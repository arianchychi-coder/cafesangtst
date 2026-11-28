import { useState, useMemo, useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";

import FilterSidebar from "./slidebarproducts/FilterSidebar";
import "./Products.css";

import {
  FiMenu,
  FiCheck,
  FiChevronDown,
  FiGrid
} from "react-icons/fi";

import StoneBanner from "./heroproducts/StoneBanner";
import Navbar from "../../componnets/Navbar/Navbar";
import Footer from "../../componnets/Footer/Footer";
import ConsultationBanner from "../AboutUs/ConsultationBanner/ConsultationBanner";

function Products() {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState("پیش‌فرض");

  // فیلترهای اعمال‌شده از سایدبار
  const [activeFilters, setActiveFilters] = useState({
    categories: [],
    colors: [],
    slabTypes: []
  });

  const options = [
    "پیش‌فرض",
    "جدیدترین محصولات",
    "ارزان‌ترین",
    "گران‌ترین",
    "محبوب‌ترین"
  ];

  // اطلاعات محصولات
  const products = [
    {
      id: 1,
      image: "/images/Polished Beige Marble Slab Showroom Display.png",
      title: "سنگ چینی الیگودرز",
      size: "۴۰ × ۸۰ سانتی‌متر",
      price: "۱٬۲۸۰٬۰۰۰ تومان",
      priceValue: 1280000,
      category: "chinese",
      color: "white",
      slabType: "glossy",
      popularity: 90
    },
    {
      id: 2,
      image: "/images/Polished Cream Travertine Slab Display.png",
      title: "سنگ تراورتن کرم عباس آباد",
      size: "۴۰ × ۸۰ سانتی‌متر",
      price: "۹۸۰٬۰۰۰ تومان",
      priceValue: 980000,
      category: "travertine",
      color: "cream",
      slabType: "glossy",
      popularity: 85
    },
    {
      id: 3,
      image: "/images/Silver Travertine Showroom Slab.png",
      title: "سنگ تراورتن سیلور",
      size: "۴۰ × ۸۰ سانتی‌متر",
      price: "۱٬۳۵۰٬۰۰۰ تومان",
      priceValue: 1350000,
      category: "travertine",
      color: "gray",
      slabType: "glossy",
      popularity: 75
    },
    {
      id: 4,
      image: "/images/Najafabad Black Marble Showcase.png",
      title: "سنگ مرمریت مشکی نجف آباد",
      size: "۴۰ × ۸۰ سانتی‌متر",
      price: "۱٬۲۸۰٬۰۰۰ تومان",
      priceValue: 1280000,
      category: "marble",
      color: "black",
      slabType: "glossy",
      popularity: 95
    }
  ];

  // فیلتر کردن محصولات
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const categoryMatch =
        activeFilters.categories.length === 0 ||
        activeFilters.categories.includes(product.category);

      const colorMatch =
        activeFilters.colors.length === 0 ||
        activeFilters.colors.includes(product.color);

      const slabTypeMatch =
        activeFilters.slabTypes.length === 0 ||
        activeFilters.slabTypes.includes(product.slabType);

      return categoryMatch && colorMatch && slabTypeMatch;
    });
  }, [products, activeFilters]);

  // مرتب‌سازی محصولات
  const sortedProducts = useMemo(() => {
    const result = [...filteredProducts];

    switch (selected) {
      case "ارزان‌ترین":
        return result.sort((a, b) => a.priceValue - b.priceValue);

      case "گران‌ترین":
        return result.sort((a, b) => b.priceValue - a.priceValue);

      case "جدیدترین محصولات":
        return result.sort((a, b) => b.id - a.id);

      case "محبوب‌ترین":
        return result.sort((a, b) => b.popularity - a.popularity);

      default:
        return result;
    }
  }, [filteredProducts, selected]);

  // پاک کردن فیلترها
  const clearFilters = () => {
    setActiveFilters({
      categories: [],
      colors: [],
      slabTypes: []
    });
  };



  const productsSectionRef = useRef(null);

useEffect(() => {
    const section = productsSectionRef.current;

    if (!section) return;

    const observer = new IntersectionObserver(
        ([entry]) => {
            if (entry.isIntersecting) {
                section.classList.add("products-is-visible");
            } else {
                section.classList.remove("products-is-visible");
            }
        },
        {
            threshold: 0.15
        }
    );

    observer.observe(section);

    return () => observer.disconnect();
}, []);

  return (
    <section className="products-page" dir="rtl">

      <div className="products-container">

        <main className="products-main">

          {/* Header */}
          <Navbar />

          {/* Hero */}
          <StoneBanner />

          {/* Filter Section */}
          <section className="products-mid" ref={productsSectionRef}>

            {/* Sidebar */}
            <FilterSidebar onApply={setActiveFilters} />

            <div className="products-products">

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  width: "100%"
                }}
              >

                {/* تعداد محصولات */}
                <h3>
                  نمایش {sortedProducts.length.toLocaleString("fa-IR")} از{" "}
                  {products.length.toLocaleString("fa-IR")} محصول
                </h3>

                <div className="products-product-top-filter">

                  <h3>مرتب سازی</h3>

                  <div className="sort-dropdown">

                    <div className="sort-wrapper">

                      <button
                        className={`sort-trigger ${isOpen ? "active" : ""}`}
                        onClick={() => setIsOpen(!isOpen)}
                      >
                        <span>{selected}</span>

                        <FiChevronDown
                          className={`sort-arrow ${isOpen ? "rotate" : ""}`}
                        />
                      </button>

                      {isOpen && (
                        <>
                          <div
                            className="sort-overlay"
                            onClick={() => setIsOpen(false)}
                          />

                          <div className="sort-options">

                            {options.map((option) => (
                              <div
                                key={option}
                                className={`sort-option ${
                                  selected === option ? "selected" : ""
                                }`}
                                onClick={() => {
                                  setSelected(option);
                                  setIsOpen(false);
                                }}
                              >
                                <span>{option}</span>

                                {selected === option && <FiCheck />}
                              </div>
                            ))}

                          </div>
                        </>
                      )}

                    </div>

                  </div>

                  <div className="products-product-top-filter-icon">
                    <FiMenu fontSize={23} />
                  </div>

                  <div className="products-product-top-filter-icon">
                    <FiGrid fontSize={23} />
                  </div>

                </div>

              </div>

              {/* Products */}
              <div className="products-products-box">

                <AnimatePresence mode="wait">

                  {sortedProducts.length > 0 ? (

                    <motion.div
                      key={JSON.stringify(activeFilters) + selected}
                      className="products-boxs"
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      variants={{
                        hidden: {
                          opacity: 0,
                          y: 15
                        },
                        visible: {
                          opacity: 1,
                          y: 0,
                          transition: {
                            staggerChildren: 0.09,
                            delayChildren: 0.05
                          }
                        },
                        exit: {
                          opacity: 0,
                          y: -8,
                          transition: {
                            duration: 0.18
                          }
                        }
                      }}
                    >

                      {sortedProducts.map((product) => (

                        <motion.div
                          className="products-box"
                          key={product.id}
                          layout
                          variants={{
                            hidden: {
                              opacity: 0,
                              y: 20,
                              scale: 0.97
                            },
                            visible: {
                              opacity: 1,
                              y: 0,
                              scale: 1,
                              transition: {
                                duration: 0.4,
                                ease: [0.22, 1, 0.36, 1]
                              }
                            },
                            exit: {
                              opacity: 0,
                              scale: 0.96,
                              transition: {
                                duration: 0.2
                              }
                            }
                          }}
                        >

                          <motion.img
                            src={product.image}
                            alt={product.title}
                            loading="lazy"
                            whileHover={{
                              scale: 1.04
                            }}
                            transition={{
                              duration: 0.4
                            }}
                          />

                          <div
                            style={{
                              lineHeight: "2",
                              padding: "1rem 1rem"
                            }}
                          >
                            <h3>{product.title}</h3>

                            <p>{product.size}</p>

                            <span>{product.price}</span>
                          </div>

                        </motion.div>

                      ))}

                    </motion.div>

                  ) : (

                    <motion.div
                      key="empty"
                      className="no-products"
                      initial={{
                        opacity: 0,
                        y: 15
                      }}
                      animate={{
                        opacity: 1,
                        y: 0
                      }}
                      exit={{
                        opacity: 0
                      }}
                      transition={{
                        duration: 0.35
                      }}
                    >

                      <h3>محصولی پیدا نشد!</h3>

                      <p>
                        محصولی با مشخصات انتخاب‌شده پیدا نشد.
                      </p>

                      <button
                        onClick={clearFilters}
                        type="button"
                      >
                        پاک کردن فیلترها
                      </button>

                    </motion.div>

                  )}

                </AnimatePresence>

              </div>

            </div>

          </section>

          

          <ConsultationBanner/>

          {/* Footer */}
          <Footer />

        </main>

      </div>

    </section>
  );
}

export default Products;