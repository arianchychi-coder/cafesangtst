
import { motion } from "framer-motion";
import "./AboutusdescBanner.css";

function AboutusdescBanner() {
  return (
    <section className="aboutusdessc_page">
      <div className="aboutusdesc-container">
        <main className="aboutusdesc_main">

          <section className="aboutusdesc_hero" dir="rtl">
            <div className="aboutusdesc_baner">

              {/* بخش اطلاعات سمت راست */}
              <motion.div
                className="aboutusdesc-rigth-baner"
                initial={{ opacity: 0, x: 80 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.9,
                  ease: "easeOut"
                }}
              >

                <h2>بنیان‌گذار کافه معدن</h2>

                <motion.span
                  className="aboutusdesc-name"
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.7,
                    delay: 0.2
                  }}
                >
                  مهندس حسن کلانکی
                </motion.span>

                <div className="aboutusdesc-rigth-info">

                  <div className="aboutusdesc-line"></div>

                  <div className="aboutusdesc-details">

                    {[
                      "فارغ‌التحصیل سال ۱۳۶۷ مهندسی معدن، دانشکده فنی دانشگاه تهران",
                      "۳۰ سال سابقه در اکتشاف، استخراج و فرآوری معادن سنگ تزئینی، گوهرسنگ‌ها و معادن فلزی",
                      "مشاور تخصصی راه‌اندازی معدن و بازرگانی داخلی و خارجی مواد معدنی",
                      "مدرک تخصصی گوهرشناسی الماس و رنگی"
                    ].map((item, index) => (
                      <motion.p
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 0.6,
                          delay: 0.3 + index * 0.15
                        }}
                      >
                        {item}
                      </motion.p>
                    ))}

                  </div>
                </div>
              </motion.div>

              {/* تصویر سمت چپ */}
              <motion.div
                className="aboutusdesc-left-baner"
                initial={{ opacity: 0, x: -80 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 1,
                  ease: "easeOut"
                }}
              >
                <img
                  src="/images/hasan.png"
                  alt="مهندس حسن کلانکی"
                />
              </motion.div>

            </div>
          </section>

        </main>
      </div>
    </section>
  );
}

export default AboutusdescBanner;
