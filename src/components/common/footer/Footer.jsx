import logo from "../../../assets/logoo.png";
import { Link } from "react-scroll";
import { useTranslation } from "react-i18next";
import SocialMedia from "../socialMedia/SocialMedia";

const navItems = [
  { id: 1, key: "home", url: "introduction" },
  { id: 2, key: "about", url: "profile" },
  { id: 3, key: "portfolio", url: "portfolio" },
  { id: 4, key: "services", url: "services" },
  { id: 5, key: "contact", url: "contact" },
];

const copyrightYear = new Date().getFullYear();

const Footer = () => {
  const { t } = useTranslation();

  return (
    <div className="pt-20 md:pt-32 pb-8 content max-2xl:px-4">
      {/* Top section: logo + social */}
      <div className="flex flex-col items-center gap-6 mb-10">
        <Link
          to="introduction"
          smooth={true}
          duration={900}
          className="flex items-center cursor-pointer border-0"
        >
          <img src={logo} className="h-10 sm:h-14 rounded-2xl" alt="logo" />
          <p className="text-2xl sm:text-[32px] my-auto ms-3 font-semibold text-neutral-200">
            {t("footer.brand")}
          </p>
        </Link>

        {/* Social Media Icons */}
        <div className="flex gap-2">
          <SocialMedia variant="footer" />
        </div>
      </div>

      {/* Navigation links */}
      <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 mb-10">
        {navItems.map((item) => (
          <Link
            key={item.id}
            to={item.url}
            smooth={true}
            duration={900}
            offset={-140}
            className="group relative text-sm sm:text-base text-neutral-400 hover:text-white cursor-pointer transition-colors duration-300"
          >
            {t(`footer.nav.${item.key}`)}
            <span className="absolute left-0 -bottom-0.5 h-0.5 w-full bg-white scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
          </Link>
        ))}
      </nav>

      {/* Divider */}
      <div className="w-full h-px bg-neutral-700 mb-6" />

      {/* Copyright */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-2 text-neutral-500 text-xs sm:text-sm">
        <p>{t("footer.copyright", { year: copyrightYear })}</p>
        <p>
          {t("footer.developedBy")}{" "}
          <a
            href="https://github.com/ndourmouhammad"
            className="text-neutral-300 hover:text-white font-medium transition-colors duration-300"
            target="_blank"
            rel="noreferrer"
          >
            {t("footer.developerName")}
          </a>
        </p>
      </div>
    </div>
  );
};

export default Footer;
