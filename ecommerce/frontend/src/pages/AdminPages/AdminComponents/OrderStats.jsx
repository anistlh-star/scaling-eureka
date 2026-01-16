//ecommerce/frontend/src/pages/AdminPages/AdminComponents/OrderStats.jsx
import { useEffect, useState } from "react";
import DonutPieChart from "../../../components/PieChart";
import API from "../../../../api";

const OrderStats = () => {
    const [stats, setStats] = useState({

    });

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const res = await API.get("/admin/stats");
                console.log('order stats', res.data)
                setStats(res.data.data);
            } catch (error) { 
                console.log('error fetching order stats in the frontend ! ' , error)
            }
        };
        fetchStats();
    }, []);
    const orderStatsData = [
        { label: "Total Orders", value: stats?.totalOrders ?? 0},
        { label: "Pending Orders", value: stats?.pendingOrders ?? 0},
                { label: "Cancelled Orders", value: stats?.cancelledOrders ?? 0 },

        { label: "Confirmed Orders", value: stats?.confirmedOrders ?? 0 },


    ];
    if (!stats.totalOrders) return <p>Loading stats...</p>;

    return (
        <div>
            <DonutPieChart title="Order Stats" data={orderStatsData} />
        </div>
    );
};
export default OrderStats;
