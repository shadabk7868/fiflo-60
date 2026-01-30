import React from "react";

const ServiceHero2 = () => {
  return (
    <>
      <style>{`
        .blogs-wrapper {
          background: #f7f7f7;
          padding: 60px 80px 0;
        }

        .blogs-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 30px;
          align-items: stretch;
        }

        .blog-card {
          background: #fff;
          border-radius: 10px;
          overflow: hidden;
          box-shadow: 0 6px 20px rgba(0,0,0,0.08);
          display: flex;
          flex-direction: column;
        }

        .blog-image {
          height: 220px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .pink { background: linear-gradient(135deg,#ff0080,#ff4da6); }
        .purple { background: linear-gradient(135deg,#8f6bff,#b388ff); }
        .yellow { background: #ffb703; }

        .blog-image img {
          width: 450px;
        }

        .blog-content {
          padding: 22px;
        }

        .tag {
          display: inline-block;
          background: #fbbf24;
          color: #fff;
          font-size: 12px;
          padding: 4px 10px;
          border-radius: 4px;
          margin-bottom: 12px;
        }

        .blog-title {
          font-size: 18px;
          font-weight: 700;
          color: #111;
          line-height: 1.4;
          margin-bottom: 10px;
        }

        .blog-desc {
          font-size: 14px;
          color: #666;
          line-height: 1.6;
          margin-bottom: 18px;
        }

        .blog-footer {
          font-size: 12px;
          color: #999;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .quote-card {
          background: #ffb703;
          border-radius: 10px;
          padding: 30px;
          color: #fff;
          font-size: 22px;
          font-weight: 700;
          line-height: 1.4;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .quote-card span {
          font-size: 14px;
          font-weight: 400;
          margin-top: 16px;
          opacity: 0.9;
        }

        .load-more {
          margin: 50px auto 0;
          display: block;
          background: #fbbf24;
          color: #fff;
          border: none;
          padding: 12px 30px;
          border-radius: 6px;
          font-size: 14px;
          cursor: pointer;
        }

        .footer {
          margin-top: 60px;
          background: #5a6772;
          color: #fff;
          padding: 20px 80px;
          font-size: 14px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
      `}</style>

      <div className="blogs-wrapper">
        <div className="blogs-grid">

          {/* Card 1 */}
          <div className="blog-card">
            <div className="blog-image pink">
              <img src="BL3.jpg" alt="" />
            </div>
            <div className="blog-content">
              <div className="tag">DESIGN</div>
              <div className="blog-title">
                The Future of UI Design: How AI in ui/ux is Revolutionizing the Industry
              </div>
              <div className="blog-desc">
                The field of User Interface (UI) design has come a long way in the past...
              </div>
              <div className="blog-footer">
                BY FIFILO DESIGNS / ON MARCH 16, 2023
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="blog-card">
            <div className="blog-image purple">
              <img src="BL4.jpg" alt="" />
            </div>
            <div className="blog-content">
              <div className="tag">DESIGN</div>
              <div className="blog-title">
                Building Brand Guidelines: A Comprehensive Guide
              </div>
              <div className="blog-desc">
                Introduction: Building a strong brand identity is critical for any business...
              </div>
              <div className="blog-footer">
                BY FIFILO DESIGNS / ON FEBRUARY 22, 2023
              </div>
            </div>
          </div>

          {/* Quote Card */}
          <div className="quote-card">
            The next big thing is the one that makes the last big thing usable.
            <span>Blake Ross, Co-creator of Mozilla Firefox</span>
          </div>

        </div>

        <button className="load-more">Load More</button>
      </div>

      <div className="footer">
        <div>Copyright © 2026 - powered by fifilo.com</div>
        <div>🌐 📘 📸 🐦</div>
      </div>
    </>
  );
};

export default ServiceHero2;
