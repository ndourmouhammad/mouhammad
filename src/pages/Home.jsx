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
import "../../index.css";

const Home = () => {
  return (
    <div className="relative">
      {/* 1. L'ACCROCHE : Qui es-tu et quelle est ta valeur ? */}

      <div className="relative flex flex-col gap-20"> {/* Ajoute un gap pour forcer l'espacement */}
        <div className="introduction-profile-background w-full">
          <div className="content">
            <Introduction />
            <Profile />
          </div>
        </div>

        <div className="bg-soft-white py-20"> {/* Utilise py (padding vertical) pour aérer */}
          <Skills />
        </div>
      </div>

      {/* 3. L'IMPACT : Tes projets (Le plus important pour un recruteur) */}
      <Portfolio />

      {/* 4. LA LÉGITIMITÉ : Ton parcours professionnel */}
      <Experience />

      {/* 5. LE CURSUS : Tes diplômes et certifications */}
      <Education />

      {/* 6. LA MÉTHODOLOGIE : Comment tu travailles (UI/UX mindset) */}
      <div className="bg-soft-white pt-30">
        <WorkProcess />
      </div>

      {/* 7. L'EXPERTISE : Ce que tu proposes concrètement */}
      <div className="bg-soft-white">
        <Profession />
      </div>

      {/* 8. L'APPEL À L'ACTION : Convertir la visite en contact */}
      <div className="bg-gray-900">
        <WorkTogether />
      </div>
      <Contact />
    </div>
  );
};

export default Home;
