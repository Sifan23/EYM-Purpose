

interface MenuItem {
  id: number;
  hasDropdown?: boolean;
  active?: boolean;
  title: string;
  pluseIncon?: boolean;
  link?: string; // Make link optional
  submenus?: MenuItem[];
  megaMenu?: boolean;
  pages?: boolean;
  mega_menus?: MenuItem[];
  id_section?: string;
}



const menu_data: MenuItem[] = [
  {
    id: 1,
    title: "HOME",
    link: "/",
  },
  {
    id: 2,
    title: "OUR SERVICES",
    hasDropdown: true,
    submenus: [
      { id: 6, title: "3 Tier Assessment", link: "#what-we-offer" },
      { id: 6, title: "Career Hubs", link: "#career-hubs" },
      { id: 7, title: "Tutorial", link: "#tutorial" },
      { id: 8, title: "Resource", link: "#resource" },
    ],
  },
  {
    id: 3,
    title: "BLOG",
    link: "/blog",
  },
  {
    id: 4,
    title: "PLANS",
    link: "/price-plan",
  },
  {
    id: 5,
    title: "ABOUT US",
    link: "/about-us",
  },
];

export default menu_data;


