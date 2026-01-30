import React from "react";

export default function Testimonial() {
  return (
    <>
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          font-family: "Inter", system-ui, sans-serif;
        }

        .testimonial-section {
          width: 100%;
          background: #f7f7f7;
          padding: 120px 140px;
        }

        .testimonial-head {
          text-align: center;
          margin-bottom: 80px;
        }

        .testimonial-head span {
          display: block;
          font-size: 14px;
          color: #8a8a8a;
          margin-bottom: 10px;
        }

        .testimonial-head h2 {
          font-size: 42px;
          font-weight: 700;
          color: #000;
        }

        .testimonial-head h2 b {
          color: #f5b301;
        }

        /* CARD */
        .testimonial-card {
          max-width: 1100px;
          margin: auto;
          background: #ffffff;
          border-radius: 16px;
          padding: 48px 56px;
          box-shadow: 0 20px 60px rgba(0,0,0,0.08);
          border-bottom: 3px solid #f5b301;
          position: relative;
        }

        .testimonial-top {
          display: flex;
          gap: 28px;
          align-items: flex-start;
        }

        .testimonial-img {
          width: 80px;
          height: 80px;
          border-radius: 50%;
          overflow: hidden;
          flex-shrink: 0;
        }

        .testimonial-img img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          filter: grayscale(100%);
        }

        .testimonial-content h4 {
          font-size: 18px;
          font-weight: 700;
          color: #000;
          margin-bottom: 14px;
        }

        .testimonial-content p {
          font-size: 16px;
          line-height: 1.8;
          color: #6f6f6f;
          max-width: 850px;
        }

        .testimonial-author {
          margin-top: 24px;
          font-size: 14px;
          color: #9a9a9a;
        }

        /* NAV BUTTONS */
        .testimonial-nav {
          margin-top: 50px;
          display: flex;
          justify-content: center;
          gap: 16px;
        }

        .nav-btn {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          background: #111;
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          font-size: 20px;
          transition: 0.3s;
        }

        .nav-btn:hover {
          background: #f5b301;
          color: #000;
        }

        @media (max-width: 900px) {
          .testimonial-section {
            padding: 80px 24px;
          }

          .testimonial-card {
            padding: 32px;
          }

          .testimonial-head h2 {
            font-size: 32px;
          }

          .testimonial-top {
            flex-direction: column;
          }
        }
      `}</style>

      <section className="testimonial-section">
        {/* HEADER */}
        <div className="testimonial-head">
          <span>Testimonials</span>
          <h2>
            Reviews from our <b>Satisfied Customers</b>
          </h2>
        </div>

        {/* CARD */}
        <div className="testimonial-card">
          <div className="testimonial-top">
            <div className="testimonial-img">
              <img
                src="https://i.pravatar.cc/150?img=32"
                alt="Jonathan Veers"
              />
            </div>

            <div className="testimonial-content">
              <h4>SPV Mortgages</h4>
              <p>
                I’ve been working with Fifilo Design Studio for almost 5 years.
                During that time I’ve provided many complex projects for the
                team to work on, which they’ve executed with the utmost
                professionalism, and have delivered consistently on time and
                budget. I would not hesitate to recommend their services to
                others.
              </p>

              <div className="testimonial-author">
                Jonathan Veers Principle
              </div>
            </div>
          </div>
        </div>

        {/* NAVIGATION */}
        <div className="testimonial-nav">
          <div className="nav-btn">‹</div>
          <div className="nav-btn">›</div>
        </div>
      </section>
    </>
  );
}
