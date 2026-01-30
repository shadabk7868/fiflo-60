import React, { Component } from "react";

class ServiceFooter extends Component {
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

          .footer {
            width: 100%;
            background: #f8f8f8;
            padding: 90px 100px 40px;
          }

          .footer-top {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 20px;
            margin-bottom: 55px;
            flex-wrap: wrap;
            text-align: center;
          }

          .footer-top h2 {
            font-size: 48px;
            font-weight: 700;
            color: #111;
          }

          .arrow-btn {
            width: 56px;
            height: 56px;
            border-radius: 50%;
            background: #f4b41a;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 22px;
            cursor: pointer;
          }

          .footer-links {
            display: flex;
            justify-content: center;
            gap: 28px;
            margin-bottom: 60px;
            flex-wrap: wrap;
            text-align: center;
          }

          .footer-links a {
            text-decoration: none;
            font-size: 16px;
            color: #666;
          }

          .footer-links a.active {
            color: #f4b41a;
          }

          .footer-links a:hover {
            color: #111;
          }

          .footer-bottom {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 20px;
            flex-wrap: wrap;
          }

          .logo {
            font-size: 26px;
            font-weight: bold;
            cursor: pointer;
          }

          .logo .f1 { color: #a855f7; }
          .logo .f2 { color: #facc15; }
          .logo .f3 { color: #ec4899; }
          .logo .f4 { color: #22c55e; }

          .social-icons {
            display: flex;
            gap: 18px;
          }

          .social-icons i {
            font-size: 18px;
            color: #333;
            cursor: pointer;
          }

          .social-icons i:hover {
            color: #f4b41a;
          }

          .divider {
            width: 100%;
            height: 1px;
            background: #333;
            margin: 20px 0;
            opacity: 0.4;
          }

          .copyright {
            text-align: center;
            font-size: 14px;
            color: #666;
          }

          @media (max-width: 1024px) {
            .footer {
              padding: 70px 50px 35px;
            }
          }

          @media (max-width: 768px) {
            .footer {
              padding: 60px 25px 30px;
            }

            .footer-top h2 {
              font-size: 32px;
            }

            .footer-bottom {
              flex-direction: column;
              text-align: center;
            }
          }

          @media (max-width: 420px) {
            .footer-top h2 {
              font-size: 26px;
            }

            .arrow-btn {
              width: 48px;
              height: 48px;
              font-size: 18px;
            }
          }
        `}</style>

        <footer className="footer">
          <div className="footer-top">
            <h2>Let’s Work Together</h2>
            <div className="arrow-btn">↗</div>
          </div>

          <div className="footer-links">
            <a href="#">Case Studies</a>
            <a href="#" className="active">About</a>
            <a href="#">Services</a>
            <a href="#">Career</a>
            <a href="#">Blogs</a>
            <a href="#">Contact</a>
            <a href="#">Privacy Policy</a>
          </div>

          <div className="footer-bottom">
            <div className="logo">
              <span className="f1">F</span>
              <span className="f2">IF</span>
              <span className="f3">IL</span>
              <span className="f4">O</span>
            </div>

            <div className="social-icons">
              <i className="fab fa-facebook-f"></i>
              <i className="fab fa-x-twitter"></i>
              <i className="fab fa-instagram"></i>
              <i className="fab fa-linkedin-in"></i>
            </div>
          </div>

          <div className="divider"></div>

          <div className="copyright">
            © 2025 FIFILO Designs. All rights reserved.
          </div>
        </footer>
      </>
    );
  }
}

export default ServiceFooter;
