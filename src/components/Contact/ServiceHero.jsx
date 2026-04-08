import React from "react";

export default function ServiceHero() {
  return (
    <>
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          font-family: "Segoe UI", sans-serif;
        }

        .service-hero {
          min-height: 100vh;
          background: #0b0b0b;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #fff;
          padding: 60px 20px;
        }

        .hero-wrapper {
          width: 90%;
          max-width: 1100px;
          display: flex;
          gap: 20px;
          align-items: flex-start;
          justify-content: space-between;
          flex-wrap: wrap;
        }

        .left {
          flex: 1 1 400px;
        }

        .left h1 {
          font-size: 2.5rem;
          font-weight: 700;
          margin-bottom: 10px;
        }

        .left p {
          font-size: 1rem;
          color: #cfcfcf;
          line-height: 1.5;
          margin-bottom: 30px;
        }

        .info-card {
          background: #141414;
          border-radius: 18px;
          padding: 25px;
          position: relative;
          box-shadow: 0 10px 30px rgba(0,0,0,0.6);
        }

        .info-card h3 {
          font-size: 1.2rem;
          margin-bottom: 15px;
          font-weight: 600;
          color: rgba(255,255,255,0.7);
        }

        .info {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 10px;
          font-size: 1rem;
          color: #e6e6e6;
        }

        .info span {
          color: #f5b942;
          font-size: 1.2rem;
        }

        .question img {
          width: 170px;
          height: 200px;
          opacity: 0.85;
          position: absolute;
          right: 55px;
          bottom: 5px;
        }

        .form-card {
          flex: 1 1 400px;
          background: #141414;
          border-radius: 18px;
          padding: 30px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.6);
        }

        .field {
          display: flex;
          align-items: center;
          border-bottom: 1px solid #b2afafff;
          padding: 12px 0;
          margin-bottom: 15px;
        }

        .field span {
          font-size: 18px;
        }

        .field input,
        .field textarea {
          width: 100%;
          background: transparent;
          border: none;
          outline: none;
          color: #fff;
          font-size: 1rem;
        }

        .field textarea {
          resize: none;
          height: 80px;
        }

        .submit-btn {
          margin-top: 20px;
          padding: 10px 28px;
          background: transparent;
          border: 1px solid #f5b942;
          color: #f5b942;
          border-radius: 30px;
          cursor: pointer;
          font-size: 1rem;
          transition: 0.3s;
        }

        .submit-btn:hover {
          background: #f5b942;
          color: #000;
        }

        @media (max-width: 900px) {
          .hero-wrapper {
            flex-direction: column;
            gap: 40px;
          }

          .left,
          .form-card {
            width: 100%;
          }

          .left h1 {
            font-size: 2rem;
          }

          .left p {
            font-size: 0.95rem;
          }

          .info-card h3 {
            font-size: 1.1rem;
          }

          .field input,
          .field textarea {
            font-size: 0.95rem;
          }

          .submit-btn {
            font-size: 0.95rem;
            padding: 10px 24px;
          }

          .question img {
            width: 50px;
          }
        }

        @media (max-width: 480px) {
          .left h1 {
            font-size: 1.7rem;
          }

          .left p {
            font-size: 0.9rem;
          }

          .info-card h3 {
            font-size: 1rem;
          }

          .field input,
          .field textarea {
            font-size: 0.9rem;
          }
        }
      `}</style>

      <section className="service-hero">
        <div className="hero-wrapper">
          <div className="left">
            <h1>Contact with Us</h1>
            <p>
              We're here to connect, collaborate, and bring your ideas to life. Whether you're ready to embark on an exciting project or simply wish to explore how we can support your vision.
            </p>

            <div className="info-card">
              <h3>Got a project or a <br /> partnership in mind?</h3>

              <div className="info">
                <span>✉</span> hey@fifilo.com
              </div>

              <div className="info">
                <span>☎</span> +91-7869525027
              </div>

              <div className="info">
                <span>☎</span> +91-9669123488
              </div>

              <div className="question">
                <img src="/Quesmark.jpeg" alt="icon" />
              </div>
            </div>
          </div>

          <div className="form-card">
            <div className="field"><span>👤</span>
              <input type="text" placeholder="Your Name" />
            </div>

            <div className="field"><span>✉</span>
              <input type="email" placeholder="Your E-mail" />
            </div>

            <div className="field"><span>📞</span>
              <input type="text" placeholder="Your Number" />
            </div>

            <div className="field"><span>✉</span>
              <textarea placeholder="Your Message"></textarea>
            </div>

            <button className="submit-btn">Submit</button>
          </div>
        </div>
      </section>
    </>
  );
}
