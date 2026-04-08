import React, { useState } from "react";

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <>
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          font-family: "Inter", system-ui, sans-serif;
        }

        .faq-section {
          width: 100%;
          min-height: 100vh;
          padding: 120px 140px;
          background: #0b0b0b;
          background-size: 40px 40px;
          color: #fff;
        }

        .faq-wrapper {
          display: grid;
          grid-template-columns: 1fr 2fr;
          gap: 120px;
        }

        /* LEFT */
        .faq-left span {
          font-size: 14px;
          color: #b5b5b5;
          display: block;
          margin-bottom: 10px;
        }

        .faq-left h2 {
          font-size: 44px;
          font-weight: 700;
          line-height: 1.3;
        }

        /* RIGHT */
        .faq-item {
          border-bottom: 1px solid rgba(255,255,255,0.15);
          padding: 26px 0;
        }

        .faq-question {
          display: flex;
          justify-content: space-between;
          align-items: center;
          cursor: pointer;
        }

        .faq-question h4 {
          font-size: 18px;
          font-weight: 600;
          color: #ffffff;
          max-width: 85%;
        }

        .faq-icon {
          width: 34px;
          height: 34px;
          border-radius: 50%;
          background: #2b2b2b;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 18px;
          transition: 0.3s;
        }

        .faq-answer {
  margin-top: 16px;
  font-size: 15px;
  line-height: 1.7;
  color: #bdbdbd;
  max-width: 95%;

  animation: smoothOpen 0.3s ease;
}

@keyframes smoothOpen {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
        @media (max-width: 900px) {
          .faq-section {
            padding: 80px 24px;
          }

          .faq-wrapper {
            grid-template-columns: 1fr;
            gap: 60px;
          }

          .faq-left h2 {
            font-size: 32px;
          }
        }
      `}</style>

      <section className="faq-section">
        <div className="faq-wrapper">
          {/* LEFT */}
          <div className="faq-left">
            <span>FAQ’s</span>
            <h2>
              Frequently <br /> Asked Questions
            </h2>
          </div>

          {/* RIGHT */}
          <div className="faq-right">
            {/* FAQ 1 */}
            <div className="faq-item">
              <div
                className="faq-question"
                onClick={() => toggleFaq(0)}
              >
                <h4>What is your UI/UX design process?</h4>
                <div className="faq-icon">
                  {openIndex === 0 ? "–" : "+"}
                </div>
              </div>

              {openIndex === 0 && (
                <div className="faq-answer">
                  Our UI/UX design process starts with understanding your
                  business objectives and user needs through research. We
                  then move to wireframing, prototyping, and design, followed
                  by user testing and feedback. We iterate until the design
                  meets your expectations and user requirements.
                </div>
              )}
            </div>

            {/* FAQ 2 */}
            <div className="faq-item">
              <div
                className="faq-question"
                onClick={() => toggleFaq(1)}
              >
                <h4>What tools do you use for UI/UX design?</h4>
                <div className="faq-icon">
                  {openIndex === 1 ? "–" : "+"}
                </div>
              </div>

              {openIndex === 1 && (
                <div className="faq-answer">
                  We primarily use Figma, Adobe XD, Sketch, and prototyping
                  tools along with usability testing platforms.
                </div>
              )}
            </div>

            {/* FAQ 3 */}
            <div className="faq-item">
              <div
                className="faq-question"
                onClick={() => toggleFaq(2)}
              >
                <h4>
                  Can you provide examples of your previous UI/UX projects?
                </h4>
                <div className="faq-icon">
                  {openIndex === 2 ? "–" : "+"}
                </div>
              </div>

              {openIndex === 2 && (
                <div className="faq-answer">
                  Yes, we can share case studies and live product examples
                  showcasing our UI/UX expertise across industries.
                </div>
              )}
            </div>

            {/* FAQ 4 */}
            <div className="faq-item">
              <div
                className="faq-question"
                onClick={() => toggleFaq(3)}
              >
                <h4>Which industries do you work with?</h4>
                <div className="faq-icon">
                  {openIndex === 3 ? "–" : "+"}
                </div>
              </div>

              {openIndex === 3 && (
                <div className="faq-answer">
                  We work with healthcare, fintech, SaaS, eCommerce,
                  education, and enterprise businesses.
                </div>
              )}
            </div>

            {/* FAQ 5 */}
            <div className="faq-item">
              <div
                className="faq-question"
                onClick={() => toggleFaq(4)}
              >
                <h4>
                  Do you work with clients from different locations?
                </h4>
                <div className="faq-icon">
                  {openIndex === 4 ? "–" : "+"}
                </div>
              </div>

              {openIndex === 4 && (
                <div className="faq-answer">
                  Yes, we collaborate with clients globally through
                  remote-first workflows.
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
