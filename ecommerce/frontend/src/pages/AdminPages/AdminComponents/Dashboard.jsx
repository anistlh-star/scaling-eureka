// ecommerce/frontend/src/pages/AdminPages/Dashboard.jsx
import React, { useEffect, useState } from "react";
import { Card } from "primereact/card";
import { ProgressSpinner } from "primereact/progressspinner";
import API from "../../../../api";

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalOrders: 0,
    totalRevenue: 0,
    totalItemsSold: 0,
    pendingOrders: 0,
    confirmedOrders: 0,
    shippedOrders: 0,
    deliveredOrders: 0,
    cancelledOrders: 0,
    inProgressOrders: 0,
    completedOrders: 0,
    successRate: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await API.get("/admin/stats");
        setStats(res.data.data);
        setLoading(false);
      } catch (err) {
        console.error("Failed to load dashboard stats", err);
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-content-center align-items-center" style={{ minHeight: "60vh" }}>
        <ProgressSpinner />
      </div>
    );
  }

  const statCards = [
    { title: "Total Users", value: stats.totalUsers, icon: "pi pi-users" },
    { title: "Total Orders", value: stats.totalOrders, icon: "pi pi-shopping-cart" },
    { title: "Total Revenue", value: `$${stats.totalRevenue.toFixed(2)}`, icon: "pi pi-dollar" },
    { title: "Items Sold", value: stats.totalItemsSold, icon: "pi pi-box" },
    { title: "Pending Orders", value: stats.pendingOrders, icon: "pi pi-hourglass" },
    { title: "In Progress", value: stats.inProgressOrders, icon: "pi pi-truck" },
    { title: "Delivered", value: stats.deliveredOrders, icon: "pi pi-check-circle" },
    { title: "Cancelled", value: stats.cancelledOrders, icon: "pi pi-times-circle" },
    { title: "Success Rate", value: `${stats.successRate}%`, icon: "pi pi-check" },
  ];

  return (
    <div className="p-4">
      <h2 className="text-3xl font-bold mb-4">Admin Dashboard</h2>

      <div className="grid">
        {statCards.map((card, index) => (
          <div key={index} className="col-12 md:col-6 lg:col-4">
            <Card className="shadow-2 border-round">
              <div className="flex justify-content-between align-items-center">
                <div>
                  <p className="text-color-secondary m-0">{card.title}</p>
                  <h3 className="m-0">{card.value}</h3>
                </div>
                <i className={`${card.icon} text-4xl text-primary opacity-80`}></i>
              </div>
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;