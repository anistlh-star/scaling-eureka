// src/App.jsx
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Public
import Home from "./pages/MainPages/Home.jsx";

// Admin
import AdminLayout from "./pages/AdminPages/AdminLayout.jsx";
import UserProfile from "./pages/AdminPages/AdminComponents/UserProfile.jsx";

// Products
import ProductList from "./pages/AdminPages/ProductComponents/ProductList.jsx";
import SingleProductPage from "./pages/AdminPages/ProductComponents/SingleProductPage.jsx";

// Categories
import CategoryPage from "./pages/AdminPages/CategoryComponents/CategoryPage.jsx";
import SingleCategoryPage from "./pages/AdminPages/CategoryComponents/SingleCategoryPage.jsx";
import EditCategoryPage from "./pages/AdminPages/CategoryComponents/EditCategoryPage.jsx";
import DashboardPage from "./pages/AdminPages/DashboardPage.jsx";
import AddProduct from "./pages/AdminPages/ProductComponents/AddProductPage.jsx";

function App() {
  return (
    <Router>
      <Routes>
        {/* Public */}
        <Route path="/" element={<Home />} />

        {/* All admin pages under one layout */}
        <Route path="/admin" element={<AdminLayout />}>
          {/* Dashboard as default page */}
          <Route index element={<DashboardPage />} />

          <Route path="profile" element={<UserProfile />} />

          {/* Products */}
          <Route path="products">
            <Route index element={<ProductList />} />
            <Route path=":id" element={<SingleProductPage />} />
                        <Route path="add" element={<AddProduct />} />

          </Route>

          {/* Categories */}
          <Route path="category">
            <Route index element={<CategoryPage />} />
            <Route path=":id" element={<SingleCategoryPage />} />
            <Route path="update/:id" element={<EditCategoryPage />} />
          </Route>

          {/* You can easily add more sections later */}
          {/* <Route path="orders" element={<OrdersList />} /> */}
        </Route>

        {/* 404 optional */}
        {/* <Route path="*" element={<NotFound />} /> */}
      </Routes>
    </Router>
  );
}

export default App;