
import { useEffect, useRef, useState } from "react";

import "@fontsource/vazirmatn/400.css";
import "@fontsource/vazirmatn/500.css";
import "@fontsource/vazirmatn/600.css";
import "@fontsource/vazirmatn/700.css";
import "@fontsource/vazirmatn/800.css";

import "./MiningHoldingBanner.css";

export default function MiningHoldingBanner() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    if (!("IntersectionObserver" in window)) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -35px 0px",
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`cm-holding-section ${
        isVisible ? "is-visible" : ""
      }`}
      dir="rtl"
      aria-labelledby="cm-holding-title"
    >
      {/* Decorative topographic pattern */}
      <div
        className="cm-holding-section__pattern"
        aria-hidden="true"
      />

      {/* Text area */}
      <div className="cm-holding-section__content">

        <div className="cm-holding-section__copy">

          <span className="cm-holding-section__eyebrow">
            <span className="cm-holding-section__eyebrow-line" />
            همراه مطمئن صنعت و معدن
          </span>

          <h2
            id="cm-holding-title"
            className="cm-holding-section__title"
          >
            هلدینگ
            <span> کافه معدن</span>
          </h2>

          <p className="cm-holding-section__description">
            هلدینگ کافه معدن در تمامی زمینه‌های وابسته به معدن و
            صنعت در کنار شماست تا خیال شما از بابت همه مراحل
            راحت باشد.
          </p>

          <div
            className="cm-holding-section__bottom-line"
            aria-hidden="true"
          >
            <span />
          </div>

        </div>
      </div>

      {/* Mineral photograph */}
      <div
        className="cm-holding-section__visual"
        aria-hidden="true"
      >
        <img
          className="cm-holding-section__image"
          src="/images/rock.png"
          alt=""
          loading="lazy"
          decoding="async"
        />

        <div className="cm-holding-section__image-shade" />

        <div className="cm-holding-section__image-glow" />
      </div>

      {/* Diagonal gold divider */}
      <div
        className="cm-holding-section__divider"
        aria-hidden="true"
      >
        <span />
      </div>

      {/* Fine decorative border */}
      <div
        className="cm-holding-section__inner-border"
        aria-hidden="true"
      />
    </section>
  );
}
