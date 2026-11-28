
import React, { useEffect, useRef } from "react";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "./MiningPlatforms.css";

const sections = [
  {
    title: "معدن مشاور",
    description:
      "مشاوره تخصصی از اکتشاف تا فروش ماده معدنی و همچنین مشاوره سرمایه‌گذاری در حوزه معدن و صنایع معدنی.",
    icon: "fa-solid fa-chart-line",
    image: "/images/mining-consultant.jpg",
    className: "consultant"
  },
  {
    title: "معدن داد",
    description:
      "پلتفرم حقوقی کافه معدن شامل قراردادهای عمومی و تخصصی، خدمات ثبت معدن، اخذ مجوزها، داوری و همراهی وکیل متخصص در جلسات قرارداد.",
    icon: "fa-solid fa-scale-balanced",
    image: "/images/mining-law.jpg",
    className: "law"
  },
  {
    title: "معدن آذر",
    description:
      "خدمات تخصصی تبلیغات برای معادن و صنایع معدنی، از تهیه فیلم تبلیغاتی و عکاسی صنعتی تا تولید محتوای فضای مجازی و سایت.",
    icon: "fa-solid fa-video",
    image: "/images/mining-media.jpg",
    className: "media"
  },
  {
    title: "معدن آکادمی",
    description:
      "مرکز آموزش‌های تخصصی معدن در حوزه مهارت‌های نرم، مهارت‌های بازاریابی و فروش، ایجاد درآمد و تربیت مدیر فروش با همکاری دانشگاه تهران.",
    icon: "fa-solid fa-graduation-cap",
    image: "/images/mining-academy.jpg",
    className: "academy"
  }
];

const MiningSections = () => {

  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {

        if (entry.isIntersecting) {
          section.classList.add("is-active");
        } else {
          section.classList.remove("is-active");
        }

      },
      {
        threshold: 0.25
      }
    );

    observer.observe(section);

    return () => observer.disconnect();

  }, []);

  return (
    <section
      className="mining-platform"
      dir="rtl"
      ref={sectionRef}
    >

      <div className="mining-platform-inner">

        <div className="mining-platform-heading">

          <span className="heading-line"></span>

          <h2>
            پلتفرم کافه معدن از ۴ بخش مختلف تشکیل شده است
          </h2>

          <span className="heading-line"></span>

        </div>

        <div className="mining-platform-grid">

          {sections.map((item, index) => (

            <div
              className={`mining-card ${item.className}`}
              key={index}
              style={{
                "--card-index": index
              }}
            >

              <div className="mining-card-content">

                <div className="mining-card-icon">
                  <i className={item.icon}></i>
                </div>

                <div className="mining-card-text">

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>

                </div>

              </div>

              <div className="mining-card-image">

                <img
                  src={item.image}
                  alt={item.title}
                />

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
};

export default MiningSections;
