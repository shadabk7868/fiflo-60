import React from "react";

const ServiceHero = () => {
  return (
    <>
      <style>
        {`
        *{
          box-sizing:border-box;
        }

        .blog-wrapper{
          padding:70px 60px;
          background:#f7f8fa;
          font-family: 'Inter', sans-serif;
        }

        .blog-layout{
          display:grid;
          grid-template-columns: 2.2fr 1fr;
          gap:40px;
        }

        /* LEFT BLOGS */
        .blog-grid{
          display:grid;
          grid-template-columns: repeat(2,1fr);
          gap:30px;
        }

        .blog-card{
          background:#fff;
          border-radius:14px;
          overflow:hidden;
          box-shadow:0 12px 30px rgba(0,0,0,0.06);
        }

        .blog-img{
          height:240px;
          display:flex;
          align-items:center;
          justify-content:center;
        }

        .purple{ background:#9b6cff; }
        .green{ background:#00d48f; }

        .blog-img img{
          width:470px;
          height:350px;
          margin-bottom: 20px;
        }

        .blog-content{
          padding:22px;
          margin-top: 40px;

        }

        .tag{
          display:inline-block;
          font-size:11px;
          font-weight:600;
          background:#ffb703;
          color:#fff;
          padding:4px 10px;
          border-radius:6px;
          margin-bottom:12px;
        }

        .blog-content h3{
          font-size:18px;
          font-weight:700;
          line-height:1.4;
          margin-bottom:10px;
        }

        .blog-content p{
          font-size:14px;
          color:#6f6f6f;
          line-height:1.6;
          margin-bottom:18px;
        }

        .blog-footer{
          display:flex;
          align-items:center;
          font-size:12px;
          color:#8c8c8c;
        }

        .blog-footer span{
          margin-left:8px;
        }

        /* RIGHT SIDEBAR */
        .sidebar{
          background:#fff;
          border-radius:14px;
          padding:22px;
          box-shadow:0 12px 30px rgba(0,0,0,0.06);
        }

        .search{
          width:100%;
          padding:12px 14px;
          border:1px solid #ddd;
          border-radius:8px;
          margin-bottom:25px;
        }

        .sidebar h4{
          margin-bottom:18px;
          font-size:18px;
          font-weight:700;
        }

        .post{
          display:flex;
          gap:14px;
          margin-bottom:20px;
        }

        .post img{
          width:86px;
          height:86px;
          border-radius:50%;
        }

        .post h5{
          font-size:14px;
          font-weight:600;
          margin-bottom:4px;
          line-height:1.4;
        }

        .post small{
          font-size:12px;
          color:#8c8c8c;
        }
        `}
      </style>

      <section className="blog-wrapper">
        <div className="blog-layout">

          {/* LEFT BLOGS */}
          <div className="blog-grid">
            <div className="blog-card">
              <div className="blog-img purple">
                <img src="BL1.png" />
              </div>
              <div className="blog-content">
                <span className="tag">DESIGN</span>
                <h3>Why Branding is Important and How Top Brands Are Using It to Win</h3>
                <p>
                  When we think about successful businesses, there's one thing
                  they all have in common: strong branding...
                </p>
                <div className="blog-footer">
                  👤 <span>BY FIFILO DESIGNS &nbsp; | &nbsp; ON NOVEMBER 11, 2024</span>
                </div>
              </div>
            </div>

            <div className="blog-card">
              <div className="blog-img green">
                <img src="BL2.jpg" />
              </div>
              <div className="blog-content">
                <span className="tag">DESIGN</span>
                <h3>Is Your Website Losing Customers Due to Poor User Experience?</h3>
                <p>
                  In today's digital-first world, your website is often the
                  first—and sometimes the only—interaction...
                </p>
                <div className="blog-footer">
                  👤 <span>BY FIFILO DESIGNS &nbsp; | &nbsp; ON OCTOBER 29, 2024</span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDEBAR */}
          <div className="sidebar">
            <input className="search" placeholder="Search" />

            <h4>Posts</h4>

            <div className="post">
              <img src="bl1.jpg" />
              <div>
                <h5>Putting Users First (User Centered Design) : Key to Design Success</h5>
                <small>February 20, 2023</small>
              </div>
            </div>

            <div className="post">
              <img src="bbl2.jpg" />
              <div>
                <h5>Building Brand Guidelines: A Comprehensive Guide</h5>
                <small>February 22, 2023</small>
              </div>
            </div>

            <div className="post">
              <img src="bbl3.jpg" />
              <div>
                <h5>The Future of UI Design: How AI in UI/UX is Revolutionizing the Industry</h5>
                <small>March 16, 2023</small>
              </div>
            </div>

            <div className="post">
              <img src="bbl4.jpg" />
              <div>
                <h5>Is Your Website Losing Customers Due to Poor User Experience?</h5>
                <small>October 29, 2024</small>
              </div>
            </div>

            <div className="post">
              <img src="bbl5.png" />
              <div>
                <h5>Why Branding is Important and How Top Brands Are Using It to Win</h5>
                <small>November 11, 2024</small>
              </div>
            </div>
          </div>

        </div>
      </section>
    </>
  );
};

export default ServiceHero;
