import Link from "next/link";
import React, { useContext } from "react";
import Logo from "../../../public/assets/img/logo/logo.png";
import Image from "next/image";
import useScrollDirection from "@/hooks/sticky-header";
import Menu from "./Menu";
import MobileMenu from "./component/MobileMenu";
import { AppContextType } from "@/interFace/interFace";
import { AppContext } from "@/contextApi/AppProvider";

const HeaderTwo = () => {
  const scrollDirection = useScrollDirection(null);
  const { toggleSideMenu, sideMenuOpen } = useContext(
    AppContext
  ) as AppContextType;

  return (
    <>
      <header style={{ backgroundColor: "#59637E" }}>
        <div
          id="header-sticky"
          className={`header__area header__transparent header__padding-2 ${
            scrollDirection === "down" ? "sticky" : ""
          }`}
          style={{ backgroundColor: "#59637E" }}
        >
          <div className="container">
            <div className="row align-items-center">
              <div className="col-xxl-3 col-xl-3 col-lg-4 col-md-2 col-sm-4 col-6">
                {/* <div className="header__left d-flex">
                  <div className="logo">
                    <Link href="/">
                      <Image
                        src={Logo}
                        style={{ width: "100%", height: "auto" }}
                        alt="logo"
                      />
                    </Link>
                  </div>
                </div> */}
              </div>
              <div className="col-xxl-6 col-xl-6 col-lg-4 col-md-8 col-sm-4 col-12">
                <div className="header__center d-flex justify-content-center">
                  <div className="main-menu main-menu-2 d-none d-xl-block">
                    <nav id="mobile-menu">
                      <ul>
                        <Menu />
                      </ul>
                    </nav>
                  </div>
                </div>
              </div>
              <div className="col-xxl-3 col-xl-3 col-lg-4 col-md-2 col-sm-4 col-6">
                <div className="header__right d-flex justify-content-end align-items-center">
                  <div
                    className="header__btn header__btn-2 d-none d-sm-block"
                    style={{
                      backgroundColor: "#FFA500",
                      borderRadius: "15px",
                    }}
                  >
                    <Link
                      href="https://purpose-frontend-0bqu.onrender.com/login"
                      className="e-btn"
                      style={{
                        backgroundColor: "#CC5400",
                        borderRadius: "15px",
                        fontSize: "20px",
                      }}
                    >
                      Login
                    </Link>
                  </div>
                  <div className="sidebar__menu d-xl-none">
                    <div
                      onClick={toggleSideMenu}
                      className="sidebar-toggle-btn ml-30"
                      id="sidebar-toggle"
                    >
                      <span className="line"></span>
                      <span className="line"></span>
                      <span className="line"></span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
      <MobileMenu />
      <div
        onClick={toggleSideMenu}
        className={sideMenuOpen ? "body-overlay opened" : "body-overlay"}
      ></div>
    </>
  );
};

export default HeaderTwo;
