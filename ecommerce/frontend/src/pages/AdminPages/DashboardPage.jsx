// src/pages/AdminPages/DashboardPage.jsx
import { useState } from "react";
import Dashboard from "./AdminComponents/Dashboard";
import PopularProducts from "./AdminComponents/PopularProducts";
import OrderStats from "./AdminComponents/OrderStats";
import RecentOrders from "./AdminComponents/RecentOrder";
import SalesByCategory from "./AdminComponents/SalesByCategory";

export default function DashboardPage() {

  return (
    <div className="dashboard-page">
      {/* Optional header */}
      <div className="dashboard-header">
        <h1 className="dashboard-title">Dashboard Overview</h1>
        {/* <DateRangePicker />  ← future addition */}
      </div>

      <div className="dashboard-grid">
        <Dashboard />
        <PopularProducts />
        <OrderStats />
        <RecentOrders />
        <SalesByCategory />
      </div>
    </div>
  );
}