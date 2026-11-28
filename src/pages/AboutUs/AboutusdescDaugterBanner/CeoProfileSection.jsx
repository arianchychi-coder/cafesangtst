import { useEffect, useRef, useState } from "react";
import "@fontsource/vazirmatn/400.css";
import "@fontsource/vazirmatn/500.css";
import "@fontsource/vazirmatn/600.css";
import "@fontsource/vazirmatn/700.css";
import "@fontsource/vazirmatn/800.css";
import "./CeoProfileSection.css";

const highlights = [
  "رهبری استراتژیک مجموعه و توسعه کسب‌وکار",
  "تجربه مدیریت پروژه‌های صنعتی و معدنی",
  "تمرکز بر رشد پایدار، نوآوری و ارتباط مؤثر",
  "هدایت تیم‌ها با رویکرد تخصص، اعتماد و نتیجه‌محوری",
];

/**
 * A regular section in the page layout — intentionally NOT fixed or sticky.
 * Replace imageSrc with a verified portrait if this design is used in production.
 */
export default function CeoProfileSection({
  imageSrc = "/images/ceo-profile.png",
}) {
  const rootRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -24px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={rootRef}
      dir="rtl"
      aria-labelledby="cm-ceo-heading"
      className={`cm-ceo${isVisible ? " cm-ceo--visible" : ""}`}
    >
      <svg
        className="cm-ceo__contours"
        viewBox="0 0 250 500"
        fill="none"
        aria-hidden="true"
        preserveAspectRatio="xMinYMid meet"
      >
        <path d="M-95 5C16 26 6 90 76 126S201 184 129 256 73 335 101 408 177 466 220 522" />
        <path d="M-112 35C-6 55 18 115 83 152S178 205 114 275 54 343 82 418 146 469 190 535" />
        <path d="M-126 65C-25 89 19 141 69 175S156 226 97 290 39 362 63 430 124 486 156 539" />
        <path d="M-149 92C-39 121 3 163 50 201S139 244 78 312 19 373 43 441 104 499 128 559" />
        <path d="M-166 120C-63 153-15 194 29 228S119 260 58 331 2 394 27 459 90 515 105 566" />
        <path d="M-189 147C-84 183-41 223 11 258S97 286 43 349-20 410 5 481 67 529 87 585" />
        <path d="M-214 172C-108 206-67 257-12 284S75 307 23 369-42 424-17 499 42 551 61 602" />
      </svg>

      <div className="cm-ceo__content">
        <div className="cm-ceo__eyebrow">
          <span className="cm-ceo__eyebrow-rule" aria-hidden="true" />
          <span>مدیرعامل کافه معدن</span>
          <span className="cm-ceo__eyebrow-rule" aria-hidden="true" />
        </div>

        <h2 className="cm-ceo__heading" id="cm-ceo-heading">
          مدیرعامل مجموعه
        </h2>

        <ul className="cm-ceo__highlights">
          {highlights.map((item, index) => (
            <li key={item} style={{ "--item-index": index }}>
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="cm-ceo__media">
        <img
          src={imageSrc}
          alt="تصویر پرتره مدیریتی در فضای دفتر کار"
          className="cm-ceo__image"
          loading="lazy"
          decoding="async"
        />
        <span className="cm-ceo__media-shade" aria-hidden="true" />
        <span className="cm-ceo__media-light" aria-hidden="true" />
      </div>
    </section>
  );
}
