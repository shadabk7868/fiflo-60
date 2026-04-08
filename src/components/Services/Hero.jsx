import AOS from "aos";
import "aos/dist/aos.css";
import React, { Component } from "react";

class Hero extends Component {
  render() {
    return (
      <>
        {/* GLOBAL + RESPONSIVE CSS */}
        <style>{`
/* GLOBAL FIX */
html, body {
  width: 100%;
  overflow-x: hidden;
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
  font-family: Arial, Helvetica, sans-serif;
}

/* ========== BRANDING ========== */
.branding-section {
  width: 100%;
  min-height: 100vh;
  padding: 80px 100px;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 80px;
  background: #ffffff;
}

.left {
  flex: 1;
}

.left h1 {
  font-size: 64px;
  font-weight: 700;
  margin-bottom: 20px;
}

.left h2 {
  font-size: 48px;
  font-weight: 800;
}

.circle-wrap {
  margin-top: 80px;
}

.circle {
  width: 180px;
  height: 180px;
  background: #ef2f52;
  border-radius: 50%;
  position: relative;
}

.left img {
  width: 250px;
  height: 250px;
}

.right {
  flex: 1.2;
  font-size: 18px;
  line-height: 1.8;
  color: #333;
}

/* ========== UI UX ========== */
.uiux-section {
  width: 100%;
  min-height: 100vh;
  background: #0b0b0b;
  padding: 100px 120px;
  display: flex;
  justify-content: space-between;
  gap: 100px;
  color: #ffffff;
}

.uiux-left {
  flex: 1;
}

.uiux-left h1 {
  font-size: 64px;
  font-weight: 700;
  margin-bottom: 10px;
}

.uiux-left h2 {
  font-size: 48px;
  font-weight: 800;
}

.shape-wrapper {
  margin-top: 80px;
}

.shape {
  width: 170px;
  height: 200px;
  background: #ef2f52;
  border-radius: 90px;
}

.uiux-right {
  flex: 1.2;
  font-size: 18px;
  line-height: 1.9;
  color: #d1d1d1;
}

/* ========== DEV ========== */
.dev-section {
  width: 100%;
  min-height: 100vh;
  background: #ffffff;
  padding: 100px 120px;
  display: flex;
  justify-content: space-between;
  gap: 120px;
}

.dev-left {
  flex: 1;
}

.dev-left h1 {
  font-size: 48px;
  font-weight: 700;
  margin-bottom: 20px;
}

.dev-left h2 {
  font-size: 56px;
  font-weight: 800;
}

.dev-left img {
  width: 250px;
  height: 250px;
}

.triangle-wrapper {
  margin-top: 90px;
}

.dev-right {
  flex: 1.3;
  font-size: 18px;
  line-height: 1.9;
  color: #333;
}

/* ========== DIGITAL MARKETING ========== */
.dm-section {
  width: 100%;
  min-height: 100vh;
  background: #0b0b0b;
  padding: 100px 120px;
  display: flex;
  justify-content: space-between;
  gap: 120px;
  color: #ffffff;
}

.dm-left {
  flex: 1;
}

.dm-left h1 {
  font-size: 49px;
  font-weight: 800;
  margin-bottom: 20px;
}

.dm-left h2 {
  font-size: 56px;
  font-weight: 800;
}

.dm-left img {
  width: 250px;
  height: 250px;
}

.dm-right {
  flex: 1.4;
  font-size: 17px;
  line-height: 1.9;
  color: #d1d1d1;
}

/* ========== RESPONSIVE (4 SCREENS) ========== */

/* LAPTOP */
@media (max-width: 1200px) {
  .branding-section,
  .uiux-section,
  .dev-section,
  .dm-section {
    padding: 80px 60px;
    gap: 60px;
  }
}

/* TABLET */
@media (max-width: 992px) {
  .branding-section,
  .uiux-section,
  .dev-section,
  .dm-section {
    flex-direction: column;
    padding: 70px 40px;
    gap: 50px;
  }
}

/* MOBILE */
@media (max-width: 768px) {
  .branding-section,
  .uiux-section,
  .dev-section,
  .dm-section {
    padding: 60px 20px;
    gap: 40px;
  }

  .left h1,
  .uiux-left h1,
  .dev-left h1,
  .dm-left h1 {
    font-size: 44px;
  }

  .left h2,
  .uiux-left h2,
  .dev-left h2,
  .dm-left h2 {
    font-size: 38px;
  }
}

/* SMALL MOBILE */
@media (max-width: 480px) {
  .right,
  .uiux-right,
  .dev-right,
  .dm-right {
    font-size: 16px;
  }
}
        `}</style>

        {/* ===== CONTENT (UNCHANGED) ===== */}

        {/* Branding */}
        <section className="branding-section">
          <div className="left">
            <h1>01</h1>
            <h2>Branding.</h2>
            <div className="circle-wrap">
              <div className="circle">
                <img src="ser1 (1).jpeg" alt="" />
              </div>
            </div>
          </div>

          <div className="right">
            Branding is more than a logo—it's your voice, your story, and your<br />
            identity in a single, powerful presence. We create brand identities <br />
            that cut through the noise and connect with your audience. From <br />
            strategy to visual identity, we fuse creativity with insight to build a <br />
            brand that not only stands out but leaves a lasting impression.
            <br /><br />
            Let’s shape a brand that’s uniquely yours, with a seamless <br />
            experience that sparks recognition, loyalty, and growth across <br />
            every platform.
            <br /><br />
            <ul>
              <li>Brand Strategy</li>
              <li>Brand Identity</li>
              <li>Visual Design</li>
              <li>Brand Communication</li>
              <li>Brand Monitoring and Management</li>
              <li>Brand Launch and Promotion</li>
            </ul>
          </div>
        </section>

        {/* UI/UX */}
        <section className="uiux-section">
          <div className="uiux-left">
            <h1>02</h1>
            <h2>UI/UX Design.</h2>
            <div className="shape-wrapper">
              <div className="shape"></div>
            </div>
          </div>

          <div className="uiux-right">
            The user experience drives everything we do. Our UI UX design services are <br />
            built around creating intuitive, visually engaging, and seamless digital <br />
            interactions that users love. We dive deep into understanding your audience, <br />
            what they need, how they think, and how they behave—to create designs that <br />
            blend innovation with usability
            <br /><br />
            <ul>
              <li>UI/UX Design for Mobile</li>
              <li>UI/UX Design for Web</li>
              <li>User Research</li>
              <li>Wireframe & Prototype</li>
              <li>Data-Driven Design</li>
              <li>Data Visualization</li>
              <li>Landing Page Design</li>
              <li>Website Design</li>
              <li>Information Architecture</li>
              <li>Website Redesign</li>
            </ul>
          </div>
        </section>

        {/* Development */}
        <section className="dev-section">
          <div className="dev-left">
            <h1>03</h1>
            <h2>Development.</h2>
            <div className="triangle-wrapper">
              <img src="ser1 (2).jpeg" alt="" />
            </div>
          </div>

          <div className="dev-right">
            <p>
              We create digital ecosystems tailored to your business vision. Our<br />
              expert development team specializes in crafting scalable, high<br />
              -performance websites, mobile applications, and custom software <br />
              that are designed to grow your business.
              <br /><br />
              We ensure your digital solutions are responsive, fast, and built for <br />
              today’s multi-device world with cutting-edge technologies. From <br />
              seamless functionality to sleek user interfaces, our focus is on <br />
              delivering an experience that not only meets your needs but <br />
              exceeds your users' expectations.
            </p>
            <ul>
              <li>Web Development</li>
              <li>MVP Development</li>
              <li>SAAS Development</li>
              <li>Web App Modernization</li>
              <li>Third-Party Integrations</li>
              <li>Mobile App Development</li>
              <li>React Native</li>
              <li>Java</li>
              <li>Kotlin</li>
              <li>Flutter</li>
            </ul>
          </div>
        </section>

        {/* Digital Marketing */}
        <section className="dm-section">
          <div className="dm-left">
            <h1>04</h1>
            <h2>Digital Marketing.</h2>
            <img src="ser1 (3).jpeg" alt="" />
          </div>

          <div className="dm-right">
            <p>
              We transform your online presence into a powerful engine
              for growth. In an ever-evolving digital world, we craft
              dynamic marketing strategies that cut through the noise—
              whether it's SEO, content marketing, social media
              management, or PPC advertising. Our team drives
              engagement and conversions by reaching the right people
              at the right time.
            </p>
            <p>
              We take a data-driven approach to ensure every campaign
              delivers measurable results, increasing visibility and
              ROI.
            </p>
            <ul>
              <li>Search Engine Optimization (SEO)</li>
              <li>Franchise SEO</li>
              <li>Link Building</li>
              <li>Social Media Marketing</li>
              <li>Pay Per Click (PPC) Management</li>
              <li>Online Reputation Management (ORM)</li>
              <li>Content Writing</li>
              <li>Conversion Rate Optimization (CRO)</li>
              <li>Web Hosting</li>
            </ul>
          </div>
        </section>
      </>
    );
  }
}

export default Hero;
