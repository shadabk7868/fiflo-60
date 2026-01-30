import React, { Component } from "react";

class ToolsSection extends Component {
  tools = [
    { name: "Figma", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" },
    { name: "Adobe XD", logo: "https://upload.wikimedia.org/wikipedia/commons/c/c2/Adobe_XD_CC_icon.svg" },
    { name: "Illustrator", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/illustrator/illustrator-plain.svg" },

    { name: "Photoshop", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/photoshop/photoshop-plain.svg" },
    { name: "Invision", logo: "https://cdn.worldvectorlogo.com/logos/invision.svg" },
    { name: "Zeplin", logo: "https://cdn.worldvectorlogo.com/logos/zeplin.svg" },

    { name: "React.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
    { name: "Node.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
    { name: "JavaScript", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },

    { name: "PHP", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg" },
    { name: "WordPress", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/wordpress/wordpress-original.svg" },
    { name: "HTML", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },

    { name: "CSS", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
    { name: "Google Ads", logo: "https://upload.wikimedia.org/wikipedia/commons/c/c7/Google_Ads_logo.svg" },
    { name: "Facebook Ads", logo: "https://upload.wikimedia.org/wikipedia/commons/0/05/Facebook_Ads_logo.svg" },

    { name: "Google Analytics", logo: "https://upload.wikimedia.org/wikipedia/commons/7/77/Google_Analytics_Logo.svg" },
    { name: "Mailchimp", logo: "https://cdn.worldvectorlogo.com/logos/mailchimp-freddie-icon.svg" }
  ];

  render() {
    return (
      <>
        {/* INLINE CSS */}
        <style>{`
          * {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
            font-family: Arial, Helvetica, sans-serif;
          }

          .tools-section {
            width: 100%;
            padding: 100px 80px;
            background: #ffffff;
            text-align: center;
          }

          .tools-section h2 {
            font-size: 42px;
            font-weight: 700;
            margin-bottom: 60px;
          }

          .tools-section h2 span {
            color: #f4b41a;
          }

          .tools-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, 277px);
  gap: 30px;
  max-width: 1200px;
  margin: 50px;
  justify-content: center;
}


          .tool-card {
  background: #f7f7f7;
  border-radius: 12px;
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 18px;
  justify-content: center;
  transition: 0.3s ease;

  width: 266px;
  height: 98px;
}


          .tool-card:hover {
            transform: translateY(-6px);
            box-shadow: 0 10px 25px rgba(0,0,0,0.1);
          }

          .tool-card img {
            width: 36px;
            height: 36px;
            object-fit: contain;
          }

          .tool-card span {
            font-size: 16px;
            font-weight: 600;
            color: #222;
          }

          /* Center Mailchimp card */
.tool-card:last-child {
  grid-column: 1 / -1;
  justify-self: center;
  max-width: 260px;
}

@media (max-width: 768px) {
            .tools-section {
              padding: 70px 30px;
            }
          }

          @media (max-width: 420px) {
            .tools-section {
              padding: 60px 20px;
            }

            .tools-section h2 {
              font-size: 32px;
            }

            .tool-card {
              width: 100%;
            }

          @media (max-width: 600px) {
            .tools-section {
              padding: 60px 20px;
            }

            .tools-section h2 {
              font-size: 32px;
            }
          }
        `}</style>

        {/* SECTION */}
        <section className="tools-section">
          <h2>
            <span>Tools</span> we use <br /> to get the job done.
          </h2>

          <div className="tools-grid">
            {this.tools.map((tool, index) => (
              <div className="tool-card" key={index}>
                <img src={tool.logo} alt={tool.name} />
                <span>{tool.name}</span>
              </div>
            ))}
          </div>
        </section>
      </>
    );
  }
}

export default ToolsSection;
