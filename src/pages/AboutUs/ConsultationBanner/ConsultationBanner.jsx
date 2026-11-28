
import { useId, useState } from "react";

import "@fontsource/vazirmatn/400.css";
import "@fontsource/vazirmatn/500.css";
import "@fontsource/vazirmatn/600.css";
import "@fontsource/vazirmatn/700.css";

import "./ConsultationBanner.css";

function PersonIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5 20c.5-3.7 3.1-5.7 7-5.7s6.5 2 7 5.7" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M7.2 3.5h2.4l1.3 4-1.8 1.7a15.3 15.3 0 0 0 5.7 5.7l1.7-1.8 4 1.3v2.4c0 1.1-.9 2-2 2C10.4 18.8 5.2 13.6 5.2 7.5c0-1.1.9-2 2-2Z" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M7 17 17 7M7 7h10v10" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="m5 12 4.5 4.5L19 7" />
    </svg>
  );
}

function toEnglishDigits(value) {
  return value
    .replace(/[۰-۹]/g, (digit) =>
      String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit))
    )
    .replace(/[٠-٩]/g, (digit) =>
      String("٠١٢٣٤٥٦٧٨٩".indexOf(digit))
    );
}

function normalizeMobile(value) {
  return toEnglishDigits(value)
    .replace(/\D/g, "")
    .slice(0, 11);
}

export default function ConsultationBanner({ onSubmit }) {
  const formId = useId();

  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [feedback, setFeedback] = useState("");

  const clearFeedback = () => {
    setStatus("idle");
    setFeedback("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (status === "loading") return;

    const cleanName = fullName.trim().replace(/\s+/g, " ");
    const nameParts = cleanName.split(" ");

    const cleanMobile = normalizeMobile(mobile);

    const errors = {};

    // Full name validation
    if (
      nameParts.length < 2 ||
      nameParts.some((part) => part.length < 2)
    ) {
      errors.fullName =
        "لطفاً نام و نام خانوادگی خود را کامل وارد کنید.";
    }

    // Iranian mobile validation
    if (!/^09\d{9}$/.test(cleanMobile)) {
      errors.mobile =
        "شماره موبایل باید با 09 شروع شود و دقیقاً ۱۱ رقم باشد.";
    }

    setFieldErrors(errors);

    if (Object.keys(errors).length > 0) {
      clearFeedback();
      return;
    }

    if (typeof onSubmit !== "function") {
      setStatus("error");
      setFeedback("امکان ثبت درخواست در حال حاضر وجود ندارد.");
      return;
    }

    try {
      setStatus("loading");
      setFeedback("");

      await onSubmit({
        fullName: cleanName,
        mobile: cleanMobile,
      });

      setStatus("success");
      setFeedback(
        "تأیید شد؛ کارشناسان کافه معدن با شما تماس می‌گیرند."
      );

      setFieldErrors({});
      setFullName("");
      setMobile("");
    } catch (error) {
      console.error("Consultation form error:", error);

      setStatus("error");
      setFeedback(
        "ثبت درخواست انجام نشد. لطفاً دوباره تلاش کنید."
      );
    }
  };

  return (
    <div className="cm-consultation" dir="rtl">
      <section
        className="cm-consultation__panel"
        aria-label="دریافت مشاوره رایگان کافه معدن"
      >
        <div
          className="cm-consultation__ornament"
          aria-hidden="true"
        />

        {/* Introduction */}
        <div className="cm-consultation__intro">
          <div className="cm-consultation__eyebrow">
            <span className="cm-consultation__eyebrow-dot" />
            همراه مطمئن مسیر معدن
          </div>

          <h2 className="cm-consultation__title">
            دریافت مشاوره
            <span> رایگان</span>
          </h2>

          <p className="cm-consultation__description">
            برای شروع یک تصمیم مطمئن، با ما در ارتباط باشید.
          </p>
        </div>

        {/* Form */}
        <form
          className="cm-consultation__form"
          onSubmit={handleSubmit}
          noValidate
        >
          <div className="cm-consultation__fields">

            {/* Full Name */}
            <div className="cm-consultation__field">
              <label
                htmlFor={`${formId}-name`}
                className="cm-consultation__label"
              >
                نام و نام خانوادگی
              </label>

              <div
                className={`cm-consultation__control ${
                  fieldErrors.fullName ? "has-error" : ""
                }`}
              >
                <span className="cm-consultation__field-icon">
                  <PersonIcon />
                </span>

                <input
                  id={`${formId}-name`}
                  type="text"
                  name="fullName"
                  placeholder="مثلاً علی رضایی"
                  autoComplete="name"
                  maxLength={70}
                  value={fullName}
                  onChange={(event) => {
                    setFullName(event.target.value);

                    setFieldErrors((prev) => ({
                      ...prev,
                      fullName: "",
                    }));

                    clearFeedback();
                  }}
                  aria-invalid={Boolean(fieldErrors.fullName)}
                  aria-describedby={
                    fieldErrors.fullName
                      ? `${formId}-name-error`
                      : undefined
                  }
                />
              </div>

              {fieldErrors.fullName && (
                <span
                  id={`${formId}-name-error`}
                  className="cm-consultation__error"
                >
                  {fieldErrors.fullName}
                </span>
              )}
            </div>

            {/* Mobile */}
            <div className="cm-consultation__field">
              <label
                htmlFor={`${formId}-mobile`}
                className="cm-consultation__label"
              >
                شماره موبایل
              </label>

              <div
                className={`cm-consultation__control ${
                  fieldErrors.mobile ? "has-error" : ""
                }`}
              >
                <span className="cm-consultation__field-icon">
                  <PhoneIcon />
                </span>

                <input
                  id={`${formId}-mobile`}
                  type="tel"
                  name="mobile"
                  placeholder="09123456789"
                  autoComplete="tel"
                  inputMode="numeric"
                  dir="ltr"
                  maxLength={11}
                  value={mobile}
                  onChange={(event) => {
                    setMobile(normalizeMobile(event.target.value));

                    setFieldErrors((prev) => ({
                      ...prev,
                      mobile: "",
                    }));

                    clearFeedback();
                  }}
                  aria-invalid={Boolean(fieldErrors.mobile)}
                  aria-describedby={
                    fieldErrors.mobile
                      ? `${formId}-mobile-error`
                      : undefined
                  }
                />
              </div>

              {fieldErrors.mobile && (
                <span
                  id={`${formId}-mobile-error`}
                  className="cm-consultation__error"
                >
                  {fieldErrors.mobile}
                </span>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="cm-consultation__submit"
              disabled={status === "loading"}
            >
              {status === "loading" ? (
                <>
                  <span className="cm-consultation__spinner" />
                  <span>در حال ثبت...</span>
                </>
              ) : (
                <>
                  <span>ثبت درخواست</span>

                  <span className="cm-consultation__submit-icon">
                    <ArrowIcon />
                  </span>
                </>
              )}
            </button>

          </div>

          {/* Feedback */}
          {feedback && (
            <div
              className={`cm-consultation__feedback is-${status}`}
              role={status === "error" ? "alert" : "status"}
              aria-live="polite"
            >
              {status === "success" && <CheckIcon />}
              <span>{feedback}</span>
            </div>
          )}
        </form>
      </section>
    </div>
  );
}
