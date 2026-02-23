import Link from "next/link";
import { FaTwitter, FaGithub, FaLinkedin } from "react-icons/fa";

export default function Footer() {
  const socialLinks = [
    {
      href: "https://x.com/AjayPalRawat1",
      icon: FaTwitter,
      label: "Twitter",
    },
    {
      href: "https://github.com/master-ajay",
      icon: FaGithub,
      label: "GitHub",
    },
    {
      href: "https://www.linkedin.com/in/ajay-pal-rawat",
      icon: FaLinkedin,
      label: "LinkedIn",
    },
  ];

  return (
    <footer className="bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <p className="text-gray-600 mb-4">
            &copy; <span className="font-semibold">Ajay Pal Rawat</span> All
            Rights Reserved
          </p>

          <div className="flex justify-center space-x-6 mb-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#45505b] hover:text-[#0563bb] transition-colors"
                aria-label={social.label}
              >
                <social.icon size={20} />
              </a>
            ))}
          </div>

          <div className="text-sm text-gray-500">
            Designed by{" "}
            <Link href="/" className="text-[#0563bb] hover:underline">
              Ajay Pal Rawat
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
