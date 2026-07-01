import useWindowWidth from "../hooks/useWindowWidth";
import "../styles/Header.css";

function Header() {

  const width = useWindowWidth();

  return (
    <header className="header">

      <div className="logo">
        React Dashboard
      </div>

      {
        width < 768
          ? (
              <button className="menu-btn">
                ☰
              </button>
            )
          : (
              <nav className="nav">

                <a href="#">
                  Home
                </a>

                <a href="#">
                  About
                </a>

                <a href="#">
                  Services
                </a>

                <a href="#">
                  Contact
                </a>

              </nav>
            )
      }

    </header>
  );
}

export default Header;