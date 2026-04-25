"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import menuDataEn from "./menuDataEn"; // Make sure menuDataEn is properly imported
import menuDataFa from "./menuDataFa"; // Make sure menuDataFa is properly imported
import LanguageSwitcher from "./languageSwitcher";
import { useLanguage } from "../LanguageContext";
import { RxHamburgerMenu } from "react-icons/rx";
import { MdOutlineClose } from "react-icons/md";
import { FaArrowLeftLong, FaArrowRightLong } from "react-icons/fa6";
// Define MenuItem interface where path can be string or undefined
interface MenuItem {
  id: number;
  title: string;
  path: string | undefined;
  newTab: boolean;
}

const Header: React.FC = () => {
  const { t, locale } = useLanguage();
  const menuData: MenuItem[] = locale === "fa" ? menuDataFa : menuDataEn;
  const [navbarOpen, setNavbarOpen] = useState(false);
  const [sticky, setSticky] = useState(false);
  const [user, setUser] = useState<{ username: string } | null>(null); // 👈 Add user state

  const navbarToggleHandler = () => {
    setNavbarOpen(!navbarOpen);
  };

  const handleStickyNavbar = () => {
    setSticky(window.scrollY >= 80);
  };

  useEffect(() => {
    window.addEventListener("scroll", handleStickyNavbar);
    return () => {
      window.removeEventListener("scroll", handleStickyNavbar);
    };
  }, []);

  const pathname = usePathname() || "";

  // // 👇 Fetch user on mount
  // useEffect(() => {
  //   fetch("http://localhost:8000/api/v1/users/whoami/", {
  //       method: "GET",

  //     credentials: "include",
  //   })
  //     .then((res) => {
  //       if (!res.ok) throw new Error("Not logged in");
  //       return res.json();
  //     })
  //     .then((data) => {
  //       setUser({ username: data.username });
  //     })
  //     .catch(() => setUser(null)); // Not logged in
  // }, []);

  return (
    <>
      <header className={`containerHero left-0 top-0 z-40 w-full items-center p-[20px] ${"absolute"}`}>
        <div className="flex w-full items-center justify-between px-4">
          {/* Logo */}
          <div className="flex w-auto justify-start">
            <Link href="/" className="header-logo block">
              <Image
                src={"/images/logo/logo.svg"}
                alt="logo"
                width={120}
                height={100}
              />
            </Link>
          </div>

          {/* Desktop Menu */}
          <nav className="hidden flex-1 items-center justify-center space-x-6 md:flex rtl:space-x-reverse">
            <ul className="flex space-x-20 rtl:space-x-reverse">
              {menuData.map((menuItem, index) => (
                menuItem.path && (
                  <li key={index} className="group relative">
                    <Link
                      href={menuItem.path}
                      className={`text-[15px] font-bold ${
                        pathname === menuItem.path
                          ? "text-[#fff]"
                          : "text-[#fff] hover:text-[#7777fc]"
                      }`}
                    >
                      {menuItem.title}
                    </Link>
                  </li>
                )
              ))}
            </ul>
          </nav>

          {/* Language Switcher + Mobile Menu Toggle */}
          <div className="flex w-auto justify-end pr-[16px] rtl:pl-[16px]">
            <LanguageSwitcher />
            <button
              className="flex items-center justify-end md:hidden"
              onClick={navbarToggleHandler}
            >
              <RxHamburgerMenu color="white" size={20} />
            </button>
          </div>

          {/* Sign-in / Username (Desktop) */}
          <div className="hidden w-auto justify-end md:flex">
            {user ? (
              <span className="text-white font-semibold text-[15px]">
                {user.username}
              </span>
            ) : (
              <Link
                href={`https://dashboard.metrixz.com?lang=${locale}`}
                className="hidden h-[40px] w-fit items-center justify-center space-x-[10px] rounded-[8px] border border-[#5a3aff] bg-[#5a3aff] p-[16px] text-[15px] font-semibold text-[#FFF] duration-300 ease-in-out hover:border hover:border-[#5a3aff] hover:bg-[#00017b] md:flex rtl:space-x-reverse"
              >
                <span>{t("signin")}</span>
                {locale === "en" ? (
                  <FaArrowRightLong size={20} color="white" />
                ) : (
                  <FaArrowLeftLong size={20} color="white" />
                )}
              </Link>
            )}
          </div>
        </div>

        {/* Mobile Menu */}
        {navbarOpen && (
          <div className="md:hidden w-full mt-0 bg-[#000c2e] opacity-85 p-4 rounded-lg space-y-4">
            <ul className="flex flex-col space-y-4">
              {menuData.map((menuItem, index) => (
                menuItem.path && (
                  <li key={index}>
                    <Link
                      href={menuItem.path}
                      className={`text-[15px] font-bold block ${
                        pathname === menuItem.path
                          ? "text-[#fff]"
                          : "text-[#fff] hover:text-[#7777fc]"
                      }`}
                      onClick={() => setNavbarOpen(false)}
                    >
                      {menuItem.title}
                    </Link>
                  </li>
                )
              ))}
            </ul>

            <div className="flex justify-start">
              {user ? (
                <span className="text-white font-semibold text-[15px]">
                  {user.username}
                </span>
              ) : (
                <Link
                  href={`https://dashboard.metrixz.com?lang=${locale}`}
                  className="h-[40px] w-fit items-center justify-center space-x-[10px] rounded-[8px] border border-[#5a3aff] bg-[#5a3aff] px-[16px] py-[8px] text-[15px] font-semibold text-[#FFF] hover:border-[#5a3aff] hover:bg-[#00017b] rtl:space-x-reverse flex"
                  onClick={() => setNavbarOpen(false)}
                >
                  <span>{t("signin")}</span>
                  {locale === "en" ? (
                    <FaArrowRightLong size={20} color="white" />
                  ) : (
                    <FaArrowLeftLong size={20} color="white" />
                  )}
                </Link>
              )}
            </div>
          </div>
        )}
      </header>
    </>
  );
};


export default Header;
