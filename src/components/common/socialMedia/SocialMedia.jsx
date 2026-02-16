import {
  faGithub,
  faXTwitter,
  faInstagram,
  faLinkedin,
  faWhatsapp,
} from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const socialIcons = [
  { icon: faGithub, link: "https://github.com/ndourmouhammad/" },
  { icon: faInstagram, link: "https://www.instagram.com/mouhammad_0008/" },
  { icon: faLinkedin, link: "https://www.linkedin.com/in/mouhammad-ndour-20aa0120b/" },
  { icon: faXTwitter, link: "https://x.com/mouhammad_0150" },
  { icon: faWhatsapp, link: "https://wa.me/+221781033501" },
];

const SocialMedia = ({ variant = "default" }) => {
  const isFooter = variant === "footer";

  return socialIcons.map((item, index) => (
    <a
      href={item.link}
      target="_blank"
      rel="noopener noreferrer"
      className={
        isFooter
          ? "text-neutral-400 hover:text-white p-2 transition-colors duration-300"
          : "text-picto-primary hover:bg-picto-primary p-2 pt-3 xs:p-2.5 xs:pt-3.75 sm:pt-4 md:pt-5 sm:p-3 md:p-3.75 hover:text-white rounded-md"
      }
      key={index}
    >
      <FontAwesomeIcon
        icon={item.icon}
        className={isFooter ? "text-lg w-5 aspect-square" : "text-xl w-4.5 aspect-square"}
      />
    </a>
  ));
};

export default SocialMedia;
