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

        /* grid */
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
          font-size: 14px;
          color: #8a8a8a;
          margin-bottom: 12px;
          display: block;
        }

        .services-head h2 {
          font-size: 44px;
          font-weight: 700;
        }

        .services-head h2 b {
          color: #f5b301;
        }

        /* ITEM */
        .service-item {
          padding: 40px 0;
          border-bottom: 1px solid #e5e5e5;
          transition: 0.3s;
        }

        .service-item:last-child {
          border-bottom: none;
        }

        .service-title {
          font-size: 30px;
          font-weight: 700;
          color: #000;
          margin-bottom: 14px;
          transition: 0.3s;
        }

        /* DESC hidden by default */
        .service-desc {
          max-height: 0;
          overflow: hidden;
          opacity: 0;
          transform: translateY(-10px);
          transition: all 0.4s ease;
          font-size: 16px;
          line-height: 1.7;
          color: #6f6f6f;
          max-width: 720px;
        }

        /* HOVER EFFECT */
        .service-item:hover .service-desc {
          max-height: 200px;
          opacity: 1;
          transform: translateY(0);
          margin-bottom: 22px;
        }

        .service-item:hover .service-title {
          color: #f5b301;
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
          transition: 0.3s;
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

          {/* ITEMS */}
          <div className="service-item">
            <div className="service-title">Branding</div>
            <p className="service-desc">
              Power up your business with our branding services that command
              attention. We design standout brand identities that capture the
              essence of who you are.
            </p>
            <button className="learn-btn">Learn more ↗</button>
          </div>

          <div className="service-item">
            <div className="service-title">UI UX Design</div>
            <p className="service-desc">
              Ignite your digital experience with our UI/UX design services that grab attention and drive engagement. 
              We create user-centric designs that not only look impressive but also deliver smooth, intuitive interactions.
            </p>
            <button className="learn-btn">Learn more ↗</button>
          </div>

          <div className="service-item">
            <div className="service-title">Web Development</div>
            <p className="service-desc">
              Turn your vision into reality with our web development services that excels in both form and function. 
              We blend creativity with cutting-edge technology to build websites and apps that are visually stunning and functional.
            </p>
            <button className="learn-btn">Learn more ↗</button>
          </div>

          <div className="service-item">
            <div className="service-title">Digital Marketing</div>
            <p className="service-desc">
              Supercharge your brand with our digital marketing services that drive real results. 
              We enhance your visibility and turn clicks into customers.
            </p>
            <button className="learn-btn">Learn more ↗</button>
          </div>

        </div>
      </section>
    </>
  );
}