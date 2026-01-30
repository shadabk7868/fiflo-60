import React from "react";

export default function ServiceHero5() {
  return (
    <>
      <style>{`
        .service-hero5 {
          background: #ffffff;
          padding: 80px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 40px;
        }

        .hero5-card {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .hero5-tags {
          display: flex;
          gap: 10px;
        }

        .hero5-tag {
          background: #f2f2f2;
          padding: 6px 14px;
          font-size: 0.8rem;
          border-radius: 20px;
          color: #333;
        }

        .hero5-title {
          font-size: 1.6rem;
          font-weight: 700;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .hero5-title span {
          color: #f5b301;
          font-size: 1.2rem;
        }

        .hero5-desc {
          font-size: 0.95rem;
          color: #666;
          max-width: 420px;
        }

        .hero5-image {
          margin-top: 20px;
          border-radius: 18px;
          height: 320px;
          display: flex;
          justify-content: center;
          align-items: center;
          overflow: hidden;
        }

        /* LEFT IMAGE */
        .twchallenge-bg {
          background: linear-gradient(135deg, #e0e0e0, #bdbdbd);
        }

        /* RIGHT IMAGE */
        .flipfolder-bg {
          background: linear-gradient(135deg, #ff8a80, #ffb199);
        }

        .laptop {
          width: 75%;
          height: 200px;
          background: linear-gradient(135deg, #111, #333);
          border-radius: 14px;
          transform: rotate(-10deg);
        }

        .mobiles {
          display: flex;
          gap: 12px;
        }

        .mobile {
          width: 70px;
          height: 160px;
          background: #ffffff;
          border-radius: 12px;
          box-shadow: 0 10px 25px rgba(0,0,0,0.2);
        }
      `}</style>

      <section className="service-hero5">
        {/* LEFT CARD */}
        <div className="hero5-card">
          <div className="hero5-tags">
            <div className="hero5-tag">Website Development</div>
            <div className="hero5-tag">UI/UX Design</div>
          </div>

          <div className="hero5-title">
            TWChallenge <span>↗</span>
          </div>

          <div className="hero5-desc">
            Cultivating culture of engagement
          </div>

          <div className="hero5-image twchallenge-bg">
            <img style={{width:"662.3px",height:"300px", borderRadius:"40px",}}src="./case6.jpeg" alt="" />
          </div>
        </div>

        {/* RIGHT CARD */}
        <div className="hero5-card">
          <div className="hero5-tags">
            <div className="hero5-tag">Branding</div>
            <div className="hero5-tag">UI/UX Design</div>
          </div>

          <div className="hero5-title">
            Flip Folder <span>↗</span>
          </div>

          <div className="hero5-desc">
            Dive into the hassle free world of sheet music
          </div>

          <div className="hero5-image flipfolder-bg">
            <img style={{width:"632.3px",height:"300px", borderRadius:"40px",}}src="./case7.jpeg" alt="" />
            </div>
          </div>
       
      </section>
    </>
  );
}
