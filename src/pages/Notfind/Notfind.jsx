import React from "react";
import { Link } from "react-router-dom";
import "./Notfind.css";

const NotFound = () => {
  return (
    <div className="not-found-page">
      <div className="not-found-content">
        <span className="not-found-code">404</span>

        <h1>This Page Not Found!</h1>

        <p>
          صفحه‌ای که دنبالش هستید وجود ندارد یا آدرس آن تغییر کرده است.
        </p>

        <Link to="/" className="not-found-btn">
          بازگشت به صفحه اصلی
        </Link>
      </div>
    </div>
  );
};

export default NotFound;