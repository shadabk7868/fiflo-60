import React from "react";

export default function ServiceHero6() {
  return (
    <>
      <style>{`
        .service-hero6 {
          background: #ffffff;
          padding: 80px;
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        /* TAGS */
        .hero6-tags {
          display: flex;
          gap: 10px;
        }

        .hero6-tag {
          background: #f2f2f2;
          padding: 6px 14px;
          font-size: 0.8rem;
          border-radius: 20px;
          color: #333;
        }

        /* TITLE */
        .hero6-title {
          font-size: 2rem;
          font-weight: 700;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .hero6-title span {
          color: #f5b301;
          font-size: 1.4rem;
        }

        /* SUBTITLE */
        .hero6-desc {
          font-size: 1rem;
          color: #666;
          max-width: 700px;
        }

        /* IMAGE CONTAINER */
        .hero6-image {
          margin-top: 20px;
          background: linear-gradient(135deg, #0f0f10, #1c1c1e);
          border-radius: 20px;
          height: 380px;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          overflow: hidden;
        }

        /* LAPTOP */
        .hero6-laptop {
          width: 65%;
          height: 240px;
          background: linear-gradient(135deg, #ffffff, #e6e6e6);
          border-radius: 16px;
          transform: rotate(-6deg);
          box-shadow: 0 30px 60px rgba(0,0,0,0.35);
        }

        /* MOBILE */
        .hero6-mobile {
          position: absolute;
          right: 22%;
          top: 22%;
          width: 90px;
          height: 180px;
          background: #ffffff;
          border-radius: 14px;
          box-shadow: 0 20px 40px rgba(0,0,0,0.35);
        }
      `}</style>

      <section className="service-hero6">
        {/* TAGS */}
        <div className="hero6-tags">
          <div className="hero6-tag">UI/UX Design</div>
          <div className="hero6-tag">Website Development</div>
        </div>

        {/* TITLE */}
        <div className="hero6-title">
          SPV Mortgages <span>↗</span>
        </div>

        {/* DESCRIPTION */}
        <div className="hero6-desc">
          Maximizing Tax Efficiency with SPV Limited Company Mortgages
        </div>

        {/* IMAGE */}
        <div className="hero6-image">
          <img style={{width:"842.3px",height:"300px", borderRadius:"40px",}}src="./case8.jpeg" alt="" />
        </div>
      </section>
    </>
  );
}
