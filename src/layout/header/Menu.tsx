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
    <ul className="menu">
      {menu_data?.length &&
        menu_data.map((item) => (
          <li
            key={item.id}
            className={`relative ${item.hasDropdown ? "menu-item-has-children" : ""} ${activeId === item.id ? "text-orange-500 underline" : ""}`}
            onClick={() => handleClick(item.id)}
          >
            <Link 
              href={item.link || "#"} 
              className={`text-white ${activeId === item.id ? "text-orange-500 underline" : ""}`}
            >
              {item.title}
            </Link>
            {item.hasDropdown && (
              <ul className={`submenu absolute left-0 mt-2 ${activeId === item.id ? "block" : "hidden"}`}>
                {item.submenus?.length &&
                  item.submenus.map((data) => (
                    <li key={data.id}>
                      <a 
                        href={data.link || "#"} 
                        className="text-orange-500"
                        onClick={(e) => {
                          e.preventDefault();
                          if (data.link) {
                            document.querySelector(data.link)?.scrollIntoView({ behavior: "smooth" });
                          }
                        }}
                      >
                        {data.title}
                      </a>
                    </li>
                  ))}
              </ul>
            )}
          </li>
        ))}
    </ul>
  );
};

export default Menu;
