import { Component } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export default class CareerCards extends Component {

  componentDidMount() {
    AOS.init({
      duration: 900,
      easing: "ease-in-out",
      once: true
    });
  }

  render() {
    return (
      <>
        <style>{`
          * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            font-family: Arial, Helvetica, sans-serif;
          }

          .career-section {
            width: 100%;
            padding: 100px 120px;
            background: linear-gradient(#f7f7f7, #f1f1f1);
          }

          .cards-wrapper {
            display: flex;
            gap: 40px;
            justify-content: center;
          }

          .career-card {
            width: 410px;
            height: 278px;
            background: #fff;
            border-radius: 18px;
            padding: 36px 32px;
            box-shadow: 0 18px 40px rgba(0,0,0,0.08);
          }

          .icon-box {
            width: 54px;
            height: 54px;
            border-radius: 12px;
            display: flex;
            align-items: center;
            justify-content: center;
            margin-bottom: 24px;
          }

          .icon-box img {
            width: 85px;
            margin-left: 20px;
            margin-bottom: 10px;
          }

          .career-card h3 {
            font-size: 20px;
            font-weight: 700;
            margin-bottom: 14px;
            color: #111;
            line-height: 1.3;
          }

          .career-card p {
            font-size: 15px;
            line-height: 1.7;
            color: #6b6b6b;
          }

          /* ICON COLORS */
          .green {
            background: linear-gradient(135deg, #55efc4, #00cec9);
          }

          .pink {
            background: linear-gradient(135deg, #ff9ff3, #f368e0);
          }

          .orange {
            background: linear-gradient(135deg, #ffb88c, #ff9f43);
          }
        `}</style>

        <section className="career-section">
          <div className="cards-wrapper">

            {/* CARD 1 */}
            <div className="career-card" data-aos="flip-right">
              <div className="icon-box green">
                <img src="/icon-01card.svg" alt="icon" />
              </div>
              <p>
                Join us in shaping the future of design with projects that
                challenge creativity and make a real difference.
              </p>
            </div>

            {/* CARD 2 */}
            <div className="career-card" data-aos="flip-right">
              <div className="icon-box pink">
                <img src="/icon-02card.svg" alt="icon" />
              </div>
              <p>
                Be part of a team that values collaboration, fosters creativity,
                and supports your professional journey every step of the way.
              </p>
            </div>

            {/* CARD 3 */}
            <div className="career-card" data-aos="flip-right">
              <div className="icon-box orange">
                <img src="/icon-03card.svg" alt="icon" />
              </div>
              <p>
                Unlock your potential with opportunities for ongoing learning,
                skill development, and career advancement.
              </p>
            </div>

          </div>
        </section>
      </>
    );
  }
}


