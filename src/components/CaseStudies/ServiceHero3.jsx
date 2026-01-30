import React from "react";

export default function ServiceHero3() {
  return (
    <>
      <style>{`
        .case-wrapper {
          background: #ffffff;
          padding: 80px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 40px;
        }

        .case-card {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .case-tags {
          display: flex;
          gap: 10px;
        }

        .case-tag {
          background: #f2f2f2;
          padding: 6px 14px;
          font-size: 0.8rem;
          border-radius: 20px;
          color: #333;
        }

        .case-title {
          font-size: 1.6rem;
          font-weight: 700;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .case-title span {
          color: #f5b301;
          font-size: 1.2rem;
        }

        .case-desc {
          font-size: 0.95rem;
          color: #666;
          max-width: 420px;
        }

        .case-image {
          margin-top: 20px;
          background: #2a2a2a;
          border-radius: 18px;
          height: 300px;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .laptop {
          width: 70%;
          height: 180px;
          background: linear-gradient(135deg, #111, #444);
          border-radius: 12px;
        }

        .branding {
          background: #8c8c8c;
        }

        .cards {
          display: flex;
          gap: 16px;
        }

        .card {
          width: 140px;
          height: 90px;
          background: #111;
          border-radius: 10px;
        }
      `}</style>

      <section className="case-wrapper">
        {/* LEFT CARD */}
        <div className="case-card">
          <div className="case-tags">
            <div className="case-tag">Development</div>
            <div className="case-tag">UI/UX Design</div>
          </div>

          <div className="case-title">
            TribeStays <span>↗</span>
          </div>

          <div className="case-desc">
            Creating a new hub for vital research & resources
          </div>

          <div className="case-image">
            <img style={{width:"462.3px",height:"300px", borderRadius:"40px",}}src="./cas2.jpeg" alt="" />
          </div>
        </div>

        {/* RIGHT CARD */}
        <div className="case-card">
          <div className="case-tags">
            <div className="case-tag">Branding</div>
            <div className="case-tag">UI/UX Design</div>
          </div>

          <div className="case-title">
            Cure Hub <span>↗</span>
          </div>

          <div className="case-desc">
            Make hitting the GYM a habit you will love the App.
          </div>

          <div className="case-image branding">
            <img style={{width:"462.3px",height:"300px", borderRadius:"40px",}}src="./case3.jpeg" alt="" />
            </div>
          </div>
       
      </section>
    </>
  );
}
