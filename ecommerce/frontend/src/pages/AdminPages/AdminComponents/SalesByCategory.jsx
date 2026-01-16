// ecommerce/frontend/src/pages/AdminPages/AdminComponents/SalesByCategory.jsx
import DonutPieChart from "../../../components/PieChart";
import { useEffect, useState } from "react";
import API from "../../../../api";
import { Box, Typography, CircularProgress } from "@mui/material";

const SalesByCategory = () => {
  const [categoryData, setCategoryData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSalesByCategory = async () => {
      try {
        const res = await API.get("/admin/salesbycategory");
        // Assuming backend returns: { success: true, data: [ { category, totalRevenue, totalSold, orderCount }, ... ] }
        const salesData = res.data.stats || res.data; // Adjust based on your backend response

        // Transform into format for PieChart
        const chartData = salesData.map(item => ({
          label: item.category || "Uncategorized",
          value: Number(item.totalSold) || 0, // Use revenue for meaningful pie
        }));

        // Optional: Sort by value descending for better visuals
        chartData.sort((a, b) => b.value - a.value);

        setCategoryData(chartData);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching sales by category:", err);
        setError("Failed to load sales data");
        setLoading(false);
      }
    };

    fetchSalesByCategory();
  }, []);

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" height="300px">
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return <Typography color="error">{error}</Typography>;
  }

  if (categoryData.length === 0) {
    return <Typography>No sales data available yet.</Typography>;
  }

  return (
    <Box>
    
      <DonutPieChart 
        title="Sales by Category" 
        data={categoryData} 
      />
    </Box>
  );
};

export default SalesByCategory;