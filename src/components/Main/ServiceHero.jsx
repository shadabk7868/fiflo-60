import React from "react";

export default function ServiceHero() {
  return (
    <>
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          font-family: "Inter", system-ui, -apple-system, BlinkMacSystemFont, sans-serif;
        }

        .service-hero {
          height: 100vh;
          width: 100%;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #0b0b0b;
          overflow: hidden;
          padding: 0 20px;
        }

        .hero-content {
          text-align: center;
          max-width: 980px;
          position: relative;
          z-index: 2;
        }

        .hero-title {
          font-size: 4.2rem;
          font-weight: 700;
          line-height: 1.15;
          color: #ffffff;
          letter-spacing: -1px;
          margin-bottom: 20px;
        }

        .hero-title span {
          color: #f5b400;
        }

        .hero-desc {
          font-size: 1.1rem;
          line-height: 1.6;
          color: #b8b8b8;
          margin-top: 20px;
        }

        /* Floating Pills */
        .pill {
          position: absolute;
          padding: 10px 24px;
          border-radius: 40px;
          font-size: 0.85rem;
          color: #f5b400;
          background: rgba(245, 180, 0, 0.12);
          border: 1px solid rgba(245, 180, 0, 0.4);
          backdrop-filter: blur(8px);
        }

        .pill.services {
          top: 60px;
          right: 40px;
        }

        .pill.case-studies {
          left: 30px;
          top: 50%;
        }

        .pill.lets-talk {
          right: 40px;
          bottom: 60px;
        }

        /* RESPONSIVE */
        @media (max-width: 900px) {
          .hero-title {
            font-size: 3rem;
          }

          .hero-desc {
            font-size: 1rem;
          }

          .pill {
            font-size: 0.75rem;
            padding: 8px 20px;
          }

          .pill.services {
            top: 40px;
            right: 20px;
          }

          .pill.case-studies {
            left: 20px;
            top: 45%;
          }

          .pill.lets-talk {
            right: 20px;
            bottom: 40px;
          }
        }

        @media (max-width: 480px) {
          .hero-title {
            font-size: 2.2rem;
          }

          .hero-desc {
            font-size: 0.95rem;
          }

          .pill {
            font-size: 0.7rem;
            padding: 6px 16px;
          }
        }
      `}</style>

      <section className="service-hero">
        <div className="pill services">Services</div>
        <div className="pill case-studies">Case Studies</div>
        <div className="pill lets-talk">Lets Talk</div>

        <div className="hero-content">
          <h1 className="hero-title">
            Designing Intuitive <br />
            <span>Digital Interfaces</span>
          </h1>

          <p className="hero-desc">
            Crafting immersive digital experiences that resonate with users, fueling engagement, and accelerating growth for your business.
          </p>
        </div>
      </section>
    </>
  );
}
