import React from "react";

export default function ServiceHero4() {
  return (
    <>
      <style>{`
        .service-hero4 {
          background: #ffffff;
          padding: 80px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 40px;
        }

        .hero4-card {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .hero4-tags {
          display: flex;
          gap: 10px;
        }

        .hero4-tag {
          background: #f2f2f2;
          padding: 6px 14px;
          font-size: 0.8rem;
          border-radius: 20px;
          color: #333;
        }

        .hero4-title {
          font-size: 1.6rem;
          font-weight: 700;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .hero4-title span {
          color: #f5b301;
          font-size: 1.2rem;
        }

        .hero4-desc {
          font-size: 0.95rem;
          color: #666;
          max-width: 420px;
        }

        .hero4-image {
          margin-top: 20px;
          border-radius: 18px;
          height: 300px;
          display: flex;
          justify-content: center;
          align-items: center;
          overflow: hidden;
        }

        /* LEFT IMAGE */
        .interact-bg {
          background: linear-gradient(to bottom, #7ec8ff, #ffffff);
        }

        /* RIGHT IMAGE */
        .festive-bg {
          background: #f5f2ee;
        }

        .laptop {
          width: 75%;
          height: 200px;
          background: linear-gradient(135deg, #ddd, #aaa);
          border-radius: 14px;
          transform: rotate(-8deg);
        }

        .laptop.right {
          transform: rotate(0deg);
        }
      `}</style>

      <section className="service-hero4">
        {/* LEFT CARD */}
        <div className="hero4-card">
          <div className="hero4-tags">
            <div className="hero4-tag">UI/UX Design</div>
          </div>

          <div className="hero4-title">
            Interact <span>↗</span>
          </div>

          <div className="hero4-desc">
            Turn all your Calls into AI-Powered conversation intelligence tools
          </div>

          <div className="hero4-image interact-bg">
            <img style={{width:"462.3px",height:"300px", borderRadius:"40px",}}src="./case4.jpeg" alt="" />
          </div>
        </div>

        {/* RIGHT CARD */}
        <div className="hero4-card">
          <div className="hero4-tags">
            <div className="hero4-tag">UI/UX Design</div>
            <div className="hero4-tag">Website Development</div>
          </div>

          <div className="hero4-title">
            Festive Folks <span>↗</span>
          </div>

          <div className="hero4-desc">
            Take your shopping Fashion needs to next level
          </div>

          <div className="hero4-image festive-bg">
            <img style={{width:"462.3px",height:"300px", borderRadius:"40px",}}src="./case5.jpeg" alt="" />
          </div>
        </div>
      </section>
    </>
  );
}
