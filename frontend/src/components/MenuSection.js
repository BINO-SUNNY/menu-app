import { useEffect, useState } from "react";
import { menuAPI, itemAPI } from "../api/api";
import MenuItemForm from "./MenuItemForm";
import MenuForm from "./MenuForm";

export default function MenuSection({ parentId, level = 0 }) {
  const [items, setItems] = useState([]);
  const [subMenus, setSubMenus] = useState([]);
  const [showItemForm, setShowItemForm] = useState(false);
  const [showSubMenuForm, setShowSubMenuForm] = useState(false);

  const fetchItems = async () => {
    if (!parentId) return;
    try {
      const res = await itemAPI.get(`/${parentId}`);
      setItems(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchSubMenus = async () => {
    if (!parentId) return;
    try {
      const res = await menuAPI.get(`/${parentId}`);
      setSubMenus(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchItems();
    fetchSubMenus();
    setShowItemForm(false);
    setShowSubMenuForm(false);
  }, [parentId]);

  return (
    <div className="submenu-container" style={{ width: "100%" }}>
      <div style={{ paddingLeft: `${level * 30}px` }}>
        {/* Add Item */}
        <button
          className="add-btn"
          style={{ fontSize: level === 0 ? "14px" : "12px" }}
          onClick={() => setShowItemForm(true)}
        >
          + Add Item
        </button>
        {showItemForm && (
          <MenuItemForm
            menuId={parentId}
            refresh={fetchItems}
            onClose={() => setShowItemForm(false)}
          />
        )}

        {/* Add Submenu */}
        <button
          className="add-btn"
          style={{ fontSize: level === 0 ? "14px" : "12px" }}
          onClick={() => setShowSubMenuForm(true)}
        >
          + Add Submenu
        </button>
        {showSubMenuForm && (
          <MenuForm
            parentId={parentId}
            refresh={fetchSubMenus}
            onClose={() => setShowSubMenuForm(false)}
          />
        )}

        {/* Render submenus recursively */}
        {subMenus.map((submenu) => (
          <div key={submenu._id} className="submenu neon-box">
            <h4>{submenu.name}</h4>
            {submenu.description && <p>{submenu.description}</p>}
            <MenuSection parentId={submenu._id} level={level + 1} />
          </div>
        ))}

        {/* Render items */}
        {items.map((item) => (
          <div key={item._id} className="menu-item neon-separator">
            <div>
              <h3>{item.name}</h3>
              <p>{item.description}</p>
            </div>
            <span>₹{item.price}</span>
          </div>
        ))}
      </div>
    </div>
  );
}