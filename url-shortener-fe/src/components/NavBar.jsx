import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { IoIosMenu } from "react-icons/io";
import { RxCross2 } from "react-icons/rx";
import { useStoreContext } from "../contextApi/ContextApi";
import { motion, AnimatePresence } from "framer-motion";

// Wrap Link with motion
const MotionLink = motion(Link);

const Navbar = () => {
  const navigate = useNavigate();
  const { token, setToken } = useStoreContext();
  const path = useLocation().pathname;
  const [navbarOpen, setNavbarOpen] = useState(false);

  const onLogOutHandler = () => {
    setToken(null);
    localStorage.removeItem("JWT_TOKEN");
    navigate("/login");
  };

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    token && { name: "Dashboard", path: "/dashboard" },
  ].filter(Boolean);

  return (
    <div className="h-16 sticky top-0 z-50 backdrop-blur-xl bg-[rgba(15,23,42,0.7)] border-b border-cyan-500/10 shadow-[0_4px_30px_rgba(0,0,0,0.3)]">
      <div className="lg:px-14 sm:px-8 px-4 h-full flex items-center justify-between">
        {/* Logo */}
        <Link to="/">
          <h1 className="font-extrabold text-2xl sm:text-3xl bg-gradient-to-r from-[#00fff7] to-[#ff00d4] bg-clip-text text-transparent italic tracking-wider drop-shadow-lg">
            Shortalytics
          </h1>
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden sm:flex gap-8 items-center">
          {navLinks.map((link, idx) => (
            <motion.li
              key={idx}
              whileHover={{ y: -2, scale: 1.05 }}
              className="relative"
            >
              <Link
                to={link.path}
                className={`font-medium transition-all duration-300 ${
                  path === link.path
                    ? "text-cyan-400"
                    : "text-gray-300 hover:text-cyan-300"
                }`}
              >
                {link.name}
                {path === link.path && (
                  <motion.span
                    layoutId="underline"
                    className="absolute -bottom-1 left-0 w-full h-[2px] bg-gradient-to-r from-[#00fff7] to-[#ff00d4] rounded-full shadow-[0_0_8px_#ff00d4]"
                  />
                )}
              </Link>
            </motion.li>
          ))}

          {!token && (
            <MotionLink
              to="/register"
              whileHover={{ scale: 1.05 }}
              className="px-4 py-2 rounded-xl font-semibold text-white bg-gradient-to-r from-[#00fff7] to-[#ff00d4] hover:opacity-90 transition-all duration-200 shadow-xl shadow-[#00fff7]/40"
            >
              SignUp
            </MotionLink>
          )}
          {token && (
            <motion.button
              onClick={onLogOutHandler}
              whileHover={{ scale: 1.05 }}
              className="px-4 py-2 rounded-xl font-semibold text-white bg-gradient-to-r from-[#00fff7] to-[#ff00d4] hover:opacity-90 transition-all duration-200 shadow-xl shadow-[#ff00d4]/40"
            >
              LogOut
            </motion.button>
          )}
        </ul>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setNavbarOpen(!navbarOpen)}
          className="sm:hidden flex items-center"
        >
          {navbarOpen ? (
            <RxCross2 className="text-white text-3xl drop-shadow-md" />
          ) : (
            <IoIosMenu className="text-white text-3xl drop-shadow-md" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {navbarOpen && (
          <motion.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="sm:hidden flex flex-col gap-4 px-6 py-6 bg-[rgba(15,23,42,0.9)] text-white shadow-lg rounded-b-2xl backdrop-blur-lg"
          >
            {navLinks.map((link, idx) => (
              <motion.li
                key={idx}
                whileHover={{ scale: 1.03 }}
                onClick={() => setNavbarOpen(false)}
              >
                <Link
                  to={link.path}
                  className={`block font-medium text-lg ${
                    path === link.path ? "text-cyan-400" : "hover:text-cyan-300"
                  }`}
                >
                  {link.name}
                </Link>
              </motion.li>
            ))}

            {!token && (
              <MotionLink
                to="/register"
                onClick={() => setNavbarOpen(false)}
                whileHover={{ scale: 1.05 }}
                className="px-4 py-2 rounded-xl font-semibold text-center text-white bg-gradient-to-r from-[#00fff7] to-[#ff00d4] hover:opacity-90 transition-all duration-200 shadow-xl shadow-[#00fff7]/40"
              >
                SignUp
              </MotionLink>
            )}

            {token && (
              <motion.button
                onClick={() => {
                  onLogOutHandler();
                  setNavbarOpen(false);
                }}
                whileHover={{ scale: 1.05 }}
                className="px-4 py-2 rounded-xl font-semibold text-white bg-gradient-to-r from-[#00fff7] to-[#ff00d4] hover:opacity-90 transition-all duration-200 shadow-xl shadow-[#ff00d4]/40"
              >
                LogOut
              </motion.button>
            )}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Navbar;
