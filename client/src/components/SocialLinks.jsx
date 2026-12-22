
import React from "react";
import {
  Instagram,
  Facebook,
  Youtube,
  Linkedin,
} from "lucide-react";

const socialLinks = [
  {
    name: "Instagram",
    icon: Instagram,
    url: "https://www.instagram.com/your-instagram-handle/",
  },
  {
    name: "Facebook",
    icon: Facebook,
    url: "https://www.facebook.com/your-facebook-page/",
  },
  {
    name: "YouTube",
    icon: Youtube,
    url: "https://www.youtube.com/@your-channel",
  },
  {
    name: "LinkedIn",
    icon: Linkedin,
    url: "https://www.linkedin.com/company/your-company/",
  },
];

export default function SocialLinks({ className = "" }) {
  return (
    <div className={className}>
      {socialLinks.map(({ name, icon: Icon, url }) => (
        <a
          key={name}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={name}
          title={name}
        >
          <Icon size={18} strokeWidth={1.7} />
        </a>
      ))}
    </div>
  );
}
