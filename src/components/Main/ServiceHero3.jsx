import React from "react";

export default function ServiceHero3() {
  return (
    <>
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          font-family: "Inter", system-ui, sans-serif;
        }

        .service-hero3 {
          width: 100%;
          background: #0b0b0b;
          background-size: 80px 80px;
          padding: 120px 140px;
          color: #fff;
        }

        .section-head {
          text-align: center;
          margin-bottom: 80px;
        }

        .section-head span {
          font-size: 14px;
          color: #9a9a9a;
          display: block;
          margin-bottom: 10px;
        }

        .section-head h2 {
          font-size: 44px;
          font-weight: 700;
        }

        .section-head h2 b {
          color: #f5b301;
          font-weight: 700;
        }

        .case-block {
          margin-bottom: 120px;
        }

        .tags {
          display: flex;
          gap: 12px;
          margin-bottom: 14px;
        }

        .tag {
          background: #1a1a1a;
          color: #cfcfcf;
          font-size: 12px;
          padding: 6px 14px;
          border-radius: 6px;
        }

        .case-title {
          font-size: 26px;
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .case-title span {
          color: #f5b301;
          font-size: 22px;
        }

        .case-desc {
          font-size: 15px;
          color: #9d9d9d;
          margin-top: 8px;
          max-width: 520px;
        }

        .case-image {
          margin-top: 40px;
          background: linear-gradient(135deg, #121212, #1a1a1a);
          border-radius: 22px;
          padding: 60px;
          display: flex;
          justify-content: center;
        }

        .case-image img {
          max-width: 90%;
          border-radius: 16px;
        }

        .view-all {
          margin-top: 120px;
          display: flex;
          justify-content: center;
        }

        .view-all button {
          background: transparent;
          border: 1.5px solid #f5b301;
          color: #f5b301;
          padding: 14px 38px;
          border-radius: 50px;
          font-size: 14px;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .view-all button:hover {
          background: #f5b301;
          color: #000;
        }

        @media (max-width: 1100px) {
          .service-hero3 {
            padding: 80px 30px;
          }
        }
      `}</style>

      <section className="service-hero3">

        {/* HEADER */}
        <div className="section-head">
          <span>Our work</span>
          <h2>
            Featured <b>Case Studies</b>
          </h2>
        </div>

        {/* CASE 1 */}
        <div className="case-block">
          <div className="tags">
            <div className="tag">Development</div>
            <div className="tag">UI/UX Design</div>
          </div>

          <div className="case-title">
            TribeStays <span>↗</span>
          </div>

          <p className="case-desc">
            Creating a new hub for vital research & resources
          </p>

          <div className="case-image">
            <img src="/1.jpeg" alt="TribeStays" />
          </div>
        </div>

        {/* CASE 2 */}
        <div className="case-block">
          <div className="tags">
            <div className="tag">Branding</div>
            <div className="tag">UI/UX Design</div>
          </div>

          <div className="case-title">
            Cure Hub <span>↗</span>
          </div>

          <p className="case-desc">
            Make hitting the GYM a habit you will love the App.
          </p>

          <div className="case-image">
            <img src="/2.jpeg" alt="Cure Hub" />
          </div>
        </div>

        {/* CASE 3 */}
        <div className="case-block">
          <div className="tags">
            <div className="tag">UI/UX Design</div>
            <div className="tag">Website Development</div>
          </div>

          <div className="case-title">
            SPV Mortgages <span>↗</span>
          </div>

          <p className="case-desc">
            Maximizing Tax Efficiency with SPV Limited Company Mortgages
          </p>

          <div className="case-image">
            <img src="/3.jpeg" alt="SPV Mortgages" />
          </div>
        </div>

        {/* VIEW ALL */}
        <div className="view-all">
          <button>
            VIEW ALL <span>↗</span>
          </button>
        </div>

      </section>
    </>
  );
}
