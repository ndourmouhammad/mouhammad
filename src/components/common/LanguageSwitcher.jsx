import { useTranslation } from "react-i18next";

const LanguageSwitcher = () => {
  const { i18n } = useTranslation();

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={() => changeLanguage("fr")}
        className={`text-xs px-2 py-1 rounded ${
          i18n.language === "fr"
            ? "bg-picto-primary text-white"
            : "text-soft-dark hover:text-picto-primary"
        }`}
      >
        FR
      </button>
      <button
        onClick={() => changeLanguage("en")}
        className={`text-xs px-2 py-1 rounded ${
          i18n.language === "en"
            ? "bg-picto-primary text-white"
            : "text-soft-dark hover:text-picto-primary"
        }`}
      >
        EN
      </button>
    </div>
  );
};

export default LanguageSwitcher;
