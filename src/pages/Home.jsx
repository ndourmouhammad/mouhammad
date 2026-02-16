import Introduction from "../components/introduction/Introduction";
import Profile from "../components/profile/Profile";
import WorkProcess from "../components/workProcess/WorkProcess";
import Portfolio from "../components/portfolio/Portfolio";
import WorkTogether from "../components/workTogether/WorkTogether";
import Profession from "../components/profession/Profession";
import Contact from "../components/contact/Contact";
import Skills from "../components/skills/skills";
import Experience from "../components/experience/Experience";
import Education from "../components/education/Education";

const Home = () => {
  return (
    <div className="relative">
      {/* Hero: Introduction + Profile */}
      <div className="introduction-profile-background w-full">
        <div className="content">
          <Introduction />
          <Profile />
        </div>
      </div>

      {/* Skills */}
      <Skills />

      {/* Portfolio */}
      <Portfolio />

      {/* Experience */}
      <Experience />

      {/* Education */}
      <Education />

      {/* Work Process */}
      <div className="bg-soft-white">
        <WorkProcess />
      </div>

      {/* Services */}
      <div className="bg-soft-white">
        <Profession />
      </div>

      {/* Call to Action */}
      <div className="bg-gray-900">
        <WorkTogether />
      </div>

      {/* Contact */}
      <Contact />
    </div>
  );
};

export default Home;
