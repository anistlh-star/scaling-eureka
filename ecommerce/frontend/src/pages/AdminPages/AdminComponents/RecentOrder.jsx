// ecommerce/frontend/src/pages/AdminPages/AdminComponents/RecentOrders.jsx
import { useState, useEffect } from "react";
import "primereact/resources/themes/lara-light-indigo/theme.css";
import "primereact/resources/primereact.min.css";
import "primeicons/primeicons.css";
import "primeflex/primeflex.css";
import { InputText } from "primereact/inputtext";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Button } from "primereact/button";
import { Tag } from "primereact/tag";
import API from "../../../../api";
export default function RecentOrders() {
  const [recentOrder, setRecentOrder] = useState([]);
  const [loading, setLoading] = useState(true);
  const [globalFilterValue, setGlobalFilterValue] = useState("");

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const res = await API.get("/admin/recent-orders");
      setRecentOrder(res.data.orders || []);
    } catch (error) {
      console.error("Error fetching recent orders:", error);
      setRecentOrder([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const dateBodyTemplate = (rowData) => {
    const dateValue = rowData.createdAt || rowData.date;
    return dateValue
      ? new Date(dateValue).toLocaleDateString("en-US", {
          year: "numeric",
          month: "short",
          day: "numeric",
        })
      : "-";
  };

  const productsBodyTemplate = (rowData) => {
    const products = rowData.productName || rowData.products;
    if (!products) return "-";
    return Array.isArray(products) ? products.join(", ") : products;
  };

  const statusBodyTemplate = (rowData) => {
    const severityMap = {
      Delivered: "success",
      Processing: "info",
      Shipped: "warning",
      Cancelled: "danger",
      Pending: "help",
    };
    return (
      <Tag
        value={rowData.status}
        severity={severityMap[rowData.status] || "info"}
      />
    );
  };

  const header = (
    <div className="flex flex-wrap align-items-center justify-content-between gap-3">
      <span className="text-xl text-900 font-bold">Recent Orders</span>

      <div className="flex align-items-center gap-3">
        {/* Fixed search input */}
        <div className="p-input-icon-right">
          <InputText
            value={globalFilterValue}
            onChange={(e) => setGlobalFilterValue(e.target.value)}
            placeholder="Keyword Search"
            className="w-full md:w-20rem"
            style={{ paddingRight: "2.5rem" }}
          />
          <i className="pi pi-search" style={{ right: "0.75rem" }} />
        </div>

        <Button
          icon="pi pi-refresh"
          rounded
          raised
          onClick={fetchOrders}
          tooltip="Refresh"
          tooltipOptions={{ position: "right" }}
          style={{ background: "black" }}
        />
      </div>
    </div>
  );

  return (
    <div className="card">
      <DataTable
        value={recentOrder}
        loading={loading}
        header={header}
        globalFilter={globalFilterValue}
        globalFilterFields={[
          "customerName",
          "email",
          "phoneNo",
          "address",
          "paymentType",
          "status",
          "productName",
        ]}
        emptyMessage="No orders found."
        paginator
        rows={10}
        rowsPerPageOptions={[5, 10, 20, 50]}
        paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
        currentPageReportTemplate="Showing {first} to {last} of {totalRecords} orders"
        scrollable
        scrollHeight="600px"
      >
        <Column
          field="createdAt"
          header="Date"
          body={dateBodyTemplate}
          sortable
        />
        <Column header="Product(s)" body={productsBodyTemplate} />
        <Column field="customerName" header="Customer Name" sortable />
        <Column field="email" header="Email ID" sortable />
        <Column field="phoneNo" header="Phone No." />
        <Column field="address" header="Address" />
        <Column field="paymentType" header="Payment Type" sortable />
        <Column
          header="Status"
          body={statusBodyTemplate}
          field="status"
          sortable
        />
      </DataTable>
    </div>
  );
}
