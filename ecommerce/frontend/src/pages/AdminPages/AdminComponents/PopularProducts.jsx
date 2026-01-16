// ecommerce/frontend/src/pages/AdminPages/AdminComponents/PopularProducts.jsx
import { useEffect, useState } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Tag } from "primereact/tag";
import { ProgressSpinner } from "primereact/progressspinner";
import { Card } from "primereact/card";
import API from "../../../../api";

export default function PopularProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPopularProducts = async () => {
      try {
        setLoading(true);
        const res = await API.get("/admin/popular-products");
        setProducts(res.data.data || []);
      } catch (err) {
        console.error("Failed to load popular products:", err);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchPopularProducts();
  }, []);

  // Image template
  const imageBodyTemplate = (rowData) => {
    return (
      <img
      src={rowData.image || "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVNer1ZryNxWVXojlY9Hoyy1-4DVNAmn7lrg&s"}
      alt={rowData.name}
      className="border-round shadow-2"
      style={{ width: "64px", height: "64px", objectFit: "cover" }}
      onError={(e) => {
        e.currentTarget.src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVNer1ZryNxWVXojlY9Hoyy1-4DVNAmn7lrg&s";
      }}
    />
    );
  };

  // Date template
  const dateBodyTemplate = (rowData) => {
    if (!rowData.dateAdded) return "-";
    return new Date(rowData.dateAdded).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  // Price template
  const priceBodyTemplate = (rowData) => {
    return <strong>${Number(rowData.price).toFixed(2)}</strong>;
  };

  // Sales template
  const salesBodyTemplate = (rowData) => {
    return <strong>{rowData.totalSold || 0}</strong>;
  };

  // Category tag
  const categoryBodyTemplate = (rowData) => {
    return (
      <Tag
        value={rowData.categoryName || "Uncategorized"}
        severity="info"
        rounded
      />
    );
  };

  const header = (
    <div className="text-2xl font-bold text-900">Top Popular Products</div>
  );

  const footer =
    products.length === 0
      ? "No sales data yet"
      : `Showing ${products.length} popular product${
          products.length > 1 ? "s" : ""
        }`;

  if (loading) {
    return (
      <Card
        className="flex justify-content-center align-items-center"
        style={{ height: "300px" }}
      >
        <ProgressSpinner />
      </Card>
    );
  }

  return (
    <div className="card">
      <DataTable
        value={products}
        header={header}
        footer={footer}
        emptyMessage="No popular products found"
        tableStyle={{ minWidth: "50rem" }}
        rows={10}
        paginator={products.length > 10}
        rowsPerPageOptions={[5, 10, 20]}
      >
        <Column
          header="Photo"
          body={imageBodyTemplate}
          style={{ width: "100px" }}
        />
        <Column
          field="name"
          header="Name"
          sortable
          body={(row) => <span className="font-medium">{row.name}</span>}
        />
        <Column
          header="Date Added"
          body={dateBodyTemplate}
          sortable
          field="dateAdded"
        />
        <Column header="Category" body={categoryBodyTemplate} />
        <Column
          header="Sales"
          body={salesBodyTemplate}
          align="right"
          sortable
          field="totalSold"
        />
        <Column
          header="Price"
          body={priceBodyTemplate}
          align="right"
          sortable
          field="price"
        />
      </DataTable>
    </div>
  );
}
