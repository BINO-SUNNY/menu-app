import { useEffect, useState } from "react";
import MenuSection from "../components/MenuSection";
import MenuForm from "../components/MenuForm";
import { menuAPI } from "../api/api";
import "../menu.css";

export default function MenuPage() {
  const [menus, setMenus] = useState([]);
  const [activeTab, setActiveTab] = useState(null);

  const fetchMenus = async () => {
    try {
      const res = await menuAPI.get("/root/all");
      setMenus(res.data);
      if (res.data.length > 0 && !activeTab) {
        setActiveTab(res.data[0]._id);
      }
    } catch (err) {
      console.error("Error fetching menus:", err);
    }
  };

useEffect(() => {
  const fetchData = async () => {
    await fetchItems();
    await fetchSubMenus();
  };

  fetchData();
}, []); // no warning now

  return (
    <div className="menu-container">
      <div className="hero">
        <h1>MENU</h1>
        <p>Explore our delicious offerings</p>
      </div>

      {/* Add Root Menu */}
      <MenuForm parentId={null} refresh={fetchMenus} />

      {/* Dynamic Tabs */}
      <div className="tabs">
        {menus.map((menu) => (
          <button
            key={menu._id}
            className={activeTab === menu._id ? "active" : ""}
            onClick={() => setActiveTab(menu._id)}
          >
            {menu.name}
          </button>
        ))}
      </div>

      {/* Menu Content */}
      <div className="menu-content">
        {activeTab ? (
          <MenuSection parentId={activeTab} />
        ) : (
          <p style={{ textAlign: "center" }}>No menu available</p>
        )}
      </div>
    </div>
  );
}
