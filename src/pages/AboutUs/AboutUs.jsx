
import { FaCalendar, FaDatabase, FaMedal, FaTree } from "react-icons/fa"
import Footer from "../../componnets/Footer/Footer"
import Navbar from "../../componnets/Navbar/Navbar"
import "./AboutUs.css"
import ConsultationBanner from "./ConsultationBanner/ConsultationBanner"
import MiningPlatforms from "./MiningPlatforms/MiningPlatforms"

import React, { useEffect, useRef } from "react";
import MiningHoldingBanner from "./MiningHoldingBanner/MiningHoldingBanner"
import AboutusdescBanner from "./AbouyusdescBanner/AboutusdescBanner"
import CeoProfileSection from "./AboutusdescDaugterBanner/CeoProfileSection"

function AboutUs() {

    const sectionRef = useRef(null);

useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const observer = new IntersectionObserver(
        ([entry]) => {
            if (entry.isIntersecting) {
                section.classList.add("is-visible");
            } else {
                section.classList.remove("is-visible");
            }
        },
        {
            threshold: 0.2
        }
    );

    observer.observe(section);

    return () => {
        observer.disconnect();
    };
}, []);

  return (
    
    <section className="aboutus_page">
        <div className="aboutus_container">
            <main className="aboutus_main">


                <Navbar/>


                <section className="aboutus-hero" dir="rtl"  ref={sectionRef}>
    <div className="aboutus-info">

        {/* بخش متن */}
        <div className="aboutus-right-info">

            <div className="aboutus-heading">
                <span className="aboutus-small-title">
                    درباره ما
                </span>

                <h2>درباره کافه معدن</h2>
            </div>

            <div className="aboutus-description">
                <div className="aboutus-blue-line"></div>

                <p>
                    کافه‌معدن به صورت رسمی فعالیت خود را از سال ۱۳۹۸
                    با حضور در نمایشگاه بین‌المللی ایران کانمین شروع کرد.
                    اما تفکر پشت این مجموعه از حدود سال ۱۳۹۷، همزمان با
                    آغاز تحصیل مهندس حسن کلانتر در رشته مهندسی معدن
                    در دانشکده فنی دانشگاه تهران شکل گرفت و طی سال‌ها
                    فعالیت در فضای معدنی و ارتباط با معادن و کسب‌وکارهای
                    مختلف، پویش یافت و در نهایت در قالب مجموعه‌ای متفاوت
                    از خدمات معدنی معرفی شد.
                </p>
            </div>

            {/* آمار و اطلاعات */}
            <div className="aboutus-stats">

                <div className="aboutus-stat-card">
                    <div className="stat-icon"><FaMedal/></div>
                    <div>
                        <strong>+۳۵ سال</strong>
                        <span>تجربه بنیان‌گذار</span>
                    </div>
                </div>

                <div className="aboutus-stat-card">
                    <div className="stat-icon"><FaDatabase/></div>
                    <div>
                        <strong>۴ پلتفرم</strong>
                        <span>تخصصی</span>
                    </div>
                </div>

                <div className="aboutus-stat-card">
                    <div className="stat-icon"><FaTree/></div>
                    <div>
                        <strong>۱۳۷۷</strong>
                        <span>آغاز ایده</span>
                    </div>
                </div>

                <div className="aboutus-stat-card">
                    <div className="stat-icon"><FaCalendar/></div>
                    <div>
                        <strong>۱۳۹۸</strong>
                        <span>شروع رسمی</span>
                    </div>
                </div>

            </div>

        </div>

        {/* بخش تصویر */}
        <div className="aboutus-left-info">
            <img
                src="/images/mining-consultant.jpg"
                alt="معدن و فعالیت‌های معدنی کافه معدن"
            />
        </div>

    </div>
</section>

<MiningPlatforms/>


<MiningHoldingBanner/>

<AboutusdescBanner/>

<CeoProfileSection/>

<ConsultationBanner/>

<Footer/>

            </main>
        </div>
    </section>
  )
}

export default AboutUs