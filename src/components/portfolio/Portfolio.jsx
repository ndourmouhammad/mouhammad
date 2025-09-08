import Projects from "./Projects";
import card1 from "../../assets/images/portfolio-images/logo-icone.svg";
import card2 from "../../assets/images/portfolio-images/gsmthienty.png";
import card3 from "../../assets/images/portfolio-images/terrain-explorer.jpg";
import card4 from "../../assets/images/portfolio-images/sev.png";
// import card5 from "../../assets/images/portfolio-images/card-5.png";
// import card6 from "../../assets/images/portfolio-images/card-6.png";

const projectData = [
  {
    id: 1,
    image: card1,
    category: "WEB DEVELOPPEMENT",
    title: "Baobab connect IT agency website",
    description:
      "Developed a responsive IT agency website with a focus on user experience and modern design principles and so on.",
    link: "https://www.baobabconnectsn.site/",
    technos: "HTML5, CSS3, Bootstrap, PHPMailer, Git, Github and Hostinger for deployment"
  },
  {
    id: 2,
    image: card2,
    category: "WBE DEVELOPPEMENT",
    title: "Mamadou Thienty school group website",
    description:
      "Created a dynamic website for Mamadou Thienty school group, incorporating features for easy navigation and information access and so on.",
    link: "https://www.gsmthienty.online/",
    technos: "Vue.js3, TailwindCSS, Axios, EmailJS, Git, Github and Hostinger for deployment"
  },
  {
    id: 3,
    image: card3,
    category: "WEB DEVELOPPEMENT",
    title: "Teranga Explorer Website",
    description:
      "Created a travel and tourism showcase website highlighting services, destinations, and experiences to engage visitors and provide essential information.",
    link: "https://terangaexplorer.vercel.app/",
    technos: "Angular, TailwindCSS, EmailJS, Git, Github and Vercel for deployment"
  },
  {
    id: 4,
    image: card4,
    category: "UI-UX DESIGN",
    title: "Senegal en vue design",
    description:
      "Crafted a visually appealing and user-friendly design for a tourism platform, focusing on intuitive navigation and engaging content presentation.",
    link: "https://www.figma.com/proto/BxdItVpOWWYoMdahOfy2ma/Mise-en-place-d%E2%80%99une-plateforme-de-promotion-des-sites-touristiques-au-S%C3%A9n%C3%A9gal---S%C3%A9n%C3%A9gal-en-vue?node-id=68-466&t=Crz1yhIGMff7k5PS-1&scaling=min-zoom&content-scaling=fixed&page-id=1%3A4&starting-point-node-id=68%3A466&show-proto-sidebar=1",
    technos: "Miro and Figma"
  },
  {
    id: 5,
    image: card4,
    category: "WEB DEVELOPPEMENT",
    title: "Senegal en vue backend",
    description:
      "Developed a robust backend system for a tourism platform, ensuring efficient data management and seamless integration with the frontend design and so on.",
    link: "https://github.com/ndourmouhammad/Senegal-en-vue",
    technos: "Laravel, JWT, Insomnia, Swagger, Gmail, Git and Github"
  },
  {
    id: 6,
    image: card4,
    category: "WEB DEVELOPPEMENT",
    title: "Senegal en vue frontend",
    description:
      "Built a responsive frontend for a tourism platform, focusing on user experience and visual appeal to effectively showcase travel destinations and services and so on.",
    link: "https://github.com/ndourmouhammad/Senegal-en-vue-frontend",
    technos: "Vue.js3, Bootstrap, Axios, Git and Github"
  },
];

const Portfolio = () => {
  return (
    <div
      className="content mt-10 md:mt-15 xl:mt-25 mb-10 md:mb-25 max-xxl:p-2"
      id="portfolio"
    >
      <div className="xl:mb-17.5 mb-5">
        <div className="max-sm:px-2 text-center mx-auto max-w-144.25">
          <p className="section-title ">Portfolio</p>
          <p className="font-normal text-[18px] max-sm:text-[14px] pt-6 text-gray-400">
            Here's a selection of my recent work, showcasing my skills in
            creating user-centric and visually appealing interfaces.
          </p>
        </div>
      </div>
      <div className="mx-auto flex justify-center">
        <div className="grid xl:grid-cols-3 md:grid-cols-2 gap-6">

          {projectData.map((data, index) => (
            <Projects data={data} key={index} />
          ))}
        </div>
      </div>
      <div className="text-center">
        <a
          href="https://github.com/ndourmouhammad"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary py-3 px-6 mt-12.5 text-center text-[16px] font-semibold"
        >
          More Project
        </a>
      </div>
    </div>
  );
};

export default Portfolio;
