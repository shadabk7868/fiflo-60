import React from "react";

export default function ServiceHero() {
  return (
    <>
      <style>{`
        .service-hero {
          min-height: 100vh;
          background: radial-gradient(circle at right, #1a1a1a, #000);
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 80px;
          color: #fff;
          overflow: hidden;
        }

        .service-hero-content {
          max-width: 640px;
          margin-top: -330px;
          margin-left: 30px;
        }

        .service-hero-content h1 {
          font-size: 3.9rem;
          font-weight: 500;
          line-height: 1.2;
        }

        .service-hero-content h1 span {
          color: #f5b301;
        }

        .service-hero-content p {
          margin-top: 20px;
          font-size: 1rem;
          color: #ccc;
          line-height: 1.6;
        }

        .hero-btn {
        position: absolute;
  margin-top: -250px;
  margin-left: 1170px;
  padding: 17px 40px;
  border-radius: 16px;
  border: none;
  background: rgba(14, 14, 14, 0.08);
  color: #fbbf24;
  box-shadow: 0px 0px 9px 0px rgba(253, 185, 19, 0.3) inset;
  backdrop-filter: blur(10px);
  font-size: 16px;
  cursor: pointer;
        }

        .hero-btn:hover {
          background: #f5b301;
          color: #000;
          box-shadow: 0 0 20px rgba(245, 179, 1, 0.4);
        }

        .service-hero-visual {
          position: relative;
          width: 400px;
          height: 400px;
        }

        .sphere {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          background: repeating-radial-gradient(
            circle,
            rgba(255, 215, 0, 0.15) 0px,
            rgba(255, 215, 0, 0.15) 1px,
            transparent 6px,
            transparent 12px
          );
          box-shadow: inset 0 0 80px rgba(255, 215, 0, 0.2);
        }
      `}</style>

      <section className="service-hero">
        <div className="service-hero-content">
          <h1>
            Showcasing Our <br />
            <span>Finest Case Studies</span>
          </h1>

          <p>
            Take a look at some of our favorite projects, where creativity meets
            purpose. See how we've brought ideas to life with designs that make
            brands stand out and create lasting impressions online.
          </p>

          <button className="hero-btn">Lets Connect</button>
        </div>

        <div className="service-hero-visual">
          <div className="sphere"></div>
        </div>
      </section>
    </>
  );
}
