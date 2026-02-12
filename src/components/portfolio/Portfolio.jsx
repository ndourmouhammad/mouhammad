import { useState } from "react";
import Projects from "./Projects";
import card1 from "../../assets/images/portfolio-images/logo-icone.svg";
import card2 from "../../assets/images/portfolio-images/gsmthienty.png";
import card4 from "../../assets/images/portfolio-images/sev.png";
import card7 from "../../assets/images/portfolio-images/card7.jpeg";
import card8 from "../../assets/images/portfolio-images/msb.jpeg";
import card9 from "../../assets/images/portfolio-images/cicd.jpeg";

const projectData = [
  {
    id: 1,
    image: card1,
    tags: ["Frontend App", "Client Project"],
    title: "Baobab Connect – Digital Agency Website",
    description:
      "Marketing website for a digital agency in Dakar, designed to clearly present services and make it easy for prospects to get in touch.",
    link: "https://www.baobabconnectsn.site/",
    technos: "HTML5, CSS3, Bootstrap, PHPMailer, Git, GitHub, Hostinger (deployment)",
    category: "Frontend App", // avant: Client Project
  },
  {
    id: 2,
    image: card2,
    title: "Groupe Scolaire Mamadou Thienty Website",
    description:
      "Modern school website that helps parents and visitors quickly find programs, news and contact information.",
    link: "https://www.gsmthienty.online/",
    technos: "Vue.js 3, TailwindCSS, Axios, EmailJS, Git, GitHub, Hostinger (deployment)",
    category: "Frontend App", // avant: Client Project
    tags: ["Frontend App", "Client Project"],
  },
  // {
  //   id: 3,
  //   image: card3,
  //   tags: ["Frontend App", "Client Project"],
  //   title: "Teranga Explorer – Travel & Tourism",
  //   description:
  //     "Showcase website for tourism and travel experiences in Senegal, highlighting destinations and services with clear sections.",
  //   link: "https://terangaexplorer.vercel.app/",
  //   technos: "Angular, TailwindCSS, EmailJS, Git, GitHub, Vercel (deployment)",
  //   category: "Frontend App", // avant: Tourism Platform
  // },
  {
    id: 4,
    image: card4,
    title: "Sénégal en Vue – UI/UX Design",
    description:
      "Product design for a tourism platform: user flows, screens and interactions focused on clarity and easy discovery of sites.",
    link: "https://www.figma.com/proto/BxdItVpOWWYoMdahOfy2ma/...",
    technos: "Miro, Figma (user journeys, wireframes, high‑fidelity UI)",
    category: "UI/UX Design",
  },
  {
    id: 5,
    image: card4,
    title: "Sénégal en Vue – API Backend",
    description:
      "REST API for the platform, handling authentication, data models and communication with the frontend.",
    link: "https://github.com/ndourmouhammad/Senegal-en-vue",
    technos: "Laravel, JWT, Insomnia, Swagger, Gmail, Git, GitHub",
    category: "Backend API",
    tags: ["Backend API"],
  },
  // {
  //   id: 6,
  //   image: card4,
  //   title: "Sénégal en Vue – Frontend Web App",
  //   description:
  //     "Frontend foundation of the platform, connecting UI screens with the API and preparing components for real tourism data.",
  //   link: "https://github.com/ndourmouhammad/Senegal-en-vue-frontend",
  //   technos: "Vue.js 3, Bootstrap, Axios, Git, GitHub",
  //   category: "Frontend App",
  //   tags: ["Frontend App"],
  // },
  {
    id: 7,
    image: card7,
    category: "Backend API", // utilisé pour le filtre
    tags: ["Backend API", "DevOps & CI/CD"], // utilisé pour les badges
  title: "Calculator Backend – Spring Boot",
  description:
    "Backend service for a calculator application, exposing REST endpoints to handle arithmetic operations and business logic on the server side.",
  link: "https://github.com/ndourmouhammad/calculator-backend-spring",
  technos:
    "Spring Boot, REST API design, Docker, Jenkins, SonarQube, Nexus, Git, GitHub (with CI/CD experimentation)",
},
{
    id: 8,
    image: card8,
    category: "Desktop Application", // avant: Java Desktop Application
    title: "Mini Banking System",
    description:
      "Educational mini banking system exploring core banking concepts like accounts, transactions and balances, with a focus on clean domain logic.",
    link: "https://github.com/ndourmouhammad/mini-systeme-bancaire",
    technos: "Java, JavaFX, JPA/Hibernate, PostgreSQL, SceneBuilder, Git, GitHub",
    tags: ["Desktop Application"],
  }
,
  // {
  //   id: 9,
  //   image: card9,
  //   category: "DevOps & CI/CD",
  //   title: "CI/CD Pipeline on AWS",
  //   description:
  //     "Experimentation project to automate build and deployment steps with a CI/CD pipeline, to better understand how code goes from commit to production.",
  //   link: "https://github.com/ndourmouhammad/cicdaws",
  //   technos: "Django, CI/CD concepts, pipeline configuration, AWS services (learning project)",
  //   tags: ["DevOps & CI/CD"],
  // },
];


const categories = [
  "All",
  "UI/UX Design",
  "Backend API",
  "Frontend App",
  "Desktop Application",
  "DevOps & CI/CD",
];

const Portfolio = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const projectsPerPage = 6;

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
    setCurrentPage(1); // reset page quand on change de filtre
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    // window.scrollTo({ top: 0, behavior: "smooth" }); 
  };

  return (
    <div
      className="content mt-10 md:mt-15 xl:mt-25 mb-10 md:mb-25 max-xxl:p-2"
      id="portfolio"
    >
      <div className="xl:mb-17.5 mb-5">
        <div className="max-sm:px-2 text-center mx-auto max-w-144.25">
          <p className="section-title">Portfolio</p>
          <p className="font-normal text-[18px] max-sm:text-[14px] pt-6 text-gray-400">
            Here is a selection of client projects and personal initiatives where I worked
            on real needs: school websites, tourism platforms, internal tools and DevOps experiments.
            Each project reflects my focus on clarity, user experience and reliable code.
          </p>
        </div>
      </div>

      {/* Filtres */}
      <div className="flex flex-wrap justify-center gap-3 mb-8 mt-6">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => handleChangeCategory(cat)}
            className={`px-4 py-2 rounded-full text-sm border transition-all ${
              activeCategory === cat
                ? "bg-picto-primary text-white border-picto-primary"
                : "bg-white text-gray-600 border-gray-200 hover:border-picto-primary hover:text-picto-primary"
            }`}
          >
            {cat}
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
            Prev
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
            Next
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
          View more on GitHub
        </a>
      </div>
    </div>
  );
};

export default Portfolio;
