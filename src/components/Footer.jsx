import {
  FaFacebookF,
  FaInstagram,
  FaXTwitter,
  FaGithub,
  FaYoutube,
} from "react-icons/fa6";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Flavors", href: "#flavors" },
  { name: "Products", href: "#products" },
  { name: "Mixology", href: "#mixology" },
  { name: "About", href: "#about" },
  { name: "Contact", href: "#contact" },
];

const socials = [
  {
    name: "Facebook",
    icon: FaFacebookF,
    href: "#",
  },
  {
    name: "Instagram",
    icon: FaInstagram,
    href: "#",
  },
  {
    name: "X",
    icon: FaXTwitter,
    href: "#",
  },
  {
    name: "Github",
    icon: FaGithub,
    href: "#",
  },
  {
    name: "Youtube",
    icon: FaYoutube,
    href: "#",
  },
];

export default function Footer() {
  return (
    <footer
      className="relative max-w-5xl mx-auto mt-20 overflow-hidden rounded-[42px] text-white shadow-[0_35px_80px_rgba(0,0,0,.18)]"
      style={{
        background:
          "linear-gradient(135deg,#FF6A00 0%,#D72638 50%,#6A0572 100%)",
      }}
    >
      {/* Background Glow */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-[#FFC93C] blur-3xl" />
        <div className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-white blur-3xl" />
      </div>

      {/* Watermark */}
      <span className="absolute inset-0 flex items-center justify-center pointer-events-none select-none font-anton text-[5rem] md:text-[8rem] text-white/10">
        SODA PUB
      </span>

      <div className="relative z-10 px-8 sm:px-12 py-12">

        {/* Navigation */}
        <nav className="flex flex-wrap justify-center gap-8 mb-12">
          {navLinks.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="font-medium transition hover:text-[#FFC93C]"
            >
              {item.name}
            </a>
          ))}
        </nav>

        <div className="border-t border-white/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-8">

          {/* Copyright */}
          <div className="text-center md:text-left">
            <h3 className="font-anton text-3xl text-[#FFC93C]">
              BUTTERFLY SODA PUB
            </h3>

            <p className="text-white/70 mt-2 text-sm">
              © {new Date().getFullYear()} Butterfly Soda Pub.
              <br />
              All Rights Reserved.
            </p>
          </div>

          {/* Social Icons */}
          <div className="flex gap-4">
            {socials.map((social) => {
              const Icon = social.icon;

              return (
                <a
                  key={social.name}
                  href={social.href}
                  className="w-11 h-11 rounded-full bg-white/10 backdrop-blur flex items-center justify-center hover:bg-[#FFC93C] hover:text-[#090909] transition-all duration-300 hover:scale-110"
                >
                  <Icon size={20} />
                </a>
              );
            })}
          </div>

        </div>
      </div>
    </footer>
  );
}