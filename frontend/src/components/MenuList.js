import { useEffect, useState } from "react";
import api from "../api";
import MenuItem from "./MenuItem";
import MenuForm from "./MenuForm";

export default function MenuList() {
  const [menus, setMenus] = useState([]);

  const fetchMenus = async () => {
    const res = await api.get("/");
    const rootMenus = res.data.filter(m => !m.parentId);
    setMenus(rootMenus);
  };

  useEffect(() => {
    fetchMenus();
  }, []);

  return (
    <div>
      <h2>Create Root Menu</h2>
      <MenuForm refresh={fetchMenus} />

      <h2>Menus</h2>
      {menus.map(menu => (
        <MenuItem key={menu._id} menu={menu} />
      ))}
    </div>
  );
}