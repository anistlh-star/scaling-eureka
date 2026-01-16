//ecommerce/frontend/src/pages/AdminPages/AdminComponents/Sidebar.jsx
import { ProSidebar, Menu, MenuItem, SubMenu } from "react-pro-sidebar";
import "react-pro-sidebar/dist/css/styles.css";

import {
  Home,
  Inbox,
  Calendar,
  Settings,
  Search,
  ClipboardMinus,
  ShoppingBasket,
  User,
  PackageSearch,
  FolderTree,
  ShoppingBag,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect, useRef } from "react";

export default function AdminSidebar({ collapsed, onClose, isOpen }) {
  const sideBarRef = useRef(null);
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (sideBarRef.current && !sideBarRef.current.contains(event.target)) {
        onClose?.();
      }
    };
    const timer = setTimeout(() => {
      document.addEventListener("mousedown", handleClickOutside);
    }, 0);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, onClose]);

  return (
    <div
    // ← Important: attach the ref here!
    >
      <ProSidebar
        ref={sideBarRef}
        collapsed={collapsed}
        width="250px"
        collapsedWidth="80px"
        breakPoint="md"
        className="admin-sidebar"
      >
        <Menu iconShape="circle">
          <MenuItem icon={<Home size={18} />}>
            <Link to={"/admin"}>Dashboard</Link>
          </MenuItem>
          <MenuItem icon={<Inbox size={18} />}>
            <Link to={"/admin/products"}> Products</Link>
          </MenuItem>
          <MenuItem icon={<FolderTree size={18} />}>
            <Link to={"/admin/category"}>Category</Link>
          </MenuItem>
          <MenuItem
            icon={<ShoppingBag size={18} />}
            component={<Link to="/admin/orders" />}
          >
            Orders
          </MenuItem>
          <MenuItem
            icon={<Calendar size={18} />}
            component={<Link to="/admin/calendar" />}
          >
            Calendar
          </MenuItem>
          <SubMenu title="Management" icon={<Settings size={18} />}>
            <MenuItem
              icon={<User size={18} />}
              component={<Link to="/admin/users" />}
            >
              Users
            </MenuItem>
            <MenuItem
              icon={<PackageSearch size={18} />}
              component={<Link to="/admin/products" />}
            >
              Products
            </MenuItem>
            <MenuItem
              icon={<ClipboardMinus size={18} />}
              component={<Link to="/admin/reports" />}
            >
              Reports
            </MenuItem>
          </SubMenu>
          {/* <MenuItem
          icon={<Search size={18} />}
          component={<Link to="/admin/search" />}
        >
          Search
        </MenuItem> */}
        </Menu>
      </ProSidebar>
    </div>
  );
}
