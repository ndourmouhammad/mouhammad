import baobabLogo from "../../assets/images/portfolio-images/logo-icone.svg";
import codesriaLogo from "../../assets/images/experience/Logo-codesria.png";


const experiences = [
  {
    id: 1,
    role: "Full‑Stack Web Developer",
    company: "Baobab Connect",
    type: "Remote · Freelance",
    period: "Mar 2025 – Nov 2025",
    location: "Dakar, Senegal",
    bullets: [
      "Led the analysis and UX/UI design for a digital agency website and internal tools.",
      "Implemented REST APIs and database models, and integrated them with modern frontends.",
      "Helped align technical choices with business needs, from specifications to deployment.",
    ],
    tags: ["Frontend", "Backend", "APIs", "Client project"],
    logo: baobabLogo,
  },
  {
    id: 2,
    role: "Web Integrator",
    company: "CODESRIA",
    type: "On‑site · Contract",
    period: "Feb 2023 – Aug 2023",
    location: "Point E, Dakar",
    bullets: [
      "Maintained and improved existing websites for the organization.",
      "Worked on layout refinements, content updates and full page redesigns in CMS environments.",
      "Ensured that new pages remained consistent with the existing visual identity.",
    ],
    tags: ["Integration", "CMS", "Maintenance"],
    logo: codesriaLogo,
  },
];


const Experience = () => {
  return (
    <div className="bg-soft-white">
      <div
        className="content py-10 md:py-15 lg:py-20 max-xxl:px-4 xxl:px-2"
        id="experience"
      >
        <div className="max-w-144.25 mx-auto text-center mb-10">
          <p className="section-title">Experience</p>
          <p className="font-normal text-[14px] sm:text-[16px] pt-4 text-soft-dark">
            Some of the professional experiences where I applied my skills on real
            projects for organizations and clients.
          </p>
        </div>

        <div className="space-y-6">
          {experiences.map((exp) => (
            <div
              key={exp.id}
              className="bg-white rounded-2xl border border-gray-100 shadow-[0px_0px_40px_rgba(0,0,0,0.03)] p-5 md:p-6"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                <div className="flex items-center gap-3">
                  {exp.logo && (
                    <div className="w-9 h-9 rounded-md bg-picto-primary center">
                      <img
                        src={exp.logo}
                        alt={`${exp.company} logo`}
                        className="w-7 h-7 object-contain"
                      />
                    </div>
                  )}
                  <div>
                    <p className="text-sm sm:text-base font-semibold text-gray-900">
                      {exp.role}
                    </p>
                    <p className="text-xs sm:text-sm text-soft-dark">
                      {exp.company} · {exp.type}
                    </p>
                  </div>
                </div>

                <div className="text-xs sm:text-sm text-soft-dark text-left md:text-right">
                  <p>{exp.period}</p>
                  <p>{exp.location}</p>
                </div>
              </div>

              <ul className="mt-4 space-y-1.5 text-xs sm:text-sm text-gray-600">
                {exp.bullets.map((item, index) => (
                  <li key={index}>• {item}</li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 mt-4">
                {exp.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[11px] sm:text-xs px-3 py-1 rounded-full bg-soft-white text-gray-700 border border-gray-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Experience;

