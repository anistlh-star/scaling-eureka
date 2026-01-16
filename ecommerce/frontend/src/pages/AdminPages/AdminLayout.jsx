// //ecommerce/frontend/src/pages/AdminPages/AdminLayout.jsx
// import { useState } from "react";
// import "../../../styles/pages/AdminPages/AdminComponents/AdminStyles.css"; // ← Import CSS here!

// import OrderStats from "./AdminComponents/OrderStats";
// import PopularProducts from "./AdminComponents/PopularProducts";
// import Dashboard from "./AdminComponents/Dashboard";
// import SalesByCategory from "./AdminComponents/SalesByCategory";
// import AdminSidebar from "./AdminComponents/Sidebar";
// import TopBar from "./AdminComponents/Topbar";
// import RecentOrders from "./AdminComponents/RecentOrder";

// const AdminLayout = () => {
//   const [collapsed, setCollapsed] = useState(false);
//   const [sideBarOpen, setSideBarOpen] = useState(false);

//   const toggleSidebar = () => setCollapsed(!collapsed);

//   return (
//     <div className="admin-layout">
//       <TopBar onToggleSidebar={toggleSidebar} collapsed={collapsed} />

//       <div
//         className={`admin-container ${
//           collapsed ? "sidebar-collapsed" : "sidebar-expanded"
//         }`}
//       >
//         <AdminSidebar
//           collapsed={!collapsed}
//           isOpen={sideBarOpen}
//           onClose={() => setSideBarOpen(false)}
//         />

//         <main className="admin-main">
//           <Dashboard />
//           <PopularProducts />
//           <OrderStats />
//           <RecentOrders />
//           <SalesByCategory />
//         </main>
//       </div>
//     </div>
//   );
// };

// export default AdminLayout;
// src/pages/AdminPages/AdminLayout.jsx
import { useState } from "react";
import { Outlet } from "react-router-dom"; // ← very important!

import "../../../styles/pages/AdminPages/AdminComponents/AdminStyles.css";

import AdminSidebar from "./AdminComponents/Sidebar";
import TopBar from "./AdminComponents/Topbar";

const AdminLayout = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [sideBarOpen, setSideBarOpen] = useState(false);

  const toggleSidebar = () => setCollapsed(!collapsed);

  return (
    <div className="admin-layout">
      <TopBar onToggleSidebar={toggleSidebar} collapsed={collapsed} />

      <div
        className={`admin-container ${
          collapsed ? "sidebar-collapsed" : "sidebar-expanded"
        }`}
      >
        <AdminSidebar
          collapsed={!collapsed}
          isOpen={sideBarOpen}
          onClose={() => setSideBarOpen(false)}
        />

        <main className="admin-main">
          <Outlet />           {/* ← All nested admin pages render here */}
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;