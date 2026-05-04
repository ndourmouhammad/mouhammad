import { useState } from "react";
import { useTranslation } from "react-i18next";
import Projects from "./Projects";
import card1 from "../../assets/images/portfolio-images/logo-icone.svg";
import card2 from "../../assets/images/portfolio-images/gsmthienty.png";
import card4 from "../../assets/images/portfolio-images/sev.png";
import card5 from "../../assets/images/portfolio-images/Logo.png";
import card7 from "../../assets/images/portfolio-images/card7.jpeg";
import card8 from "../../assets/images/portfolio-images/msb.jpeg";
import card9 from "../../assets/images/portfolio-images/cicd.jpeg";
import card10 from "../../assets/images/portfolio-images/cicd-aws.png";
import card11 from "../../assets/images/portfolio-images/jchat.png";

const baseProjects = [
  {
    id: 1,
    image: card1,
    tags: ["Frontend App", "Client Project"],
    link: "https://www.baobabconnectsn.site/",
    category: "Frontend App",
  },
  {
    id: 2,
    image: card2,
    tags: ["Frontend App", "Client Project"],
    link: "https://www.gsmthienty.online/",
    category: "Frontend App",
  },
  {
    id: 4,
    image: card4,
    link: "https://www.figma.com/proto/BxdItVpOWWYoMdahOfy2ma/...",
    category: "UI/UX Design",
  },
  {
    id: 5,
    image: card5,
    link: "https://kaay-entreprendre.vercel.app/",
    category: "Full Stack",
    tags: ["Frontend App", "Backend API", "DevOps & AWS"],
  },
  {
    id: 7,
    image: card7,
    link: "https://github.com/ndourmouhammad/calculator-backend-spring",
    category: "Backend API",
    tags: ["Backend API", "DevOps & CI/CD"],
  },
  {
    id: 8,
    image: card8,
    link: "https://github.com/ndourmouhammad/mini-systeme-bancaire",
    category: "Desktop Application",
    tags: ["Desktop Application"],
  },
  {
    id: 9,
    image: card9,
    link: "https://github.com/ndourmouhammad/cicdaws",
    category: "DevOps & CI/CD",
    tags: ["DevOps & CI/CD"],
  },
  {
    id: 10,
    image: card10,
    link: "https://github.com/ndourmouhammad/CI-CD-Pipeline-AWS-Cloud-Infrastructure.git",
    category: "DevOps & CI/CD",
    tags: ["DevOps & CI/CD"],
  },
  {
    id: 11,
    image: card11,
    link: "https://github.com/ndourmouhammad/J-Chat.git",
    category: "Desktop Application",
    tags: ["Desktop Application"],
  }
];

const technicalCategories = [
  "All",
  "UI/UX Design",
  "Backend API",
  "Frontend App",
  "Desktop Application",
  "DevOps & CI/CD",
];

const Portfolio = () => {
  const { t } = useTranslation();
  const [activeCategory, setActiveCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const projectsPerPage = 6;

  // récupère les textes des projets dans la langue courante
  const translatedProjects = t("portfolio.projects", {
    returnObjects: true,
  });

  // fusionne baseProjects (technique) + traductions (texte) par id
  const projectData = baseProjects.map((project) => {
    const translated = translatedProjects.find((p) => p.id === project.id) || {};
    return {
      ...project,
      ...translated,
    };
  });

  const filteredProjects =
    activeCategory === "All"
      ? projectData
      : projectData.filter((p) => p.category === activeCategory);

  const totalProjects = filteredProjects.length;
  const totalPages = Math.ceil(totalProjects / projectsPerPage);

  const indexOfLast = currentPage * projectsPerPage;
  const indexOfFirst = indexOfLast - projectsPerPage;
  const currentProjects = filteredProjects.slice(indexOfFirst, indexOfLast);

  const handleChangeCategory = (cat) => {
    setActiveCategory(cat);
    setCurrentPage(1);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const getCategoryLabel = (cat) => {
    switch (cat) {
      case "All":
        return t("portfolio.filters.all");
      case "UI/UX Design":
        return t("portfolio.filters.uiux");
      case "Backend API":
        return t("portfolio.filters.backend");
      case "Frontend App":
        return t("portfolio.filters.frontend");
      case "Desktop Application":
        return t("portfolio.filters.desktop");
      case "DevOps & CI/CD":
        return t("portfolio.filters.devops");
      default:
        return cat;
    }
  };

  return (
    <div
      className="content py-16 md:py-20 max-xxl:px-4"
      id="portfolio"
    >
      <div className="xl:mb-17.5 mb-5">
        <div className="max-sm:px-2 text-center mx-auto max-w-144.25">
          <p className="section-title">{t("portfolio.sectionTitle")}</p>
          <p className="font-normal text-[18px] max-sm:text-[14px] pt-6 text-gray-400">
            {t("portfolio.sectionDescription")}
          </p>
        </div>
      </div>

      {/* Filtres */}
      <div className="flex flex-wrap justify-center gap-3 mb-8 mt-6">
        {technicalCategories.map((cat) => (
          <button
            key={cat}
            onClick={() => handleChangeCategory(cat)}
            className={`px-4 py-2 rounded-full text-sm border transition-all ${
              activeCategory === cat
                ? "bg-picto-primary text-white border-picto-primary"
                : "bg-white text-gray-600 border-gray-200 hover:border-picto-primary hover:text-picto-primary"
            }`}
          >
            {getCategoryLabel(cat)}
          </button>
        ))}
      </div>

      {/* Grille projets paginée */}
      <div className="mx-auto flex justify-center">
        <div className="grid xl:grid-cols-3 md:grid-cols-2 gap-6">
          {currentProjects.map((data) => (
            <Projects data={data} key={data.id} />
          ))}
        </div>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 mt-10">
          <button
            onClick={() => currentPage > 1 && handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className={`px-3 py-2 rounded-md text-sm border ${
              currentPage === 1
                ? "text-gray-400 border-gray-200 cursor-not-allowed"
                : "text-gray-700 border-gray-300 hover:border-picto-primary hover:text-picto-primary"
            }`}
          >
            {t("portfolio.pagination.prev")}
          </button>

          {Array.from({ length: totalPages }, (_, index) => {
            const page = index + 1;
            return (
              <button
                key={page}
                onClick={() => handlePageChange(page)}
                className={`px-3 py-2 rounded-md text-sm border ${
                  currentPage === page
                    ? "bg-picto-primary text-white border-picto-primary"
                    : "bg-white text-gray-700 border-gray-300 hover:border-picto-primary hover:text-picto-primary"
                }`}
              >
                {page}
              </button>
            );
          })}

          <button
            onClick={() =>
              currentPage < totalPages && handlePageChange(currentPage + 1)
            }
            disabled={currentPage === totalPages}
            className={`px-3 py-2 rounded-md text-sm border ${
              currentPage === totalPages
                ? "text-gray-400 border-gray-200 cursor-not-allowed"
                : "text-gray-700 border-gray-300 hover:border-picto-primary hover:text-picto-primary"
            }`}
          >
            {t("portfolio.pagination.next")}
          </button>
        </div>
      )}

      {/* Lien GitHub */}
      <div className="text-center">
        <a
          href="https://github.com/ndourmouhammad"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary py-3 px-6 mt-12.5 text-center text-[16px] font-semibold"
        >
          {t("portfolio.viewMoreGithub")}
        </a>
      </div>
    </div>
  );
};

export default Portfolio;
