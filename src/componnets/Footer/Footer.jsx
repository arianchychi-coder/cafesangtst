
import React from "react";
import {
  FaTelegramPlane,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaMountain,
  FaPaperPlane,
} from "react-icons/fa";

import "./Footer.css";

const Footer = () => {
  const quickLinks = [
    "خانه",
    "فروشگاه",
    "مقالات",
    "درباره ما",
    "تماس با ما",
  ];

  const categories = [
    "سنگ اسلب",
    "سنگ ساختمانی",
    "سنگ تزئینی",
    "سنگ کف‌پوش",
    "گرانیت و مرمریت",
    "تراورتن و مرمر",
  ];


   const LogoSVG = ({ id }) => (
    <svg style={{width:"3rem"}} viewBox="0 0 100 120" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id={id} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E8705A" />
          <stop offset="45%" stopColor="#C75A3E" />
          <stop offset="100%" stopColor="#2B2320" />
        </linearGradient>
      </defs>
      <path
        d="M50 5 C75 5, 90 20, 92 50 C94 80, 85 110, 50 115 C15 110, 6 80, 8 50 C10 20, 25 5, 50 5Z"
        fill={`url(#${id})`}
      />
      <path d="M15 55 Q35 48, 55 52 Q70 55, 85 45" stroke="white" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M12 62 Q35 55, 55 59 Q70 62, 88 52" stroke="white" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M10 70 Q35 62, 55 66 Q70 69, 90 60" stroke="white" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M12 78 Q35 70, 55 74 Q70 77, 88 68" stroke="white" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M15 86 Q35 78, 55 82 Q70 85, 85 76" stroke="white" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    </svg>
  );

  return (
    <footer className="main-footer" dir="rtl">

      <div className="footer-container">

        {/* Brand */}
        <div className="footer-brand">

          <div className="footer-logo">
            <span>کافه سنگ</span>
            <LogoSVG id="stoneGrad"/>
          </div>

          <p>
            فروشگاه و مرجع تخصصی سنگ‌های طبیعی
            <br />
            و محصولات معدنی در ایران
          </p>

          <div className="footer-socials">
            <a href="#" aria-label="Telegram">
              <FaTelegramPlane />
            </a>

            <a href="#" aria-label="Instagram">
              <FaInstagram />
            </a>

            <a href="#" aria-label="LinkedIn">
              <FaLinkedinIn />
            </a>

            <a href="#" aria-label="YouTube">
              <FaYoutube />
            </a>
          </div>

        </div>

        {/* Quick Links */}
        <div className="footer-column">

          <h3>دسترسی سریع</h3>

          <ul>
            {quickLinks.map((item, index) => (
              <li key={index}>
                <a href="#">{item}</a>
              </li>
            ))}
          </ul>

        </div>

        {/* Categories */}
        <div className="footer-column">

          <h3>دسته‌بندی محصولات</h3>

          <ul>
            {categories.map((item, index) => (
              <li key={index}>
                <a href="#">{item}</a>
              </li>
            ))}
          </ul>

        </div>

        {/* Contact */}
        <div className="footer-column footer-contact">

          <h3>اطلاعات تماس</h3>

          <ul>
            <li>
              <FaPhone />
              <span>۰۲۱-۹۱۱-۷۳۷۳۵</span>
            </li>

            <li>
              <FaEnvelope />
              <span>info@cafemadan.ir</span>
            </li>

            <li>
              <FaMapMarkerAlt />
              <span>
                تهران، میدان ونک، خیابان ملاصدرا،
                پلاک ۴۸، واحد ۳
              </span>
            </li>
          </ul>

        </div>

        {/* Newsletter */}
        <div className="footer-newsletter">

          <h3>عضویت در خبرنامه</h3>

          <p>
            برای اطلاع از جدیدترین محصولات،
            تخفیف‌ها و مطالب مفید عضو خبرنامه شوید.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
            }}
          >
            <input
              type="email"
              placeholder="ایمیل خود را وارد کنید..."
              required
            />

            <button type="submit">
              عضویت
              <FaPaperPlane />
            </button>
          </form>

        </div>

      </div>

      {/* Bottom */}
      <div className="footer-bottom">

        <p>
          کلیه حقوق این وب‌سایت متعلق به کافه معدن است © ۱۴۰۳
        </p>

        <p>
          طراحی با <span>♡</span> برای علاقه‌مندان به سنگ و معدن
        </p>

      </div>

    </footer>
  );
};

export default Footer;
