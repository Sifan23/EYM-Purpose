

interface MenuItem {
  id: number;
  hasDropdown?: boolean;
  active?: boolean;
  title: string;
  pluseIncon?: boolean;
  link: string;
  submenus?: any[];
  megaMenu?: boolean;
  pages?: boolean;
  mega_menus?: any[]; // Corrected type here
  id_section?: string;
}


const menu_data: MenuItem[] = [
  // {
  //   id: 1,
  //   hasDropdown: true,
  //   active: true,
  //   title: "Home",
  //   pluseIncon: true,
  //   link: "/",
  //   submenus: [
  //     { title: "Home 1", link: "/" },
  //     { title: "Home 2", link: "/homeTwo" },
  //     { title: "Home 3", link: "/homeThree" },
  //   ],
  // },
  // {
  //   id: 2,
  //   hasDropdown: true,
  //   title: "Course",
  //   link: "/course",
  //   pluseIncon: true,
  //   submenus: [
  //     { title: "Course 1", link: "/course" },
  //     { title: "Course 2", link: "/course-2" },
  //     { title: "Course 3", link: "/course-3" },
  //     { title: "Course 4", link: "/course-4" },
  //     { title: "Course details", link: "/course-details" },
  //     { title: "Webinars", link: "/webinars" },
  //     { title: "Webinar Details", link: "/webinar-details" },
  //   ],
  // },

  // {
  //   id: 3,
  //   hasDropdown: true,
  //   title: "Shop",
  //   link: "/shop",
  //   pluseIncon: true,
  //   submenus: [
  //     { title: "Shop", link: "/shop" },
  //     { title: "Shop Details", link: "/shop-details" },
  //     { title: "wishlist", link: "/wishlist" },
  //     { title: "cart", link: "/cart" },
  //     { title: "checkout", link: "/checkout" },
  //   ],
  // },

  {
    id: 1,
    title: "Home",
    link: "/",
    },

  //   {
  //   id: 2,
  //   hasDropdown: true,
  //   title: "Our Services",

  //   link: "/",
  //   pluseIncon: true,
  //   submenus: [
  //     { title: "3 Tier Personal Assessment", link: "/shop" },
  //     { title: "12 Hubs with Curriculum", link: "/shop-details" },
  //     { title: "Tutorial", link: "/wishlist" },
  //     { title: "Resources", link: "/cart" },
  //   ],
  // },
  {
    id: 2,
    title: "OUR SERVICES",
    link: "/price-plan",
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
