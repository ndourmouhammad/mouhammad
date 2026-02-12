import person from "../../assets/images/mouha.png";
import "./introduction.css";
import InformationSummary from "./InformationSummary";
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
      className="flex max-lg:flex-col-reverse sm:justify-between pt-10 lg:pt-31.5 lg:mb-27.5 max-xl:gap-2 p-2 max-xxl:px-4"
      id="introduction"
    >
      <div className="w-full flex flex-col justify-between max-lg:text-center">
        <div className="pt-13 me-31.5 w-full lg:w-auto transition-all duration-500">
          <p className="text-3xl xxs:text-4xl sm:max-xl:text-5xl xl:text-6xl font-semibold w-full">
            {t("intro.hello")}
            <span className="text-nowrap shrink-0 inline-block w-full">
              {t("intro.name")}
            </span>
          </p>

          <p className="text-xs xxs:text-lg lg:text-[18px] my-6">
            <Trans
              i18nKey="intro.paragraph"
              components={{
                highlight: <span className="bg-highlight" />,
              }}
            />
          </p>

          <p className="flex gap-3 justify-center lg:justify-start">
            <a
              className="btn-primary btn btn-xs xxs:btn-lg text-white"
              href="mailto:ndourmouhammad15@gmail.com"
            >
              {t("intro.ctaSayHello")}
            </a>
            <a
              className="btn btn-xs xxs:btn-lg btn-outline"
              href="#portfolio"
            >
              {t("intro.ctaViewProjects")}
            </a>
          </p>
        </div>

        <div className="mx-auto lg:mx-0 relative">
          <div className="grid max-xxs:grid-flow-col grid-cols-3 w-fit mt-10 gap-1">
            {informationSummaryData.map((item) => (
              <InformationSummary key={item.id} item={item} />
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-134 w-full h-full max-lg:mx-auto aspect-[536/636] relative">
        <img
          className="shadow-2xl shadow-gray-200 w-full h-full absolute bottom-0 object-cover bg-white rounded-3xl"
          src={person}
          alt="Mouhammad Ndour"
        />
      </div>
    </div>
  );
};

export default Introduction;
