import React from "react";

export default function ServiceHero2() {
  return (
    <>
      <style>{`
        .service-hero2 {
          background: #fff;
          padding: 80px;
        }

        .tags {
          display: flex;
          gap: 12px;
          margin-bottom: 20px;
        }

        .tag {
          background: #f1f1f1;
          padding: 6px 14px;
          border-radius: 20px;
          font-size: 0.85rem;
          color: #333;
        }

        .project-title {
          font-size: 2.2rem;
          font-weight: 700;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .project-title span {
          color: #f5b301;
          font-size: 1.6rem;
        }

        .project-subtitle {
          margin-top: 8px;
          font-size: 1rem;
          color: #666;
        }

        .project-card {
          margin-top: 40px;
          background: #f3f3f3;
          border-radius: 18px;
          padding: 40px;
        }

        .mobile-mockups {
          display: flex;
          justify-content: center;
          align-items: flex-end;
          gap: 20px;
          flex-wrap: wrap;
        }

        .phone {
          width: 160px;
          height: 340px;
          background: linear-gradient(#ddd, #fff);
          border-radius: 26px;
          box-shadow: 0 20px 40px rgba(0,0,0,0.15);
        }
      `}</style>

      <section className="service-hero2">
        {/* TAGS */}
        <div className="tags">
          <div className="tag">UI/UX Design</div>
          <div className="tag">Website Development</div>
          <div className="tag">Mobile App</div>
        </div>

        {/* TITLE */}
        <div className="project-title">
          Mychoize <span>↗</span>
        </div>

        {/* SUBTITLE */}
        <div className="project-subtitle">
          India’s largest Car Rental Company Owned by ORIX
        </div>

        {/* MOCKUP CARD */}
        <div className="project-card">
          <div className="mobile-mockups">
            <img style={{width:"1040px",height:"450px", borderRadius:"40px",}}src="./case1.jpeg" alt="" />
          </div>
        </div>
      </section>
    </>
  );
}
