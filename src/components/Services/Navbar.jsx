import React, { Component } from "react";

class Navbar extends Component {
  constructor(props) {
    super(props);
    this.state = {
      menuOpen: false,
      active: "Career",
    };
  }

  toggleMenu = () => {
    this.setState({ menuOpen: !this.state.menuOpen });
  };

  setActive = (item) => {
    this.setState({ active: item, menuOpen: false });
  };

  render() {
    const { menuOpen, active } = this.state;
    const menuItems = [
      "Case Studies",
      "About",
      "Services",
      "Career",
      "Blogs",
      "Contact",
    ];

    return (
      <>
        <style>{`
          * {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
          }

          html, body {
            width: 100%;
            overflow-x: hidden;
          }

          .navbar {
            width: 100%;
            height: 70px;
            background: #0c0c0c;
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 0 100px;
            color: white;
            position: relative;
          }

          .logo {
            font-size: 26px;
            font-weight: bold;
            cursor: pointer;
          }

          .logo .f1 { color: #a855f7; }
          .logo .f2 { color: #facc15; }
          .logo .f3 { color: #cd1c5aff; }
          .logo .f4 { color: #22c55e; }

          .nav-links {
            list-style: none;
            display: flex;
            gap: 30px;
          }

          .nav-links li {
            cursor: pointer;
            font-size: 15px;
            color: #e5e7eb;
            padding-bottom: 5px;
            position: relative;
          }

          .nav-links li:hover {
            color: #ffffff;
          }

          .nav-links li.active {
            color: #facc15;
          }

          .nav-links li.active::after {
            content: "";
            position: absolute;
            width: 100%;
            height: 2px;
            background: #facc15;
            left: 0;
            bottom: -6px;
          }

          .hamburger {
            display: none;
            flex-direction: column;
            gap: 5px;
            cursor: pointer;
          }

          .hamburger span {
            width: 25px;
            height: 2px;
            background: white;
          }

          @media (max-width: 900px) {
            .navbar {
              padding: 0 20px;
            }

            .nav-links {
              position: absolute;
              top: 70px;
              left: 0;
              width: 100%;
              background: #0c0c0c;
              flex-direction: column;
              align-items: center;
              gap: 20px;
              padding: 20px 0;
              display: none;
            }

            .nav-links.open {
              display: flex;
            }

            .hamburger {
              display: flex;
            }
          }
        `}</style>

        <nav className="navbar">
          <div className="logo">
            <span className="f1">F</span>
            <span className="f2">IF</span>
            <span className="f3">IL</span>
            <span className="f4">O</span>
          </div>

          <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
            {menuItems.map((item) => (
              <li
                key={item}
                className={active === item ? "active" : ""}
                onClick={() => this.setActive(item)}
              >
                {item}
              </li>
            ))}
          </ul>

          <div className="hamburger" onClick={this.toggleMenu}>
            <span></span>
            <span></span>
            <span></span>
          </div>
        </nav>
      </>
    );
  }
}

export default Navbar;
