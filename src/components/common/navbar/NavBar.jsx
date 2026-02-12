import { useEffect, useState } from "react";
import logo from "../../../assets/logoo.jpg";
import { Link } from "react-scroll";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "../LanguageSwitcher";

const NavBar = () => {
  const [position, setPosition] = useState(0);
  const { t } = useTranslation();

  const navItems = [
  { id: 1, name: t("nav.home"), url: "introduction" },
  { id: 2, name: t("nav.about"), url: "profile" },
  { id: 3, name: t("nav.skills"), url: "skills" },       // nouveau
  { id: 4, name: t("nav.experience"), url: "experience" }, // nouveau
  { id: 5, name: t("nav.education"), url: "education" },   // nouveau
  { id: 6, name: t("nav.process"), url: "work-process" },
  { id: 7, name: t("nav.portfolio"), url: "portfolio" },
  { id: 8, name: t("nav.services"), url: "services" },
];


  const handleMenuClick = () => {
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
  };

  const menu = navItems.map((item) => (
    <li key={item.id} onMouseDown={(e) => e.preventDefault()}>
      <Link
        onClick={handleMenuClick}
        to={item.url.toLowerCase()}
        smooth={true}
        duration={1000}
        spy={true}
        offset={-140}
        activeStyle={{
          backgroundColor: "#481922",
          color: "white",
        }}
        className="hover:text-picto-primary px-5 py-3 mx-1"
      >
        {item.name}
      </Link>
    </li>
  ));

  useEffect(() => {
    const handleScroll = () => {
      setPosition(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`sticky top-0 ${
        position > 50
          ? "bg-soft-white border-b border-gray-300"
          : "bg-white border-white"
      } z-50 transition-all duration-1000`}
    >
      <div className="navbar flex justify-between mx-auto content">
        <div className="flex items-center justify-between">
          {/* Menu mobile */}
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-lg dropdown-content rounded-box z-1 mt-3 w-lvw p-2 shadow font-semibold flex-nowrap bg-white text-black"
            >
              {menu}
            </ul>
          </div>

          {/* Logo */}
          <Link
            href="#introduction"
            to="introduction"
            smooth={true}
            duration={900}
            className="flex items-center border-0 lg:max-xxl:ps-5"
          >
            <img src={logo} className="h-8 sm:h-14 rounded-2xl" alt="logo" />
            <p className="text-2xl sm:text-[32px] my-auto ms-[12px] font-semibold">
              Mouhammad
            </p>
          </Link>
        </div>

        <div className="lg:flex items-center gap-4">
          {/* Menu desktop */}
          <ul className="hidden lg:flex menu menu-horizontal text-[16px] font-medium md:shrink-0">
            {menu}
          </ul>

          {/* Switcher de langue */}
          <LanguageSwitcher />

          {/* Bouton contact */}
          <p>
            <Link
              className="btn btn-sm xs:btn-md sm:btn-lg btn-primary"
              href="#contact"
              to="contact"
              smooth={true}
              duration={900}
            >
              {t("nav.contact")}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default NavBar;
