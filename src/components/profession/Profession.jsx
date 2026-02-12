import Roles from "./Roles";

const rolesData = [
  {
    id: 1,
    title: "User Experience (UX)",
    description:
      "I design clear user journeys and structures, based on real needs and constraints, so that people can easily understand where they are and what to do next.",
  },
  {
    id: 2,
    title: "User Interface (UI)",
    description:
      "I craft modern and consistent interfaces with attention to layout, spacing, color and typography, to make products feel both professional and friendly.",
  },
  {
    id: 3,
    title: "Web Development",
    description:
      "I build responsive web applications from frontend to backend APIs, focusing on clean code, good practices and maintainable architectures.",
  },
];


const Profession = () => {
  return (
    <div
      className="content grid md:grid-cols-2 max-xxl:px-4 xxl:px-2 py-10 md:py-15 lg:py-37.5"
      id="services"
    >
      <div className="flex flex-col justify-between h-fit md:pe-8 lg:pe-35.75 max-md:text-center my-auto">
        <p className="section-title max-md:text-center">What I do?</p>
        <div className="mt-6 text-[14px]">
          <p className="text-xs sm:text-lg font-normal text-gray-400 mb-4">
            I work on both the design and the development side: from UX and UI to
            implementing the frontend and backend of web applications.
          </p>
          <p className="text-xs sm:text-lg font-normal text-gray-400">
            I’m also growing my skills in Spring Boot, React and DevOps practices to
            deliver projects that are not only usable, but also reliable and ready to scale.
          </p>
        </div>

        <a
          href="mailto:ndourmouhammad15@gmail.com"
          className="mt-5 md:mt-12.5 btn btn-primary text-white w-fit md:py-3 md:px-6 text-[12px] sm:text-[16px] font-semibold max-md:mx-auto max-md:mb-5"
        >
          Say Hello!
        </a>
      </div>
      <div className="">
        {rolesData.map((role, index) => (
          <Roles role={role} key={index} />
        ))}
      </div>
    </div>
  );
};

export default Profession;
