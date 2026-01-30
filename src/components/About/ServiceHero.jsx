import React from "react";

export default function ServiceHero() {
  return (
    <>
      <style>{`
        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
          font-family: Arial, Helvetica, sans-serif;
        }

        .service-hero {
          min-height: 100vh;
          background: radial-gradient(circle at right, #141414, #000000);
          display: flex;
          align-items: center;
          padding: 80px 100px;
          color: #ffffff;
          position: relative;
          overflow: hidden;
        }

        .hero-left {
          width: 50%;
          z-index: 2;
        }

        .hero-title {
          font-size: 3.2rem;
          font-weight: 700;
          line-height: 1.2;
        }

        .hero-title span {
          color: #f5b301;
        }

        .hero-desc {
          margin-top: 24px;
          font-size: 1.05rem;
          color: #cfcfcf;
          max-width: 520px;
          line-height: 1.7;
        }

        .hero-btn {
          position: absolute;
          top: 60px;
          right: 100px;
          padding: 10px 24px;
          border-radius: 30px;
          background: transparent;
          color: #f5b301;
          border: 1px solid #f5b30160;
          cursor: pointer;
          font-size: 0.9rem;
          transition: 0.3s ease;
          box-shadow: 0 0 15px rgba(245,179,1,0.35);
        }

        .hero-btn:hover {
          background: #f5b301;
          color: #000;
        }

        .hero-right {
          width: 50%;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .dot-sphere {
          width: 420px;
          height: 420px;
          border-radius: 50%;
          background:
            radial-gradient(circle, rgba(245,179,1,0.15) 1px, transparent 1px);
          background-size: 14px 14px;
          box-shadow: 0 0 60px rgba(245,179,1,0.25);
        }

        @media (max-width: 900px) {
          .service-hero {
            flex-direction: column;
            padding: 60px 30px;
          }

          .hero-left,
          .hero-right {
            width: 100%;
            text-align: center;
          }

          .hero-btn {
            position: static;
            margin-bottom: 30px;
          }

          .hero-title {
            font-size: 2.4rem;
          }

          .dot-sphere {
            width: 300px;
            height: 300px;
            margin-top: 40px;
            box-shadow: 0 0 35px rgba(245,179,1,0.2);
          }
        }
      `}</style>

      <section className="service-hero">
        <button className="hero-btn">Let’s Connect</button>

        <div className="hero-left">
          <h1 className="hero-title">
            Crafting Experiences <br />
            <span>Not Just Designs</span>
          </h1>

          <p className="hero-desc">
            We bring ideas to life through engaging digital experiences.
            Collaborating closely with our clients, we create impactful
            designs that go beyond aesthetics, focusing on connections
            and real results.
          </p>
        </div>

        <div className="hero-right">
          <div className="dot-sphere"></div>
        </div>
      </section>
    </>
  );
}
