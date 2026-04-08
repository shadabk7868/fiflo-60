import React, { Component } from "react";

class ServiceFooter extends Component {
  render() {
    const { activePage } = this.props;

    return (
      <>
        <style>{`
          *{
            box-sizing:border-box;
            margin:0;
            padding:0;
            font-family:Arial, Helvetica, sans-serif;
          }

          html,body{
            width:100%;
            overflow-x:hidden;
          }

          .footer{
            width:100%;
            background:#f8f8f8;
            padding:90px 100px 40px;
          }

          .footer-top{
            display:flex;
            align-items:center;
            justify-content:center;
            gap:20px;
            margin-bottom:55px;
            flex-wrap:wrap;
          }

          .footer-top h2{
            font-size:48px;
            font-weight:700;
            color:#111;
          }

          .arrow-btn{
            width:56px;
            height:56px;
            border-radius:50%;
            background:#f4b41a;
            display:flex;
            align-items:center;
            justify-content:center;
            font-size:22px;
            cursor:pointer;
          }

          .footer-links{
            display:flex;
            justify-content:center;
            gap:28px;
            margin-bottom:60px;
            flex-wrap:wrap;
          }

          .footer-links a{
            text-decoration:none;
            font-size:16px;
            color:#666;
            transition:.3s;
          }

          .footer-links a.active{
            color:#f4b41a;
            font-weight:bold;
          }

          .footer-links a:hover{
            color:#111;
          }

          .footer-bottom{
            display:flex;
            align-items:center;
            justify-content:space-between;
            margin-bottom:20px;
            flex-wrap:wrap;
          }

          .logo{
            font-size:26px;
            font-weight:bold;
          }

          .logo .f1{color:#a855f7;}
          .logo .f2{color:#facc15;}
          .logo .f3{color:#ec4899;}
          .logo .f4{color:#22c55e;}

          .social-icons{
            display:flex;
            gap:18px;
          }

          .divider{
            width:100%;
            height:1px;
            background:#333;
            margin:20px 0;
            opacity:.4;
          }

          .copyright{
            text-align:center;
            font-size:14px;
            color:#666;
          }

          @media(max-width:768px){
            .footer{
              padding:60px 20px 30px;
            }

            .footer-top h2{
              font-size:32px;
            }

            .footer-bottom{
              flex-direction:column;
              gap:20px;
            }
          }
        `}</style>

        <footer className="footer">

          <div className="footer-top">
            <h2>Let’s Work Together</h2>
            <div className="arrow-btn">↗</div>
          </div>

          <div className="footer-links">
            <a href="/case-studies" className={activePage==="Case Studies" ? "active" : ""}>Case Studies</a>

            <a href="/about" className={activePage==="About" ? "active" : ""}>About</a>

            <a href="/services" className={activePage==="Services" ? "active" : ""}>Services</a>

            <a href="/career" className={activePage==="Career" ? "active" : ""}>Career</a>

            <a href="/blogs" className={activePage==="Blogs" ? "active" : ""}>Blogs</a>

            <a href="/contact" className={activePage==="Contact" ? "active" : ""}>Contact</a>

            <a href="" className={activePage==="Privacy Policy" ? "" : ""}>Privacy Policy</a>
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