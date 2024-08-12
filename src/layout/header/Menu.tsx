"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import menu_data from "@/data/menu-data-two";

const Menu = () => {
  const [activeId, setActiveId] = useState<number | null>(null);

  useEffect(() => {
    const currentPath = window.location.pathname;
    const found = menu_data.find(item => item.link === currentPath);
    setActiveId(found?.id || null);
  }, []);

  const handleClick = (id: number | null) => {
    setActiveId(id);
  };

  return (
    <>
      {menu_data?.length &&
        menu_data.map((item) => (
          <li
            id={`#${item.id_section}`}
            key={item.id}
            className={`relative ${item.hasDropdown ? "menu-item-has-children mr-4" : ""} ${activeId === item.id ? "text-orange-500 underline" : ""}`}
            onClick={() => handleClick(item.id)}
          >
            <Link 
              href={item.id_section ? `#${item.id_section}` : item.link}
              className={`text-white ${activeId === item.id ? "text-orange-500 underline" : ""}`}
            >
              {item.title}
            </Link>
            {item.hasDropdown && (
              <ul className={`submenu absolute left-0 mt-2 ${activeId === item.id ? "block" : "hidden"}`}>
                {item?.submenus?.length &&
                  item.submenus.map((data, index) => (
                    <li key={index}>
                      <Link href={data?.link} className="text-orange-500">{data.title}</Link>
                    </li>
                  ))}
              </ul>
            )}
          </li>
        ))}
    </>
  );
};

export default Menu;
