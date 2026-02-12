import { useState } from "react";
import { useTranslation } from "react-i18next";
import Projects from "./Projects";
import card1 from "../../assets/images/portfolio-images/logo-icone.svg";
import card2 from "../../assets/images/portfolio-images/gsmthienty.png";
import card4 from "../../assets/images/portfolio-images/sev.png";
import card7 from "../../assets/images/portfolio-images/card7.jpeg";
import card8 from "../../assets/images/portfolio-images/msb.jpeg";
import card9 from "../../assets/images/portfolio-images/cicd.jpeg";

// const projectData = [
//   {
//     id: 1,
//     image: card1,
//     tags: ["Frontend App", "Client Project"],
//     title: "Baobab Connect – Digital Agency Website",
//     description:
//       "Marketing website for a digital agency in Dakar, designed to clearly present services and make it easy for prospects to get in touch.",
//     link: "https://www.baobabconnectsn.site/",
//     technos:
//       "HTML5, CSS3, Bootstrap, PHPMailer, Git, GitHub, Hostinger (deployment)",
//     category: "Frontend App",
//   },
//   {
//     id: 2,
//     image: card2,
//     title: "Groupe Scolaire Mamadou Thienty Website",
//     description:
//       "Modern school website that helps parents and visitors quickly find programs, news and contact information.",
//     link: "https://www.gsmthienty.online/",
//     technos:
//       "Vue.js 3, TailwindCSS, Axios, EmailJS, Git, GitHub, Hostinger (deployment)",
//     category: "Frontend App",
//     tags: ["Frontend App", "Client Project"],
//   },
//   {
//     id: 4,
//     image: card4,
//     title: "Sénégal en Vue – UI/UX Design",
//     description:
//       "Product design for a tourism platform: user flows, screens and interactions focused on clarity and easy discovery of sites.",
//     link: "https://www.figma.com/proto/BxdItVpOWWYoMdahOfy2ma/...",
//     technos: "Miro, Figma (user journeys, wireframes, high‑fidelity UI)",
//     category: "UI/UX Design",
//   },
//   {
//     id: 5,
//     image: card4,
//     title: "Sénégal en Vue – API Backend",
//     description:
//       "REST API for the platform, handling authentication, data models and communication with the frontend.",
//     link: "https://github.com/ndourmouhammad/Senegal-en-vue",
//     technos: "Laravel, JWT, Insomnia, Swagger, Gmail, Git, GitHub",
//     category: "Backend API",
//     tags: ["Backend API"],
//   },
//   {
//     id: 7,
//     image: card7,
//     category: "Backend API",
//     tags: ["Backend API", "DevOps & CI/CD"],
//     title: "Calculator Backend – Spring Boot",
//     description:
//       "Backend service for a calculator application, exposing REST endpoints to handle arithmetic operations and business logic on the server side.",
//     link: "https://github.com/ndourmouhammad/calculator-backend-spring",
//     technos:
//       "Spring Boot, REST API design, Docker, Jenkins, SonarQube, Nexus, Git, GitHub (with CI/CD experimentation)",
//   },
//   {
//     id: 8,
//     image: card8,
//     category: "Desktop Application",
//     title: "Mini Banking System",
//     description:
//       "Educational mini banking system exploring core banking concepts like accounts, transactions and balances, with a focus on clean domain logic.",
//     link: "https://github.com/ndourmouhammad/mini-systeme-bancaire",
//     technos:
//       "Java, JavaFX, JPA/Hibernate, PostgreSQL, SceneBuilder, Git, GitHub",
//     tags: ["Desktop Application"],
//   },
//   {
//     id: 9,
//     image: card9,
//     category: "DevOps & CI/CD",
//     title: "CI/CD Pipeline on AWS",
//     description:
//       "Experimentation project to automate build and deployment steps with a CI/CD pipeline, to better understand how code goes from commit to production.",
//     link: "https://github.com/ndourmouhammad/cicdaws",
//     technos:
//       "Django, CI/CD concepts, pipeline configuration, AWS services (learning project)",
//     tags: ["DevOps & CI/CD"],
//   },
// ];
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
    image: card4,
    link: "https://github.com/ndourmouhammad/Senegal-en-vue",
    category: "Backend API",
    tags: ["Backend API"],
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
      className="content mt-10 md:mt-15 xl:mt-25 mb-10 md:mb-25 max-xxl:p-2"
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
