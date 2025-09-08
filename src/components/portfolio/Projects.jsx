import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const Projects = ({ data }) => {
  return (
    <div className="max-w-106 rounded-lg outline-[#FFFFFF] hover:shadow-2xl duration-300 transition-all shadow-gray-300 border border-gray-200 flex flex-col h-full">
      {/* Conteneur d'image avec hauteur fixe */}
      <div className="h-80 overflow-hidden">
        <img 
          src={data?.image} 
          alt={`${data?.title} image`} 
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-4 xs:p-8 flex flex-col flex-grow">
        <p className="text-gray-400 text-xs font-medium">{data?.category}</p>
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
          className="text-gray-600 text-xs xxs:text-[14px] text-wrap flex-grow"
        >
          <span className="text-gray-900 font-semibold">Technologies and Tools</span> : {data?.technos}
        </p>
        <a
          href={data?.link}
          target="_blank"
          rel="noopener noreferrer"
          className="btn hover:border-picto-primary hover:text-picto-primary bg-white text-sm xs:text-[16px] font-semibold hover:gap-3 xs:hover:gap-4 transition-all duration-300 mt-5 xs:py-5.75 px-6 max-sm:w-full inline-flex items-center justify-center"
        >
          View Project
          <span className="ms-1 xs:ms-3">
            <FontAwesomeIcon icon={faArrowRight} size="l" className="" />
          </span>
        </a>
      </div>
    </div>
  );
};

export default Projects;