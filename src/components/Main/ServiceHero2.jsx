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
          height: 100vh;
          background: #ffffff;
          display: flex;
          align-items: center;
          padding-left: 140px;
        }

        .service-hero2 p {
        //   max-width: 980px;
          font-size: 35px;
          margin-left: 200px;
          line-height: 1.55;
          color: #5f5f5f;
          font-style: italic;
          font-weight: 700;
        }
      `}</style>

      <section className="service-hero2">
        <p>
          We’re a dedicated team of UI UX professionals, <br />committed to delivering
          research-driven, user-centered <br />solutions that transform businesses and
          inspire users. <br />Our tailored design process, aligns with your goals and <br />
          industry needs, ensuring a perfect balance of aesthetics <br />and
          functionality. Let’s build something amazing <br /> together!
        </p>
      </section>
    </>
  );
}
