import isiLogo from "../../assets/images/education/isi.jpg";
import simplonLogo from "../../assets/images/education/simplon.webp";
import isepLogo from "../../assets/images/education/isep.png";
import { useTranslation } from "react-i18next";

const baseEducation = [
  { id: 1, image: isiLogo },
  { id: 2, image: simplonLogo },
  { id: 3, image: isepLogo },
];

const Education = () => {
  const { t } = useTranslation();

  const translatedEducation = t("education.items", { returnObjects: true });

  const educationData = baseEducation.map((item) => {
    const translated =
      translatedEducation.find((edu) => edu.id === item.id) || {};
    return { ...item, ...translated };
  });

  return (
    <div className="bg-soft-white">
      <div
        className="content py-10 md:py-15 lg:py-20 max-xxl:px-4 xxl:px-2"
        id="education"
      >
        <div className="max-w-144.25 mx-auto text-center mb-10">
          <p className="section-title">{t("education.sectionTitle")}</p>
          <p className="font-normal text-[14px] sm:text-[16px] pt-4 text-soft-dark">
            {t("education.sectionDescription")}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {educationData.map((edu) => (
            <div
              key={edu.id}
              className="bg-white rounded-2xl border border-gray-100 shadow-[0px_0px_40px_rgba(0,0,0,0.03)] p-5 flex flex-col gap-3"
            >
              <div className="flex items-center gap-3">
                {edu.image && (
                  <img
                    src={edu.image}
                    alt={`${edu.school} logo`}
                    className="w-10 h-10 object-contain rounded-md bg-soft-white"
                  />
                )}
                <div>
                  <p className="text-sm sm:text-base font-semibold text-gray-900">
                    {edu.school}
                  </p>
                  <p className="text-xs sm:text-sm text-soft-dark">
                    {edu.location}
                  </p>
                </div>
              </div>

              <div className="mt-2">
                <p className="text-xs sm:text-sm font-medium text-gray-800">
                  {edu.degree}
                </p>
                <p className="text-[11px] sm:text-xs text-soft-dark">
                  {edu.period}
                </p>
              </div>

              <p className="text-[11px] sm:text-xs text-gray-600 mt-2">
                {edu.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Education;
