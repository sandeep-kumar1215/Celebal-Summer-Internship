import { useState, useEffect } from "react";
import { menu_api } from "./constants";

// Returns null while the menu loads, and { error: true } when there is no such menu.
const useRestaurantMenu = (resId) => {
  const [menu, setMenu] = useState(null);

  useEffect(() => {
    let current = true;

    const fetchMenu = async () => {
      try {
        const response = await fetch(menu_api(resId));
        if (!response.ok) throw new Error("Failed to fetch data");
        const data = await response.json();
        if (current) setMenu(data);
      } catch (error) {
        console.error("Error fetching data: ", error);
        if (current) setMenu({ error: true });
      }
    };

    setMenu(null);
    fetchMenu();
    return () => {
      current = false;
    };
  }, [resId]);

  return menu;
};

export default useRestaurantMenu;
