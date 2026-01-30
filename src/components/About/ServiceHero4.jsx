import React from "react";

const ServiceHero4 = () => {
  return (
    <>
      <style>
        {`
        * {
          box-sizing: border-box;
        }

        .team-section{
          padding:80px 40px;
          background:#f8f9fb;
          font-family: 'Inter', sans-serif;
        }

        .top-layout{
          display:grid;
          grid-template-columns: 1fr 1.6fr;
          gap:50px;
          align-items:flex-start;
          margin-bottom:50px;
        }

        .team-header small{
          color:#8c8c8c;
          font-size:14px;
        }

        .team-header h2{
          font-size:42px;
          font-weight:700;
          line-height:1.2;
        }

        .team-header h2 span{
          color:#f5a623;
        }

        .team-header p{
          margin-top:15px;
          color:#6b6b6b;
          font-size:15px;
          line-height:1.6;
          max-width:380px;
        }

        .team-row{
          display:grid;
          gap:28px;
          margin-bottom:35px;
        }

        .row-3{
          grid-template-columns: repeat(3,1fr);
        }

        .row-4{
          grid-template-columns: repeat(4,1fr);
        }

        .team-card{
          background:#fff;
          border-radius:18px;
          padding:18px;
          box-shadow:0 10px 30px rgba(0,0,0,0.05);
        }

        .team-card img{
          width:100%;
          height:280px;
          object-fit:cover;
          border-radius:14px;
        }

        .team-info{
          margin-top:15px;
          display:flex;
          justify-content:space-between;
          align-items:center;
        }

        .team-info h4{
          font-size:16px;
          font-weight:600;
          margin:0;
        }

        .team-info p{
          font-size:13px;
          color:#7a7a7a;
          margin-top:4px;
        }

        .linkedin{
          width:28px;
          height:28px;
          border-radius:50%;
          background:#e9eef5;
          display:flex;
          align-items:center;
          justify-content:center;
          font-size:14px;
          font-weight:bold;
        }

        @media(max-width:1200px){
          .top-layout{
            grid-template-columns:1fr;
            gap:40px;
          }

          .team-header h2 {
            font-size:36px;
          }

          .team-header p {
            max-width:100%;
          }
        }

        @media(max-width:992px){
          .row-3, .row-4{
            grid-template-columns: repeat(2,1fr);
          }
        }

        @media(max-width:600px){
          .row-3, .row-4{
            grid-template-columns: 1fr;
          }

          .team-section{
            padding:60px 20px;
          }

          .team-header h2{
            font-size:28px;
          }

          .team-header p{
            font-size:14px;
          }

          .team-card img{
            height:220px;
          }
        }
      `}
      </style>

      <section className="team-section">

        {/* HEADER + FIRST ROW */}
        <div className="top-layout">
          <div className="team-header">
            <small>Team</small>
            <h2>
              Our <span>Team</span>, <br /> Your Design <br /> Partners
            </h2>
            <p>
              Revolutionizing digital landscapes with intuitive design, we craft
              seamless user experiences that transcend.
            </p>
          </div>

          <div className="team-row row-3">
            <TeamCard
              name="Mohsin Khan"
              role="Co-Founder & CEO"
              img="./13.jpeg"
            />
            <TeamCard
              name="Abhishek Joshi"
              role="Co-Founder & CTO"
              img="./11.jpeg"
            />
            <TeamCard
              name="Amit Bisen"
              role="Technical Lead"
              img="./23.jpeg"
            />
          </div>
        </div>

        {/* ROW 2 */}
        <div className="team-row row-4">
          <TeamCard img="./12.jpeg" name="Vivek Pratap" role="Sr. Business Executive"/>
          <TeamCard img="./16.jpeg" name="Pushpraj Patel" role="Sr. Web Developer"/>
          <TeamCard img="./14.jpeg" name="Rakesh Patel" role="Sr. UI UX Designer"/>
          <TeamCard img="./15.jpeg" name="AKhalid Ali" role="UI UX Designer"/>
        </div>

        {/* ROW 3 */}
        <div className="team-row row-4">
          <TeamCard img="./17.jpeg" name="Sakshi Satani" role="UI UX Designer"/>
          <TeamCard img="./18.jpeg" name="Sahiba Jain" role="HR Manager"/>
          <TeamCard img="./19.jpeg" name="Monika Nagwani" role="UI UX Designer"/>
          <TeamCard img="./21.jpeg" name="Aman Chourasiya" role="UI UX Designer"/>
        </div>

        {/* ROW 4 */}
        <div className="team-row row-4">
          <TeamCard img="./20.jpeg" name="Abdul Razique" role="UI UX Designer"/>
          <TeamCard img="./24.jpeg" name="Gagan Vishwakarma" role="Web Developer"/>
          <TeamCard img="./22.jpeg" name="Osaif Ansari" role="Digital Marketing Executive"/>
        </div>

      </section>
    </>
  );
};

/* CARD */
const TeamCard = ({ name, role, img }) => {
  return (
    <div className="team-card">
      <img src={img} alt={name} />
      <div className="team-info">
        <div>
          <h4>{name}</h4>
          <p>{role}</p>
        </div>
        <div className="linkedin">in</div>
      </div>
    </div>
  );
};

export default ServiceHero4;
