import React from "react";

function ServiceHero3 () {
  return (
    <>
      <style>{`
        .process-wrapper {
          background: #0b0b0b;
          min-height: 100vh;
          padding: 100px 0;
          color: #fff;
          font-family: 'Inter', sans-serif;
          position: relative;
          background-image:
            linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px);
          background-size: 60px 60px;
        }

        .process-heading {
          text-align: center;
          margin-bottom: 100px;
        }

        .process-heading span {
          color: #f5b000;
          font-size: 14px;
          letter-spacing: 1px;
        }

        .process-heading h2 {
          font-size: 42px;
          font-weight: 700;
          margin-top: 10px;
        }

        .process-heading h2 span {
          color: #f5b000;
        }

        .timeline {
          position: relative;
          max-width: 1100px;
          margin: auto;
        }

        .timeline::before {
          content: "";
          position: absolute;
          left: 50%;
          top: 0;
          transform: translateX(-50%);
          width: 2px;
          height: 100%;
          background: #f5b000;
        }

        .step {
          display: flex;
          align-items: center;
          margin-bottom: 120px;
          position: relative;
        }

        .step.left {
          justify-content: flex-end;
          text-align: leftt;
        }

        .step.right {
          justify-content: flex-start;
          text-align: left;
        }

        .step-content {
          width: 40%;
          color: #cfcfcf;
        }

        .step-content h3 {
          color: #fff;
          font-size: 22px;
          margin-bottom: 10px;
        }

        .step-content p {
          font-size: 14px;
          line-height: 1.6;
        }

        .icon-box {
          position: absolute;
          left: 50%;
          transform: translateX(-50%);
          background: linear-gradient(135deg, #f5b000, #ffcc4d);
          width: 60px;
          height: 60px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #000;
          font-size: 22px;
          z-index: 2;
          box-shadow: 0 0 25px rgba(245,176,0,0.4);
        }

        .icon-box.gray {
          background: #2a2a2a;
          color: #f5b000;
          box-shadow: none;
        }

        @media(max-width: 900px) {
          .timeline::before {
            left: 20px;
          }

          .step {
            flex-direction: column;
            align-items: flex-start;
            padding-left: 60px;
          }

          .step.left,
          .step.right {
            justify-content: flex-start;
            text-align: left;
          }

          .step-content {
            width: 100%;
          }

          .icon-box {
            left: 20px;
            transform: none;
          }
        }
      `}</style>

      <section className="process-wrapper">
        <div className="process-heading">
          <span>Process</span>
          <h2>
            Our Work Process
          </h2>
        </div>

        <div className="timeline">

          <div className="step left">
            <div className="icon-box">✨</div>
            <div className="step-content">
              <h3>Discovery:</h3>
              <p>
                We start by understanding your goals and challenges.
                This helps us align our expertise in design, development,
                and digital marketing with your vision.
              </p>
            </div>
          </div>

          <div className="step right">
            <div className="icon-box gray">🔍</div>
            <div className="step-content">
              <h3>Strategy:</h3>
              <p>
                We develop a tailored strategy that outlines the best
                approach for your project, whether it’s a new design,
                a website overhaul, or a marketing campaign.
              </p>
            </div>
          </div>

          <div className="step left">
            <div className="icon-box">✏️</div>
            <div className="step-content">
              <h3>Design & Development:</h3>
              <p>
                In this phase, we turn insights into engaging designs
                and build functional, user-friendly websites.
                Our development team ensures that everything works seamlessly.
              </p>
            </div>
          </div>

          <div className="step right">
            <div className="icon-box gray">💻</div>
            <div className="step-content">
              <h3>Implementation:</h3>
              <p>
                We carefully implement and integrate the solutions,
                making sure they meet your expectations and deliver
                the results you need.
              </p>
            </div>
          </div>

          <div className="step left">
            <div className="icon-box">🤝</div>
            <div className="step-content">
              <h3>Optimization & Support:</h3>
              <p>
                After launch, we continue to refine and support your
                project to ensure it performs optimally and adapts
                to any evolving needs.
              </p>
            </div>
          </div>

        </div>
      </section>
    </>
  );
};

export default ServiceHero3;
