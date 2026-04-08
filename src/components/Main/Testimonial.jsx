import React, { useState } from "react";

export default function Testimonial() {
  const [index, setIndex] = useState(1);

  const testimonials = [
    {
      img: "https://i.pravatar.cc/150?img=32",
      title: "SPV Mortgages",
      text: "I’ve been working with Fifilo Design Studio for almost 5 years. They’ve delivered consistently on time and budget.",
      author: "Jonathan Veers",
    },
    {
      img: "Julien-chbib.jpg",
      title: "Saulino Group",
      text: "Fifilo Designs delivered the project against a tight schedule with great design and development.",
      author: "Marc Saulino",
    },
    {
      img: "bob_coper.png",
      title: "JW pepper&son .inc",
      text: "One of the best UI UX teams I have worked with. Strong problem solving and UX depth.",
      author: "Chief Innovation Officer",
    },
  ];

  const prev = () => {
    setIndex((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  const next = () => {
    setIndex((prev) =>
      prev === testimonials.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <>
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          font-family: "Inter", sans-serif;
        }

        .testimonial-section {
          width: 100%;
          background: #f7f7f7;
          padding: 120px 0;
          overflow: hidden;
        }

        .testimonial-head {
          text-align: center;
          margin-bottom: 80px;
        }

        .testimonial-head span {
          font-size: 16px;
          color: #8a8a8a;
        }

        .testimonial-head h2 {
          font-size: 42px;
          font-weight: 700;
        }

        .testimonial-head h2 b {
          color: #f5b301;
        }

        /* SLIDER */
        .testimonial-wrapper {
          width: 100%;
          overflow: hidden;
          position: relative;
        }

        .slider-track {
          display: flex;
          transition: transform 0.6s ease;
        }

        .testimonial-card {
          min-width: 720px;
          height:300px; 
          margin: 0 20px;
          background: #fff;
          border-radius: 16px;
          padding: 40px;
          box-shadow: 0 20px 60px rgba(0,0,0,0.08);
          border-bottom: 3px solid #f5b301;
          transition: all 0.4s ease;
          opacity: 0.4;
          transform: scale(0.9);
        }

        .testimonial-card.active {
          opacity: 1;
          transform: scale(1);
        }

        .testimonial-card.side {
          opacity: 0.6;
          transform: scale(0.93);
        }

        .testimonial-top {
          display: flex;
          gap: 20px;
          align-items: flex-start;
        }

        .testimonial-img {
          width: 80px;
          height: 80px;
          border-radius: 50%;
          overflow: hidden;
        }

        .testimonial-img img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .testimonial-content h4 {
          font-size: 18px;
          margin-bottom: 10px;
        }

        .testimonial-content p {
          font-size: 17px;
          color: #666;
          line-height: 1.6;
        }

        .testimonial-author {
          margin-top: 12px;
          font-size: 14px;
          color: #999;
        }

        /* NAV */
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
        }

        .nav-btn:hover {
          background: #f5b301;
          color: #000;
        }
      `}</style>

      <section className="testimonial-section">
        <div className="testimonial-head">
          <span>Testimonials</span>
          <h2>
            Reviews from our <br /> <b>Satisfied Customers</b>
          </h2>
        </div>

        {/* SLIDER */}
        <div className="testimonial-wrapper">
          <div
            className="slider-track"
            style={{
              transform: `translateX(calc(-${index} * 760px + 50% - 360px))`,
            }}
          >
            {testimonials.map((item, i) => {
              let cls = "testimonial-card";

              if (i === index) cls += " active";
              else if (
                i === (index - 1 + testimonials.length) % testimonials.length ||
                i === (index + 1) % testimonials.length
              ) cls += " side";

              return (
                <div key={i} className={cls}>
                  <div className="testimonial-top">
                    <div className="testimonial-img">
                      <img src={item.img} alt="user" />
                    </div>

                    <div className="testimonial-content">
                      <h4>{item.title}</h4>
                      <p>{item.text}</p>
                      <div className="testimonial-author">
                        {item.author}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* NAV */}
        <div className="testimonial-nav">
          <div className="nav-btn" onClick={prev}>‹</div>
          <div className="nav-btn" onClick={next}>›</div>
        </div>
      </section>
    </>
  );
}