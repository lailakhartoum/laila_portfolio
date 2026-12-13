
import { NavLink } from "react-router-dom";
import {
  House,
  User,
  Code,
  Folder,
  BriefcaseBusiness,
  Mail,
} from "lucide-react";

function Navbar() {
  const links = [
    { name: "About", path: "/about", icon: User },
    { name: "Skills", path: "/skills", icon: Code },
    { name: "Projects", path: "/projects", icon: Folder },
    { name: "Experience", path: "/experience", icon: BriefcaseBusiness },
  ];

  return (
    <nav className="fixed top-0 left-0 z-50 flex w-full items-center justify-between bg-[#111111]/95 px-10 py-6 backdrop-blur-md" style={{ fontFamily: '"Time new roman", Times, serif' }}>

      <h1 className="text-1xl font-extrabold tracking-wider"  style={{ fontFamily: '"Gabriola", Times, serif' }}>
        Agadir/Morocco<span className="text-purple-500"></span>
      </h1>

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

      <NavLink
       
      >
       
      </NavLink>

    </nav>
  );
}

export default Navbar;
