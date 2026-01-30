import { Component } from "react";

export default class ServiceHero extends Component {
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

          .service-hero {
            width: 100%;
            height: 100vh;
            background: radial-gradient(circle at right, #111 0%, #000 70%);
            position: relative;
            overflow: hidden;
            color: #fff;
          }

          /* TEXT BLOCK */
          .hero-content {
            position: absolute;
            top: 100px;
            left: 140px;
            max-width: 520px;
          }

          .hero-content h1 {
          width: 570px;
            font-size: 60px;
            font-weight: 500;
            line-height: 1.2;
            margin-bottom: 18px;
          }

          .hero-content h1 span {
            color: #fbbf24;
            font-weight: 500;
            font-size: 60px;
          }

          .hero-content p {
            width: 600px;
            font-size: 16px;
            line-height: 1.7;
            color: #cfcfcf;
            margin-top: 14px;
          }

          /* BUTTON TOP RIGHT */
          .hero-btn {
            position: absolute;
            top: 60px;
            right: 120px;
            padding: 12px 30px;
            border-radius: 14px;
            border: none;
            background: rgba(255, 193, 7, 0.08);
            color: #fbbf24;
            font-size: 15px;
            cursor: pointer;
            box-shadow: inset 0 0 12px rgba(251, 191, 36, 0.4);
            backdrop-filter: blur(10px);
          }

          /* GLOBE IMAGE */
          .hero-globe {
            position: absolute;
            right: -80px;
            bottom: -80px;
            width: 640px;
            height: 640px;
          }

          .hero-globe img {
            width: 100%;
            height: 100%;
            object-fit: contain;
          }
        `}</style>

        <section className="service-hero">
          
          <button className="hero-btn">Lets Connect</button>

          
          <div className="hero-content">
            <h1>
              Where Talent Meets <br />
              <span>Opportunity!</span>
            </h1>

            <p>
              Join our dynamic team and take your career to the next level. Discover exciting <br/>opportunities where your skills and creativity can thrive.
            </p>
          </div>

          
          <div className="hero-globe">
            <img style={{width:"",height:"", borderRadius:"430px",position:"absolute",marginTop: "-50px", marginLeft: "-200px" 
        }} src="/Round2.jpeg" alt="Globe" />
          </div>
        </section>
      </>
    );
  }
}

