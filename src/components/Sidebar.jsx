import React from "react";
import { NavLink } from "react-router-dom";

const Sidebar = ({ setIsLoggedIn }) => {
  return (
    <div className="sidebar">
      <h2>ZenTask</h2>
      <nav>
        <NavLink 
          to="/" 
          className={({ isActive }) => (isActive ? 'active' : '')}
        >
          Dashboard
        </NavLink>
        <NavLink 
          to="/tasks" 
          className={({ isActive }) => (isActive ? 'active' : '')}
        >
          My Tasks
        </NavLink>
        <NavLink 
          to="/categories" 
          className={({ isActive }) => (isActive ? 'active' : '')}
        >
          Categories
        </NavLink>
        <NavLink 
          to="/settings" 
          className={({ isActive }) => (isActive ? 'active' : '')}
        >
          Settings
        </NavLink>
        <button 
          className="logout-btn" 
          onClick={() => setIsLoggedIn(false)}
        >
          Logout
        </button>
      </nav>
    </div>
  );
};

export default Sidebar;
