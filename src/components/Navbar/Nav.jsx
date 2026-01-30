import React, { Component } from "react";
import { NavLink, useLocation } from "react-router-dom";

/* WRAPPER */
function NavWithLocation(props) {
  const location = useLocation();
  return <Nav {...props} location={location} />;
}

class Nav extends Component {
  state = {
    menuOpen: false,
  };

  toggleMenu = () => {
    this.setState({ menuOpen: !this.state.menuOpen });
  };

  closeMenu = () => {
    this.setState({ menuOpen: false });
  };

  render() {
    const { menuOpen } = this.state;
    const { location } = this.props;

    const isBlogsPage = location.pathname === "/blogs";

    const menuItems = [
      { name: "Case Studies", path: "/case-studies" },
      { name: "About", path: "/about" },
      { name: "Services", path: "/services" },
      { name: "Career", path: "/career" },
      { name: "Blogs", path: "/blogs" },
      { name: "Contact", path: "/contact" },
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
            font-family: Arial, Helvetica, sans-serif;
          }

          .navbar {
            width: 100%;
            height: 70px;
            background: #0c0c0c;
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 0 100px;
            position: sticky;
            top: 0;
            z-index: 1000;
          }

          .navbar-light {
            background: #ffffff;
          }

          .logo {
            font-size: 26px;
            font-weight: bold;
            text-decoration: none;
          }

          .logo .f1 { color: #a855f7; }
          .logo .f2 { color: #facc15; }
          .logo .f3 { color: #cd1c5a; }
          .logo .f4 { color: #22c55e; }

          .nav-links {
            list-style: none;
            display: flex;
            gap: 40px;
          }

          .nav-links li {
            position: relative;
          }

          .nav-links a {
            text-decoration: none;
            color: #e5e7eb;
            font-size: 15px;
            white-space: nowrap;
          }

          .navbar-light .nav-links a {
            color: #111;
          }

          .nav-links a.active {
            color: #facc15;
          }

          .nav-links a.active::after {
            content: "";
            position: absolute;
            left: 0;
            bottom: -6px;
            width: 100%;
            height: 2px;
            background: #facc15;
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
            background: #ffffff;
          }

          .navbar-light .hamburger span {
            background: #000;
          }

          @media (max-width: 1024px) {
            .navbar {
              padding: 0 50px;
            }
          }

          @media (max-width: 900px) {
            .navbar {
              padding: 0 25px;
            }

            .nav-links {
              position: absolute;
              top: 70px;
              left: 0;
              width: 100%;
              background: #0c0c0c;
              flex-direction: column;
              align-items: center;
              gap: 22px;
              padding: 30px 0;
              display: none;
            }

            .navbar-light .nav-links {
              background: #ffffff;
            }

            .nav-links.open {
              display: flex;
            }

            .hamburger {
              display: flex;
            }
          }

          @media (max-width: 420px) {
            .logo {
              font-size: 22px;
            }
          }
        `}</style>

        <nav className={`navbar ${isBlogsPage ? "navbar-light" : ""}`}>
          <NavLink to="/" className="logo" onClick={this.closeMenu}>
            <span className="f1">F</span>
            <span className="f2">IF</span>
            <span className="f3">IL</span>
            <span className="f4">O</span>
          </NavLink>

          <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
            {menuItems.map((item) => (
              <li key={item.name}>
                <NavLink
                  to={item.path}
                  onClick={this.closeMenu}
                >
                  {item.name}
                </NavLink>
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

export default NavWithLocation;
