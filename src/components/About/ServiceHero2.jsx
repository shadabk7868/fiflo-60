import React from "react";

export default function ServiceHero1() {
  return (
    <>
      <style>{`
        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
          font-family: Arial, Helvetica, sans-serif;
        }

        html, body {
          width: 100%;
          overflow-x: hidden;
        }

        .servicehero1 {
          width: 100%;
          min-height: 100vh;
          background: #ffffff;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 100px 20px;
        }

        .servicehero1-content {
          max-width: 900px;
          text-align: center;
        }

        .servicehero1-subtitle {
          font-size: 0.95rem;
          color: #777777;
          margin-bottom: 12px;
          font-weight: 400;
        }

        .servicehero1-title {
          font-size: 2.6rem;
          font-weight: 700;
          margin-bottom: 28px;
          color: #000000;
        }

        .servicehero1-title span {
          color: #f5b301;
        }

        .servicehero1-text {
          font-size: 1.05rem;
          color: #555555;
          line-height: 1.9;
        }

        /* LAPTOP */
        @media (max-width: 1200px) {
          .servicehero1 {
            padding: 90px 40px;
          }
        }

        /* TABLET */
        @media (max-width: 992px) {
          .servicehero1-title {
            font-size: 2.2rem;
          }

          .servicehero1-text {
            font-size: 1rem;
          }
        }

        /* MOBILE */
        @media (max-width: 600px) {
          .servicehero1 {
            padding: 70px 20px;
          }

          .servicehero1-title {
            font-size: 1.8rem;
          }

          .servicehero1-text {
            font-size: 0.95rem;
            line-height: 1.7;
          }
        }
      `}</style>

      <section className="servicehero1">
        <div className="servicehero1-content">
          <div className="servicehero1-subtitle">Who we are</div>

          <h2 className="servicehero1-title">
            <span>About</span> FIFILO Designs
          </h2>

          <p className="servicehero1-text">
            Founded by the visionary duo Mohsin Khan and Abhishek Joshi,
            FIFILO Designs is where creativity meets technology. Inspired
            by our roots in design innovation, we infuse every project
            with a unique blend of artistic flair and strategic insight.
            Whether you're launching a startup or enhancing an established
            brand, we transform your vision into memorable digital
            experiences. From pixel-perfect UI/UX design to advanced web
            development and impactful digital marketing, we create
            solutions that not only work but truly shine.
          </p>
        </div>
      </section>
    </>
  );
}
