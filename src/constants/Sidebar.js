import React, { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import {
  FiGrid,
  FiFileText,
  FiUsers,
  FiBarChart2,
} from "react-icons/fi";
import {
  MdDashboard,
  MdDescription,
  MdPeople,
  MdAnalytics,
} from "react-icons/md";

const menuItems = [
  {
    key: "dashboard",
    label: "Dashboard",
    path: "/dashboard",
    icon: <FiGrid size={20} />,
    iconActive: <MdDashboard size={20} />,
  },
  {
    key: "entry",
    label: "QPR Data Entry",
    path: "/qpr-data-entry",
    icon: <FiFileText size={20} />,
    iconActive: <MdDescription size={20} />,
  },
  {
    key: "indicator",
    label: "Indicator Management",
    path: "/indicators",
    icon: <FiUsers size={20} />,
    iconActive: <MdPeople size={20} />,
  },
  {
    key: "reports",
    label: "Reports & Analytics",
    path: "/reports",
    icon: <FiBarChart2 size={20} />,
    iconActive: <MdAnalytics size={20} />,
  },
];

export default function Sidebar() {
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <aside className={`sidebar ${isScrolled ? "scrolled" : ""}`}>
      <nav className="sidebar-nav">
        {menuItems.map((item) => {
          const active = location.pathname === item.path;

          return (
            <NavLink
              key={item.key}
              to={item.path}
              className={`sidebar-link ${active ? "active" : ""}`}
              end
            >
              <span className="sidebar-icon">
                {active ? item.iconActive : item.icon}
              </span>
              <span className="sidebar-label">{item.label}</span>
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}