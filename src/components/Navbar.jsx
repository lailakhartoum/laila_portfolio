
import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";

import {
  User,
  Code,
  Folder,
  BriefcaseBusiness,
} from "lucide-react";

function Navbar() {
  const { t, i18n } = useTranslation();

  const links = [
    { name: t("navbar.about"), path: "/about", icon: User },
    { name: t("navbar.skills"), path: "/skills", icon: Code },
    { name: t("navbar.projects"), path: "/projects", icon: Folder },
    { name: t("navbar.experience"), path: "/experience", icon: BriefcaseBusiness },
  ];

  return (
    <nav
      className="fixed top-0 left-0 z-50 flex w-full items-center justify-between bg-[#111111]/95 px-10 py-6 backdrop-blur-md"
      style={{ fontFamily: '"Times New Roman", Times, serif' }}
    >
      <h1
        className="text-1xl font-extrabold tracking-wider"
        style={{ fontFamily: '"Gabriola", Times, serif' }}
      >
{t("navbar.location")}      </h1>

      <ul className="flex items-center gap-6 text-sm text-gray-300">
        {links.map((link) => {
          const Icon = link.icon;

          return (
            <li key={link.path}>
              <NavLink
                to={link.path}
                className={({ isActive }) =>
                  `flex items-center gap-2 transition hover:text-purple-400 ${
                    isActive ? "font-semibold text-purple-500" : ""
                  }`
                }
              >
                <Icon size={17} />
                {link.name}
              </NavLink>
            </li>
          );
        })}
      </ul>

      {/* Language Switcher */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => i18n.changeLanguage("en")}
          className={`rounded-md px-3 py-1 text-sm transition ${
            i18n.language.startsWith("en")
              ? "bg-purple-600 text-white"
              : "text-gray-400 hover:text-purple-400"
          }`}
        >
          EN
        </button>

        <button
          onClick={() => i18n.changeLanguage("fr")}
          className={`rounded-md px-3 py-1 text-sm transition ${
            i18n.language.startsWith("fr")
              ? "bg-purple-600 text-white"
              : "text-gray-400 hover:text-purple-400"
          }`}
        >
          FR
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
