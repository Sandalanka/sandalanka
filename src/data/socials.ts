import { SiGithub, SiInstagram, SiX } from "react-icons/si";
import { FaLinkedin as SiLinkedin } from "react-icons/fa";
import { config } from "./config";

export const SOCIALS = [
  { icon: SiGithub, href: config.social.github, label: "GitHub" },
  { icon: SiLinkedin, href: config.social.linkedin, label: "LinkedIn" },
  { icon: SiX, href: config.social.twitter, label: "X" },
  { icon: SiInstagram, href: config.social.instagram, label: "Instagram" },
];
