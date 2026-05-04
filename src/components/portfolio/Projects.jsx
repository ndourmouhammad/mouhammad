import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useTranslation } from "react-i18next";

const getTagClasses = (tag) => {
  if (tag === "Frontend App") return "bg-blue-100 text-blue-700";
  if (tag === "Backend API") return "bg-purple-100 text-purple-700";
  if (tag === "UI/UX Design") return "bg-pink-100 text-pink-700";
  if (tag === "Full Stack") return "bg-orange-100 text-orange-700";
  if (tag === "Desktop Application") return "bg-amber-100 text-amber-700";
  if (tag === "DevOps & CI/CD") return "bg-green-100 text-green-700";
  if (tag === "Client Project") return "bg-slate-100 text-slate-700";
  if (tag === "Full Stack") return "bg-orange-100 text-orange-700";
  return "bg-gray-100 text-gray-600";
};

const Projects = ({ data }) => {
  const { t } = useTranslation();

  return (
    <div className="max-w-106 rounded-lg outline-[#FFFFFF] hover:shadow-2xl duration-300 transition-all shadow-gray-300 border border-gray-200 flex flex-col h-full">
      <div className="h-60 overflow-hidden">
        <img
          src={data?.image}
          alt={`${data?.title} image`}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="p-4 xs:p-6 flex flex-col flex-grow">
        {/* Badges */}
        <div className="flex flex-wrap gap-2 mb-2">
          {(data?.tags || [data?.category]).map((tag) => (
            <span
              key={tag}
              className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getTagClasses(
                tag
              )}`}
            >
              {tag}
            </span>
          ))}
        </div>

        <p className="text-gray-900 text-md xxs:text-lg font-semibold pt-1 mb-3">
          {data?.title}
        </p>

        <p
          style={{ lineHeight: "20px", letterSpacing: "0%" }}
          className="text-gray-600 text-xs xxs:text-[14px] text-wrap flex-grow"
        >
          {data?.description}
        </p>

        <p
          style={{ lineHeight: "20px", letterSpacing: "0%" }}
          className="text-gray-600 text-xs xxs:text-[14px] text-wrap mt-2"
        >
          <span className="text-gray-900 font-semibold">
            {t("projectCard.technosLabel")}
          </span>
          : {data?.technos}
        </p>

        <a
          href={data?.link}
          target="_blank"
          rel="noopener noreferrer"
          className="btn hover:border-picto-primary hover:text-picto-primary bg-white text-sm xs:text-[16px] font-semibold hover:gap-3 xs:hover:gap-4 transition-all duration-300 mt-5 xs:py-5.75 px-6 max-sm:w-full inline-flex items-center justify-center"
        >
          {t("projectCard.viewProject")}
          <span className="ms-1 xs:ms-3">
            <FontAwesomeIcon icon={faArrowRight} size="l" />
          </span>
        </a>
      </div>
    </div>
  );
};

export default Projects;
