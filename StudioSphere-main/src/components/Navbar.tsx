import { useContext, useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import LanguageSelector from "./atoms/LanguageSelector";
import { Dropdown } from "flowbite-react";
import AuthContext from "context/AuthContext";
import { useTranslation } from "react-i18next";
import Button from "./ui/Button";
import AppContext from "context/AppContext";
import NotificationsMenu from "./atoms/menus/NotificationsMenu";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const { t } = useTranslation();

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.addEventListener("scroll", () =>
        setScrolled(window.scrollY > 100)
      );
    }
  }, []);

  const menu = [
    {
      name: t("menu.home"),
      icon: "home",
      link: "/",
      end: true,
    },
    {
      name: "Browse Studios",
      icon: "comments",
      link: "/browse",
      end: false,
    },
    {
      name: t("menu.about"),
      icon: "circle-info",
      link: "/about",
      end: false,
    },
    {
      name: t("menu.contact"),
      icon: "clock-rotate-left",
      link: "/contact",
      end: false,
      isAction: true,
    },
  ];

  return (
    <div
      className={`z-[90] top-0 flex items-center justify-between px-6 md:px-40 py-6 w-full text-neutral2 dark:text-neutral duration-300 ${
        scrolled && "bg-gray-800 shadow-lg"
      }`}
    >
      <Link className="flex items-center gap-2 pr-16" to="/">
        {/* <img
            src={require("assets/images/logo.png")}
            alt="logo"
            className="h-12"
          /> */}
        <span className="h-3 w-3 rounded-full shadow-lg bg-primary"></span>
        <h1 className="font-extrabold text-3xl font-poppins">StudioSphere</h1>
      </Link>
      <div className="hidden md:flex items-center gap-6">
        {menu.map((item, index) => {
          return (
            <NavLink
              key={index}
              to={item.link}
              className={({ isActive, isPending }) =>
                `font-semibold text-md border-primary ${
                  item?.isAction
                    ? "bg-gradient-to-br from-primary1 to-primary2 !text-neutral2 dark:text-neutral rounded-full shadow-lg px-5 py-2"
                    : "hover:border-b-[3px] hover:text-primary"
                } ${isActive && "text-primary"}`
              }
            >
              {item.name}
            </NavLink>
          );
        })}
      </div>
      <div className="flex items-center gap-8">
        {/* <div className="flex items-center gap-2 text-neutral">
          <LanguageSelector />
        </div> */}
        <div className="">
          <button className="hover:text-primary">
            <i className="fa-solid fa-magnifying-glass"></i>
          </button>
        </div>
        {/* <button className="relative">
          <i className="fa-regular fa-bookmark"></i>
          {savedItems && (
            <span className="z-20 absolute -top-2 -right-4 w-5 h-5 bg-primary rounded-full text-neutral2 text-sm font-semibold">
              {savedItems?.length || "0"}
            </span>
          )}
        </button> */}
        <NotificationsMenu />
        <div className="flex items-center gap-2 hover:text-primary duration-75">
          {!user ? (
            <Link to="/auth/sign-in" className="">
              <i className="fa fa-sign-in"></i>
            </Link>
          ) : (
            <Dropdown
              className=""
              arrowIcon={false}
              inline
              label={
                <img
                  src={require("assets/images/avatars/10.jpg")}
                  className="w-8 h-8 rounded-full shadow-lg"
                />
              }
            >
              <Dropdown.Header>
                <span className="block text-sm">Ayoub EL AAMRI</span>
                <span className="block truncate text-sm font-medium">
                  contact@senorjob.com
                </span>
              </Dropdown.Header>
              <Dropdown.Item>
                <Link to="/profile" className="">
                  Profile
                </Link>
              </Dropdown.Item>
              <Dropdown.Item>
                <Link to="/settings" className="">
                  Settings
                </Link>
              </Dropdown.Item>
              <Dropdown.Divider />
              <Dropdown.Item onClick={logout}>Sign out</Dropdown.Item>
            </Dropdown>
          )}
        </div>
        <Link to='new-studio' className="text-neutral font-bold rounded-lg shadow-lg bg-gray-100 px-3 py-1">Studio Owner ?</Link>

      </div>
    </div>
  );
}
