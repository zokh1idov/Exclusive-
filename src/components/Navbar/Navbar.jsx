import { useState } from "react";
import {
  FiHeart,
  FiSearch,
  FiShoppingCart,
  FiUser,
  FiShoppingBag,
  FiXCircle,
  FiStar,
  FiLogOut,
  FiMenu,
  FiX,
} from "react-icons/fi";
import { Link, NavLink } from "react-router-dom";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false); // user dropdown
  const [menuOpen, setMenuOpen] = useState(false); // mobil burger menu
  const [searchOpen, setSearchOpen] = useState(false); // mobil search qatori

  return (
    <>
      <header className="w-full font-sans">
        <div className="bg-gradient-to-r from-black via-[#1a1a1a] to-black text-white text-[11px] sm:text-xs py-2.5 sm:py-3 px-4 sm:px-12">
          <div className="container_1200 flex items-center justify-center sm:justify-between gap-2">
            <div className="flex-1 text-center sm:pl-16 md:pl-24 truncate">
              <span className="hidden xs:inline">
                Summer Sale For All Swim Suits And Free Express Delivery -
              </span>
              <span className="xs:hidden">Summer Sale -</span>{" "}
              <span className="font-semibold text-[#DB4444]">OFF 50%!</span>
              <Link
                to={"/Detail"}
                className="font-semibold underline ml-2 hover:opacity-80 whitespace-nowrap"
              >
                ShopNow
              </Link>
            </div>
            <div className="hidden sm:flex items-center gap-1 cursor-pointer shrink-0">
              <span>English</span>
              <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
              </svg>
            </div>
          </div>
        </div>

        <div className="border-b border-gray-300">
          <div className="container_1200 px-4 sm:px-12 py-4 sm:pt-10 sm:pb-4 flex items-center justify-between gap-3">
            <button
              onClick={() => setMenuOpen((v) => !v)}
              className="md:hidden text-2xl text-black shrink-0 cursor-pointer"
              aria-label="Menu"
            >
              {menuOpen ? <FiX /> : <FiMenu />}
            </button>

            <Link
              to={"/"}
              className="text-xl sm:text-2xl font-bold tracking-wide text-black shrink-0"
            >
              Exclusive
            </Link>

            <nav className="hidden md:flex items-center space-x-12 text-base text-black">
              <NavLink to={"/"} className="hover:border-b-2">
                Home
              </NavLink>
              <NavLink
                to={"/contact"}
                className="hover:text-gray-600 hover:border-b-2  transition-colors"
              >
                Contact
              </NavLink>
              <NavLink
                to={"/about"}
                className="hover:text-gray-600 hover:border-b-2  transition-colors"
              >
                About
              </NavLink>
              <NavLink
                to={"/signUp"}
                className="hover:text-gray-600 hover:border-b-2  transition-colors"
              >
                Sign Up
              </NavLink>
            </nav>

            <div className="flex items-center gap-3 sm:gap-6">
              <Link
                to={"/Like"}
                className="hidden sm:flex relative items-center bg-gray-100 rounded px-3 py-2 text-xs w-60"
              >
                <input
                  type="text"
                  placeholder="What are you looking for?"
                  className="bg-transparent outline-none w-full pr-6 text-black placeholder-gray-500"
                />
                <FiSearch />
              </Link>

              <button
                onClick={() => setSearchOpen((v) => !v)}
                className="sm:hidden text-xl text-black cursor-pointer"
                aria-label="Search"
              >
                <FiSearch />
              </button>

              <Link to={"/Like"} className="cursor-pointer text-lg sm:text-base">
                <FiHeart />
              </Link>
              <Link to={"/Cart"} className="cursor-pointer text-lg sm:text-base">
                <FiShoppingCart />
              </Link>
              <div className="relative">
                <button
                  onClick={() => setIsOpen(!isOpen)}
                  className="cursor-pointer bg-[#DB4444] p-1.5 rounded-full text-white text-[18px] sm:text-[20px]"
                >
                  <FiUser />
                </button>

                {isOpen && (
                  <>
                    <div
                      className="fixed inset-0 z-40"
                      onClick={() => setIsOpen(false)}
                    />

                    <div className="absolute right-0 top-10 z-50">
                      <div className="w-64 sm:w-72 rounded bg-[#69606A] from-[#B9B4BC] to-[#221A29] py-6 px-6 sm:px-7 shadow-2xl">
                        <div className="flex flex-col gap-5 sm:gap-6">
                          <Link
                            to="/Account"
                            onClick={() => setIsOpen(false)}
                            className="flex items-center gap-4 text-white text-base sm:text-[20px] cursor-pointer"
                          >
                            <FiUser className="text-2xl sm:text-[28px]" />
                            <span>Manage My Account</span>
                          </Link>

                          <div
                          onClick={() => setIsOpen(false)}
                          className="flex items-center gap-4 text-white text-base sm:text-[20px] cursor-pointer">
                            <FiShoppingBag className="text-2xl sm:text-[28px]" />
                            <span>My Order</span>
                          </div>

                          <div 
                          onClick={() => setIsOpen(false)}
                          className="flex items-center gap-4 text-white text-base sm:text-[20px] cursor-pointer">
                            <FiXCircle className="text-2xl sm:text-[28px]" />
                            <span>My Cancellations</span>
                          </div>

                          <div 
                          onClick={() => setIsOpen(false)}
                          className="flex items-center gap-4 text-white text-base sm:text-[20px] cursor-pointer">
                            <FiStar className="text-2xl sm:text-[28px]" />
                            <span>My Reviews</span>
                          </div>

                          <button 
                          onClick={() => setIsOpen(false)}
                          className="flex items-center gap-4 text-white text-base sm:text-[20px] text-left cursor-pointer">
                            <FiLogOut className="text-2xl sm:text-[28px]" />
                            <span>Logout</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>

          {searchOpen && (
            <div className="sm:hidden px-4 pb-3">
              <div className="relative flex items-center bg-gray-100 rounded px-3 py-2 text-sm">
                <input
                  type="text"
                  autoFocus
                  placeholder="What are you looking for?"
                  className="bg-transparent outline-none w-full pr-6 text-black placeholder-gray-500 "
                />
                <FiSearch />
              </div>
            </div>
          )}

          {menuOpen && (
            <nav className="  md:hidden flex flex-col px-4 pb-4 gap-4 text-black text-base border-t border-gray-200 pt-4">
              <NavLink className="cursor-pointer" to={"/"} onClick={() => setMenuOpen(false)}>
                Home
              </NavLink>
              <NavLink className="cursor-pointer" to={"/contact"} onClick={() => setMenuOpen(false)}>
                Contact
              </NavLink>
              <NavLink className="cursor-pointer" to={"/about"} onClick={() => setMenuOpen(false)}>
                About
              </NavLink>
              <NavLink className="cursor-pointer" to={"/signUp"} onClick={() => setMenuOpen(false)}>
                Sign Up
              </NavLink>
            </nav>
          )}
        </div>
      </header>
    </>
  );
}
export default Navbar;