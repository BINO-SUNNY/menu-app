import { useState } from "react";
import { menuAPI } from "../api/api";

export default function MenuForm({ parentId = null, refresh, onClose }) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await menuAPI.post("/", { name, description, parentId });
      setName("");
      setDescription("");

      // Refresh submenus after POST completes
      if (refresh) await refresh();
      if (onClose) onClose();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="menu-form" style={{ margin: "10px 0" }}>
      <input
        placeholder={parentId ? "Submenu Name" : "Menu Name"}
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <button type="submit">{parentId ? "Add Submenu" : "Add Menu"}</button>
    </form>
  );
}