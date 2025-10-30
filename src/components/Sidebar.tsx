import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Cpu,
  Users,
  Database,
  MessageSquare,
  Plug,
  Library as LibraryIcon,
  Bot,
} from "lucide-react";

const navItems = [
  { to: "/", icon: LayoutDashboard, label: "Dashboard" },
  { to: "/ias", icon: Cpu, label: "IA" },
  { to: "/users", icon: Users, label: "Users" },
  { to: "/data", icon: Database, label: "Data" },
  { to: "/chatbot", icon: MessageSquare, label: "Chatbot" },
  { to: "/integrations", icon: Plug, label: "Integrations" },
  { to: "/library", icon: LibraryIcon, label: "Library" },
];

const Sidebar = () => {
  const linkClasses = "flex items-center px-4 py-3 text-slate-300 hover:bg-slate-700 hover:text-white rounded-lg transition-colors duration-200";
  const activeLinkClasses = "bg-slate-700 text-white";

  return (
    <aside className="w-64 bg-slate-800 p-4 flex flex-col">
      <div className="flex items-center gap-3 mb-10 px-2">
        <Bot size={32} className="text-indigo-400" />
        <h1 className="text-2xl font-bold text-white">AI Hub</h1>
      </div>
      <nav className="flex flex-col gap-2">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `${linkClasses} ${isActive ? activeLinkClasses : ""}`
            }
          >
            <item.icon className="mr-3 h-5 w-5" />
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
