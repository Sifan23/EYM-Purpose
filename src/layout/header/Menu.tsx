import mobile_menu_data from "@/data/menu-data";
import menu_data from "@/data/menu-data-two";
import Link from "next/link";
import React from "react";

const Menu = () => {
  return (
    <>
      {menu_data?.length &&
        menu_data?.map((item) => (
          <li
            id={`#${item.id_section}`}
            key={item.id}
            className={item.hasDropdown ? "menu-item-has-children mr-15" : ""}
          >
            <Link 
            style={{color: "#FFFFFF"}}
            href={item.id_section ? `#${item.id_section}` : item.link}> {item.title} </Link>
            {item.hasDropdown === true && (
              <ul className="submenu">
                {item?.submenus?.length &&
                  item?.submenus.map((data, index) => (
                    <li key={index}>
                      <Link href={data.link}> {data.title} </Link>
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
