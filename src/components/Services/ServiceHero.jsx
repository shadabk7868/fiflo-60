import { Component } from "react";

export default class ServiceHero extends Component {
  render() {
    return (
      <>
        <style>{`
          * {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
            font-family: Arial, Helvetica, sans-serif;
          }

          html, body {
            width: 100%;
            overflow-x: hidden;
          }

          .service-hero {
            width: 100%;
            height: 680px;
            background: #0e0e0e;
            color: #ffffff;
            padding: 120px 100px;
            position: relative;
            overflow: hidden;
          }

          .service-hero h1 {
            font-size: 58px;
            line-height: 1.1;
            margin-bottom: 20px;
          }

          .service-hero h1 span {
            color: #fbbf24;
            font-size: 58px;
          }

          .service-hero p {
            font-size: 18px;
            line-height: 1.8;
            color: #d1d1d1;
            max-width: 720px;
          }

          .hero-btn {
            position: absolute;
            top: 80px;
            right: 100px;
            padding: 14px 32px;
            border-radius: 16px;
            border: none;
            background: rgba(14, 14, 14, 0.08);
            color: #fbbf24;
            box-shadow: 0px 0px 9px 0px rgba(253, 185, 19, 0.3) inset;
            backdrop-filter: blur(10px);
            font-size: 18px;
            cursor: pointer;
          }

          .hero-img {
            width: 500px;
            height: 500px;
            border-radius: 290px;
            position: absolute;
            right: 133px;
            top: 170px;
          }

          @media (max-width: 1200px) {
            .service-hero {
              padding: 100px 60px;
            }

            .hero-btn {
              right: 60px;
            }

            .hero-img {
              right: 40px;
            }
          }

          @media (max-width: 992px) {
            .service-hero {
              height: auto;
              padding: 100px 40px 140px;
            }

            .hero-btn {
              position: static;
              margin-top: 40px;
            }

            .hero-img {
              position: static;
              margin-top: 60px;
            }
          }

          @media (max-width: 576px) {
            .service-hero {
              padding: 80px 20px;
            }

            .service-hero h1,
            .service-hero h1 span {
              font-size: 38px;
            }

            .service-hero p {
              font-size: 16px;
            }

            .hero-img {
              width: 320px;
              height: 320px;
            }
          }
        `}</style>

        <section className="service-hero">
          <h1>
            Custom Design <br />
            <span>Crafted for Impact</span>
          </h1>

          <p>
            Bring your vision to life with personalized digital solutions. From UI/UX design to web<br />
            development and digital marketing, we turn your ideas into smooth, high-performing<br />
            experience.
          </p>

          <button className="hero-btn">Let’s Connect →</button>

          <img
            className="hero-img"
            src="/Round.jpeg"
            alt=""
          />
        </section>
      </>
    );
  }
}
