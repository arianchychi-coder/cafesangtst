
import React, { useMemo, useState, useEffect, useRef } from "react";
import "./FilterSidebar.css";

const FilterSidebar = ({ onApply }) => {

  const [expandedSections, setExpandedSections] = useState({
    category: true,
    color: true,
    slabType: true
  });

  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedColors, setSelectedColors] = useState([]);
  const [selectedSlabTypes, setSelectedSlabTypes] = useState([]);
  const [categorySearch, setCategorySearch] = useState("");

  const categories = [
    { id: "marble", label: "سنگ مرمریت", count: 124 },
    { id: "travertine", label: "سنگ تراورتن", count: 89 },
    { id: "granite", label: "سنگ گرانیت", count: 67 },
    { id: "onyx", label: "سنگ اونیکس", count: 34 },
    { id: "chinese", label: "سنگ چینی", count: 52 }
  ];

  const colors = [
    {
      id: "black",
      name: "مشکی",
      hex: "#1a1512",
      gradient: "linear-gradient(135deg, #1a1512, #2B2320)"
    },
    {
      id: "gray",
      name: "خاکستری",
      hex: "#8a8179",
      gradient: "linear-gradient(135deg, #6b635c, #8a8179)"
    },
    {
      id: "beige",
      name: "بژ",
      hex: "#E3D3C1",
      gradient: "linear-gradient(135deg, #d4c4b2, #E3D3C1)"
    },
    {
      id: "cream",
      name: "کرم",
      hex: "#F6F2E9",
      gradient: "linear-gradient(135deg, #ede5d8, #F6F2E9)"
    },
    {
      id: "white",
      name: "سفید",
      hex: "#ffffff",
      gradient: "linear-gradient(135deg, #f5f5f5, #ffffff)"
    }
  ];

  const slabTypes = [
    { id: "glossy", label: "ساب براق", icon: "✨" },
    { id: "matte", label: "ساب مات", icon: "🌫️" },
    { id: "leather", label: "ساب چرمی", icon: "🧶" }
  ];

  const filteredCategories = useMemo(() => {
    if (!categorySearch.trim()) return categories;

    return categories.filter((category) =>
      category.label.includes(categorySearch.trim())
    );
  }, [categorySearch]);

  const totalActiveFilters =
    selectedCategories.length +
    selectedColors.length +
    selectedSlabTypes.length;

  const toggleSection = (section) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const toggleItem = (id, selected, setter) => {
    setter((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  };

  const applyFilters = () => {
    onApply?.({
      categories: [...selectedCategories],
      colors: [...selectedColors],
      slabTypes: [...selectedSlabTypes]
    });
  };

  const resetAll = () => {
    setSelectedCategories([]);
    setSelectedColors([]);
    setSelectedSlabTypes([]);
    setCategorySearch("");

    onApply?.({
      categories: [],
      colors: [],
      slabTypes: []
    });
  };



  const sidebarRef = useRef(null);

useEffect(() => {
  const sidebar = sidebarRef.current;
  if (!sidebar) return;

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        sidebar.classList.add("filter-is-visible");
      } else {
        sidebar.classList.remove("filter-is-visible");
      }
    },
    {
      threshold: 0.15,
    }
  );

  observer.observe(sidebar);

  return () => observer.disconnect();
}, []);

  return (
    <aside className="filter-sidebar" dir="rtl" ref={sidebarRef}>

      {/* Header */}
      <div className="filter-header">

        <div className="filter-title-wrapper">

          <div className="filter-icon-wrapper">
            <svg
              className="filter-icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
            </svg>

            <div className="icon-pulse" />
          </div>

          <h2 className="filter-title">فیلتر محصولات</h2>

        </div>

        {totalActiveFilters > 0 && (
          <button className="reset-btn" onClick={resetAll}>

            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 12a9 9 0 109-9 9.75 9.75 0 00-6.74 2.74L3 8" />
              <path d="M3 3v5h5" />
            </svg>

            <span>پاک کردن</span>

            <span className="filter-count">
              {totalActiveFilters.toLocaleString("fa-IR")}
            </span>

          </button>
        )}

      </div>

      {/* Category Section */}
      <div className="filter-section">

        <button
          className={`section-header ${expandedSections.category ? "expanded" : ""}`}
          onClick={() => toggleSection("category")}
        >

          <div className="section-title-wrapper">
            <span className="section-title">دسته‌بندی</span>
            <span className="section-count">
              {categories.length.toLocaleString("fa-IR")}
            </span>
          </div>

          <div className="section-arrow-wrapper">
            <svg
              className="section-arrow"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M6 9l6 6 6-6" />
            </svg>
          </div>

        </button>

        <div className={`section-content ${expandedSections.category ? "expanded" : ""}`}>

          <div className="category-search">

            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="M21 21l-4.35-4.35" />
            </svg>

            <input
              type="text"
              placeholder="جستجو در دسته‌ها..."
              value={categorySearch}
              onChange={(e) => setCategorySearch(e.target.value)}
            />

          </div>

          <div className="checkbox-list">

            {filteredCategories.map((cat, index) => (

              <label
                key={cat.id}
                className={`checkbox-item ${selectedCategories.includes(cat.id) ? "checked" : ""}`}
                style={{ animationDelay: `${index * 50}ms` }}
              >

                <div className="custom-checkbox">

                  <input
                    type="checkbox"
                    checked={selectedCategories.includes(cat.id)}
                    onChange={() =>
                      toggleItem(cat.id, selectedCategories, setSelectedCategories)
                    }
                  />

                  <div className="checkbox-bg" />

                  <svg
                    className="check-icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>

                </div>

                <span className="checkbox-label">{cat.label}</span>

                <span className="checkbox-count">
                  {cat.count.toLocaleString("fa-IR")}
                </span>

              </label>

            ))}

            {filteredCategories.length === 0 && (
              <div className="no-results">نتیجه‌ای یافت نشد</div>
            )}

          </div>

        </div>

      </div>

      {/* Color Section */}
      <div className="filter-section">

        <button
          className={`section-header ${expandedSections.color ? "expanded" : ""}`}
          onClick={() => toggleSection("color")}
        >

          <div className="section-title-wrapper">
            <span className="section-title">رنگ سنگ</span>
            <span className="section-count">
              {colors.length.toLocaleString("fa-IR")}
            </span>
          </div>

          <div className="section-arrow-wrapper">
            <svg
              className="section-arrow"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M6 9l6 6 6-6" />
            </svg>
          </div>

        </button>

        <div className={`section-content ${expandedSections.color ? "expanded" : ""}`}>

          <div className="color-chips-grid">

            {colors.map((color, index) => (

              <button
                type="button"
                key={color.id}
                className={`color-chip ${selectedColors.includes(color.id) ? "selected" : ""}`}
                onClick={() =>
                  toggleItem(color.id, selectedColors, setSelectedColors)
                }
                style={{
                  "--chip-gradient": color.gradient,
                  "--chip-hex": color.hex,
                  animationDelay: `${index * 60}ms`
                }}
              >

                <div className="chip-preview" />

                <div className="chip-content">
                  <span className="chip-name">{color.name}</span>

                  <div className="chip-check">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                </div>

                <div className="chip-glow" />

              </button>

            ))}

          </div>

        </div>

      </div>

      {/* Slab Type Section */}
      <div className="filter-section">

        <button
          className={`section-header ${expandedSections.slabType ? "expanded" : ""}`}
          onClick={() => toggleSection("slabType")}
        >

          <div className="section-title-wrapper">
            <span className="section-title">نوع ساب</span>
            <span className="section-count">
              {slabTypes.length.toLocaleString("fa-IR")}
            </span>
          </div>

          <div className="section-arrow-wrapper">
            <svg
              className="section-arrow"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M6 9l6 6 6-6" />
            </svg>
          </div>

        </button>

        <div className={`section-content ${expandedSections.slabType ? "expanded" : ""}`}>

          <div className="slab-type-list">

            {slabTypes.map((type, index) => (

              <button
                type="button"
                key={type.id}
                className={`slab-type-item ${selectedSlabTypes.includes(type.id) ? "selected" : ""}`}
                onClick={() =>
                  toggleItem(type.id, selectedSlabTypes, setSelectedSlabTypes)
                }
                style={{ animationDelay: `${index * 60}ms` }}
              >

                <span className="slab-icon">{type.icon}</span>
                <span className="slab-label">{type.label}</span>

                <div className="slab-check">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>

              </button>

            ))}

          </div>

        </div>

      </div>

      {/* Apply Button */}
      <div className="filter-footer">

        <button
          className="apply-btn"
          onClick={applyFilters}
          disabled={totalActiveFilters === 0}
        >

          <span className="apply-text">اعمال فیلترها</span>

          {totalActiveFilters > 0 && (
            <span className="apply-count">
              {totalActiveFilters.toLocaleString("fa-IR")}
            </span>
          )}

          <div className="btn-shine" />

        </button>

      </div>

    </aside>
  );
};

export default FilterSidebar;
