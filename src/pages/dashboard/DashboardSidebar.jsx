import { NavLink, useLocation } from "react-router-dom";
import { useEffect, useRef } from "react";

function DashboardSidebar() {
  const location = useLocation();
  const activeRef = useRef(null);

  useEffect(() => {
    if (activeRef.current) {
      activeRef.current.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
    }
  }, [location.pathname]);

  const menus = [
    { path: "/dashboard/profile", label: "👤 My Profile" },
    { path: "/dashboard/balance", label: "💰 My Balance" },
    { path: "/dashboard/deposit", label: "💳 Deposit" },
    { path: "/dashboard/cashout", label: "💸 Cashout" },
    { path: "/dashboard/transactions", label: "📜 Transactions" },
    { path: "/dashboard/games", label: "🎮 Game History" },
  ];

  return (
    <div className="sidebar">
      {menus.map((menu) => (
        <NavLink
          key={menu.path}
          to={menu.path}
          ref={location.pathname === menu.path ? activeRef : null}
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          {menu.label}
        </NavLink>
      ))}
    </div>
  );
}

export default DashboardSidebar;