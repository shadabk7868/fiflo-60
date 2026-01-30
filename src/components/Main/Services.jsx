import React from "react";

export default function Services() {
  return (
    <>
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          font-family: "Inter", system-ui, sans-serif;
        }

        .services-section {
          width: 100%;
          background: #ffffff;
          padding: 120px 140px;
          position: relative;
        }

        /* faint grid like image */
        .services-section::before {
          content: "";
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(245,179,1,0.15) 1px, transparent 1px),
            linear-gradient(90deg, rgba(245,179,1,0.15) 1px, transparent 1px);
          background-size: 90px 90px;
          opacity: 0.25;
          pointer-events: none;
        }

        .services-inner {
          position: relative;
          max-width: 1100px;
          margin: auto;
        }

        .services-head {
          text-align: center;
          margin-bottom: 90px;
        }

        .services-head span {
          display: block;
          font-size: 14px;
          color: #8a8a8a;
          margin-bottom: 12px;
        }

        .services-head h2 {
          font-size: 44px;
          font-weight: 700;
          color: #000;
        }

        .services-head h2 b {
          color: #f5b301;
          font-weight: 700;
        }

        /* service rows */
        .service-item {
          padding: 40px 0;
          border-bottom: 1px solid #e5e5e5;
        }

        .service-item:last-child {
          border-bottom: none;
        }

        .service-title {
          font-size: 30px;
          font-weight: 700;
          color: #000;
          margin-bottom: 14px;
        }

        .service-title.highlight {
          color: #f5b301;
        }

        .service-desc {
          max-width: 720px;
          font-size: 16px;
          line-height: 1.7;
          color: #6f6f6f;
          margin-bottom: 22px;
        }

        .learn-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 10px 22px;
          border-radius: 50px;
          border: 1.5px solid #f5b301;
          color: #f5b301;
          font-size: 14px;
          background: transparent;
          cursor: pointer;
        }

        .learn-btn:hover {
          background: #f5b301;
          color: #000;
        }

        @media (max-width: 1000px) {
          .services-section {
            padding: 80px 24px;
          }

          .services-head h2 {
            font-size: 34px;
          }

          .service-title {
            font-size: 24px;
          }
        }
      `}</style>

      <section className="services-section">
        <div className="services-inner">

          {/* HEADER */}
          <div className="services-head">
            <span>Our Services</span>
            <h2>
              <b>Services</b> we’re Offering
            </h2>
          </div>

          {/* BRANDING */}
          <div className="service-item">
            <div className="service-title highlight">Branding</div>
            <p className="service-desc">
              Power up your business with our branding services that command
              attention. We design standout brand identities that capture the
              essence of who you are.
            </p>
            <button className="learn-btn">
              Learn more <span>↗</span>
            </button>
          </div>

          {/* UI UX */}
          <div className="service-item">
            <div className="service-title">UI UX Design</div>
          </div>

          {/* WEB DEV */}
          <div className="service-item">
            <div className="service-title">Web Development</div>
          </div>

          {/* DIGITAL MARKETING */}
          <div className="service-item">
            <div className="service-title">Digital Marketing</div>
          </div>

        </div>
      </section>
    </>
  );
}
