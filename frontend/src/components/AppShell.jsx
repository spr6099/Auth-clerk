// Desktop sidebar
// Collapsible sidebar
// Mobile drawer
// Clerk logout
// Responsive header
// Active navigation
// Scroll effects

import React, { useState } from "react";
import { NavLink, Outlet, Link, useNavigate } from "react-router-dom";
import { useClerk, useUser } from "@clerk/clerk-react";
import logo from "../assets/logo.png";

export default function AppShell() {
  const navigate = useNavigate();
  const { signOut } = useClerk();
  const { user } = useUser();
  const clerk = useClerk();

  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const logout = async () => {
    await signOut();
    navigate("/login");
  };

  const SidebarLink = ({ to, icon, label }) => (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `group relative flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition
      ${collapsed ? "justify-center" : ""}
      ${
        isActive
          ? "bg-indigo-100 text-indigo-600"
          : "text-gray-600 hover:bg-gray-100"
      }`
      }
    >
      {icon}

      {!collapsed && <span>{label}</span>}

      {/* Tooltip when collapsed */}
      {collapsed && (
        <span
          className="absolute left-14 opacity-0 group-hover:opacity-100 
      bg-gray-900 text-white text-xs px-2 py-1 rounded 
      whitespace-nowrap pointer-events-none transition"
        >
          {label}
        </span>
      )}
    </NavLink>
  );

  const DashboardIcon = () => (
    <svg
      className="w-5 h-5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
    >
      <path strokeWidth="2" d="M3 13h8V3H3v10zm10 8h8V3h-8v18z" />
    </svg>
  );

  const TodoIcon = () => (
    <svg
      className="w-5 h-5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
    >
      <path strokeWidth="2" d="M9 11l3 3L22 4" />
    </svg>
  );

  const ProfileIcon = () => (
    <svg
      className="w-5 h-5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
    >
      <circle cx="12" cy="7" r="4" strokeWidth="2" />
      <path d="M5.5 21a6.5 6.5 0 0 1 13 0" strokeWidth="2" />
    </svg>
  );

function handleOpenAccount() {
    if (clerk && typeof clerk.openUserProfile === "function") {
      try {
        clerk.openUserProfile();
        // setProfileOpen(false);
        return;
      } catch (e) {
        // fallthrough
      }
    }
    // navigate("/app/business");
    // setProfileOpen(false);
  }


  return (
    <div className="min-h-screen font-serif bg-gray-50 lg:flex">
      {/* Mobile Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 bg-white border-r transition-all duration-300 z-40
        ${collapsed ? "w-20" : "w-64"}
        ${mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
      >
        <div className="flex flex-col h-full p-4">
          {/* Logo */}
          <Link to="/app/dashboard" className="flex items-center gap-3 mb-8">
            <img src={logo} alt="Logo" className="w-10 h-10" />
            {!collapsed && <span className="font-semibold">Todo SaaS</span>}
          </Link>

          {/* Navigation */}
          <nav className="flex flex-col gap-2">
            <SidebarLink
              to="/app/dashboard"
              icon={<DashboardIcon />}
              label="Dashboard"
            />

            <SidebarLink to="/app/todos" icon={<TodoIcon />} label="Todos" />
            <SidebarLink to="/app/create-todos" icon={<TodoIcon />} label="Create Todos" />

            <SidebarLink
              to="/app/profile"
              icon={<ProfileIcon />}
              label="Profile"
            />
          </nav>

          {/* Logout */}
          <div className="mt-auto pt-6">
            <button
              onClick={logout}
              className="w-full text-left px-3 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600"
            >
              Logout
            </button>
          </div>

          {/* Collapse button */}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="mt-4 text-sm text-gray-500 hover:text-gray-700"
          >
            {collapsed ? "Expand" : "Collapse"}
          </button>
        </div>
      </aside>

      {/* Main Area */}
      <div className="flex-1 min-w-0">
        {/* Mobile Header */}
        <header className="lg:hidden flex items-center justify-between p-4 border-b bg-white">
          <button onClick={() => setMobileOpen(true)}>☰</button>
          <span className="font-semibold">Todo SaaS</span>
        </header>

        {/* Desktop Header */}
        <header className="hidden lg:flex items-center justify-between px-6 py-4 bg-white border-b">
          <h2 className="text-lg font-semibold">
            Welcome {user?.firstName || "User"}
          </h2>

          <div>
              <button
                onClick={() => navigate("/app/todos")}
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg"
              >
                Create Todo
              </button>
          <button onClick={handleOpenAccount}>profile</button>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
