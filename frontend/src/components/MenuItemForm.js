import { useState } from "react";
import { itemAPI } from "../api/api";

export default function MenuItemForm({ menuId, refresh, onClose }) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await itemAPI.post("/", {
        name,
        description,
        price,
        menuId
      });

      refresh();   // reload items
      onClose();   // 👈 close form
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <form className="item-form" onSubmit={handleSubmit}>
      <input
        placeholder="Item Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <input
        placeholder="Price"
        type="number"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />

      <button type="submit">Save</button>

      {/* ❌ Cancel button */}
      <button type="button" onClick={onClose}>
        Cancel
      </button>
    </form>
  );
}