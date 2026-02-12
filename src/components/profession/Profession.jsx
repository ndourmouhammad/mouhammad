import Roles from "./Roles";
import { useTranslation } from "react-i18next";

const baseRoles = [
  { id: 1 },
  { id: 2 },
  { id: 3 },
];

const Profession = () => {
  const { t } = useTranslation();

  const translatedRoles = t("profession.roles", { returnObjects: true });

  const rolesData = baseRoles.map((base) => {
    const translated = translatedRoles.find((r) => r.id === base.id) || {};
    return { ...base, ...translated };
  });

  return (
    <div
      className="content grid md:grid-cols-2 max-xxl:px-4 xxl:px-2 py-10 md:py-15 lg:py-37.5"
      id="services"
    >
      <div className="flex flex-col justify-between h-fit md:pe-8 lg:pe-35.75 max-md:text-center my-auto">
        <p className="section-title max-md:text-center">
          {t("profession.sectionTitle")}
        </p>
        <div className="mt-6 text-[14px]">
          <p className="text-xs sm:text-lg font-normal text-gray-400 mb-4">
            {t("profession.paragraph1")}
          </p>
          <p className="text-xs sm:text-lg font-normal text-gray-400">
            {t("profession.paragraph2")}
          </p>
        </div>

        <a
          href="mailto:ndourmouhammad15@gmail.com"
          className="mt-5 md:mt-12.5 btn btn-primary text-white w-fit md:py-3 md:px-6 text-[12px] sm:text-[16px] font-semibold max-md:mx-auto max-md:mb-5"
        >
          {t("profession.cta")}
        </a>
      </div>
      <div>
        {rolesData.map((role) => (
          <Roles role={role} key={role.id} />
        ))}
      </div>
    </div>
  );
};

export default Profession;
