import { NavLink } from "react-router-dom";

import {
  LayoutDashboard,
  Users,
  Building2,
  Settings,
} from "lucide-react";

const links = [
  {
    name: "Dashboard",
    icon: LayoutDashboard,
    path: "/admin",
  },
  {
    name: "Subscribers",
    icon: Users,
    path: "/admin/subscribers",
  },
  {
    name: "Estates",
    icon: Building2,
    path: "/admin/estates",
  },
  {
    name: "Settings",
    icon: Settings,
    path: "/admin/settings",
  },
];

function Sidebar() {
  return (
    <aside className="w-72 bg-green-900 text-white min-h-screen">

      <div className="p-8 border-b border-green-700">

        <h1 className="text-2xl font-bold">
          Wealthland CRM
        </h1>

      </div>

      <nav className="mt-6">

        {links.map((link) => {

          const Icon = link.icon;

          return (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `flex items-center gap-4 px-8 py-4 transition ${
                  isActive
                    ? "bg-green-700"
                    : "hover:bg-green-800"
                }`
              }
            >
              <Icon size={22} />

              {link.name}

            </NavLink>
          );
        })}

      </nav>

    </aside>
  );
}

export default Sidebar;