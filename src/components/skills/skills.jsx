import { useTranslation } from "react-i18next";

const skillsData = [
  {
    category: "Frontend",
    items: ["Angular", "Vue.js", "JavaScript", "TailwindCSS", "Bootstrap"],
  },
  {
    category: "Backend",
    items: [
      "PHP / Laravel",
      "Node.js / Express",
      "Java (JPA / Hibernate)",
      "Python / Django",
    ],
  },
  {
    category: "Databases",
    items: ["MySQL", "PostgreSQL", "Oracle", "MongoDB", "Firebase", "Supabase"],
  },
  {
    category: "DevOps & Tools",
    items: [
      "Docker",
      "Git / GitHub",
      "CI/CD (Jenkins)",
      "Nexus",
      "SonarQube",
      "Figma",
      "Trello",
    ],
  },
  {
    category: "Currently learning",
    items: ["Spring Boot", "React", "DevOps practices on AWS", "C# / .NET", "Flutter"],
  },
  {
    category: "Languages",
    items: ["Technical English", "French", "Arabic"],
  },
];

const Skills = () => {
  const { t } = useTranslation();

  return (
    <div className="bg-soft-white">
      <div
        className="content py-10 md:py-15 lg:py-20 max-xxl:px-4 xxl:px-2"
        id="skills"
      >
        <div className="max-w-144.25 mx-auto text-center mb-10">
          <p className="section-title">{t("skills.sectionTitle")}</p>
          <p className="font-normal text-[14px] sm:text-[16px] pt-4 text-soft-dark">
            {t("skills.sectionDescription")}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillsData.map((group) => (
            <div
              key={group.category}
              className="bg-white rounded-2xl border border-gray-100 shadow-[0px_0px_40px_rgba(0,0,0,0.03)] p-5"
            >
              <p className="font-semibold text-gray-900 mb-3 text-sm sm:text-base">
                {group.category}
              </p>
              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="text-xs sm:text-[13px] px-3 py-1 rounded-full bg-soft-white text-gray-700 border border-gray-200"
                  >
                    {skill}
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

export default Skills;
