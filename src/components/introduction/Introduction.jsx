import "./introduction.css";
import InformationSummary from "./InformationSummary";
import SocialMedia from "../common/socialMedia/SocialMedia";
import { useTranslation, Trans } from "react-i18next";

const Introduction = () => {
  const { t } = useTranslation();

  const informationSummaryData = [
    {
      id: 1,
      title: t("intro.stats.experienceTitle"),
      description: t("intro.stats.experienceValue"),
    },
    {
      id: 2,
      title: t("intro.stats.projectsTitle"),
      description: t("intro.stats.projectsValue"),
    },
    {
      id: 3,
      title: t("intro.stats.clientsTitle"),
      description: t("intro.stats.clientsValue"),
    },
  ];

  return (
    <div
      className="flex flex-col items-center text-center pt-16 md:pt-24 lg:pt-32 pb-10 px-4 max-xxl:px-4"
      id="introduction"
    >
      {/* Heading */}
      <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold leading-tight">
        {t("intro.hello")}
        <span className="block text-picto-primary mt-2">
          {t("intro.name")}
        </span>
      </h1>

      {/* Description */}
      <p className="max-w-2xl text-sm sm:text-base md:text-lg text-gray-600 mt-6 leading-relaxed">
        <Trans
          i18nKey="intro.paragraph"
          components={{
            highlight: <span className="bg-highlight" />,
          }}
        />
      </p>

      {/* CTA Buttons */}
      <div className="flex flex-wrap gap-3 justify-center mt-8">
        <a
          className="btn btn-lg btn-primary text-white"
          href="mailto:ndourmouhammad15@gmail.com"
        >
          {t("intro.ctaSayHello")}
        </a>
        <a
          className="btn btn-lg btn-outline hover:border-picto-primary hover:text-picto-primary"
          href="#portfolio"
        >
          {t("intro.ctaViewProjects")}
        </a>
      </div>

      {/* Social Media */}
      <div className="flex gap-1 mt-8">
        <SocialMedia />
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 w-full max-w-lg mt-12 gap-3">
        {informationSummaryData.map((item) => (
          <InformationSummary key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
};

export default Introduction;
