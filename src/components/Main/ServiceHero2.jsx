import React from "react";

export default function ServiceHero2() {
  return (
    <>
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          font-family: "Inter", system-ui, -apple-system, BlinkMacSystemFont, sans-serif;
        }

        .service-hero2 {
          width: 100%;
          min-height: 100vh;
          background: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center; /* 👈 center fix */
          padding: 0 140px;
        }

        .service-hero2 p {
          max-width: 1000px;
          font-size: 36px;
          line-height: 1.5;
          color: #5f5f5f;
          font-style: italic;
          font-weight: 700;
          text-align: left;
        }

        /* 💻 LARGE DESKTOP */
        @media (max-width: 1400px) {
          .service-hero2 {
            padding: 0 100px;
          }

          .service-hero2 p {
            font-size: 32px;
          }
        }

        /* 💻 LAPTOP */
        @media (max-width: 1100px) {
          .service-hero2 {
            padding: 0 60px;
          }

          .service-hero2 p {
            font-size: 28px;
            line-height: 1.6;
          }
        }

        /* 📱 TABLET */
        @media (max-width: 768px) {
          .service-hero2 {
            padding: 0 30px;
            justify-content: center;
            text-align: center;
          }

          .service-hero2 p {
            font-size: 22px;
            line-height: 1.6;
            text-align: center;
          }
        }

        /* 📱 MOBILE */
        @media (max-width: 480px) {
          .service-hero2 {
            padding: 0 20px;
          }

          .service-hero2 p {
            font-size: 18px;
            line-height: 1.7;
          }
        }
      `}</style>

      <section className="service-hero2">
        <p>
          We’re a dedicated team of UI UX professionals, <br />
          committed to delivering research-driven, user-centered <br />
          solutions that transform businesses and inspire users. <br />
          Our tailored design process aligns with your goals and <br />
          industry needs, ensuring a perfect balance of aesthetics <br />
          and functionality. Let’s build something amazing <br />
          together!
        </p>
      </section>
    </>
  );
}