import React from "react";

export default function OurClients() {
  return (
    <>
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          font-family: "Inter", system-ui, sans-serif;
        }

        .clients-section {
          width: 100%;
          padding: 100px 80px;
          background: #ffffff;
          text-align: center;
        }

        .clients-subtitle {
          font-size: 14px;
          color: #777;
          margin-bottom: 10px;
        }

        .clients-title {
          font-size: 36px;
          font-weight: 700;
          margin-bottom: 60px;
        }

        .clients-title span {
          color: #f6b21a;
        }

        .clients-grid {
          display: grid;
          grid-template-columns: repeat(6, 1fr);
          border: 1px solid #eee;
        }

        .client-box {
          border: 1px solid #eee;
          height: 110px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .client-box img {
          max-width: 160px;
          max-height: 50px;
          object-fit: contain;
        }

        @media (max-width: 1024px) {
          .clients-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        @media (max-width: 600px) {
          .clients-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
      `}</style>

      <section className="clients-section">
        <p className="clients-subtitle">Trust they show</p>
        <h2 className="clients-title">
          Our <span>Clients</span>
        </h2>

        <div className="clients-grid">
          {/* ROW 1 */}
          <div className="client-box"><img src="/OC1.png" alt="" /></div>
          <div className="client-box"><img src="/OC2.png" alt="" /></div>
          <div className="client-box"><img src="/OC3.png" alt="" /></div>
          <div className="client-box"><img src="/OC4.png" alt="" /></div>
          <div className="client-box"><img src="/OC5.png" alt="" /></div>
          <div className="client-box"><img src="/OC6.png" alt="" /></div>

          {/* ROW 2 */}
          <div className="client-box"><img src="/OC7.png" alt="" /></div>
          <div className="client-box"><img src="/OC8.png" alt="" /></div>
          <div className="client-box"><img src="/OC9.png" alt="" /></div>
          <div className="client-box"><img src="/OC10.png" alt="" /></div>
          <div className="client-box"><img src="/OC11.png" alt="" /></div>
          <div className="client-box"><img src="/OC12.png" alt="" /></div>

          {/* ROW 3 */}
          <div className="client-box"><img src="/OC13.png" alt="" /></div>
          <div className="client-box"><img src="/OC14.png" alt="" /></div>
          <div className="client-box"><img src="/OC15.png" alt="" /></div>
          <div className="client-box"><img src="/OC16.png" alt="" /></div>
          <div className="client-box"><img src="/OC17.png" alt="" /></div>
          <div className="client-box"><img src="/OC18.png" alt="" /></div>
        </div>
      </section>
    </>
  );
}
