"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { ShoppingBag, ChevronDown } from "lucide-react";
import { useLogout } from "@/hooks/useAuth";

const NavbarDash = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const pathname = usePathname();
  const logout = useLogout();

  // PERBAIKAN: Menggunakan path bendera yang benar untuk setiap bahasa
  // const languages = [
  //   { code: "ENG", label: "English", flag: "/flag/ENG.svg" },
  //   { code: "IND", label: "Indonesia", flag: "/flag/ENG.svg" },
  //   { code: "JPN", label: "日本語", flag: "/flag/ENG.svg" },
  // ];

  // const [isLangOpen, setIsLangOpen] = useState(false);
  // const [selectedLangCode, setSelectedLangCode] = useState("ENG");
  // const langDropdownRef = useRef<HTMLDivElement>(null);

  // const selectedLanguage = languages.find(
  //   (lang) => lang.code === selectedLangCode
  // )!;

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  // useEffect(() => {
  //   const handleClickOutside = (event: MouseEvent) => {
  //     if (
  //       langDropdownRef.current &&
  //       !langDropdownRef.current.contains(event.target as Node)
  //     ) {
  //       setIsLangOpen(false);
  //     }
  //   };
  //   document.addEventListener("mousedown", handleClickOutside);
  //   return () => {
  //     document.removeEventListener("mousedown", handleClickOutside);
  //   };
  // }, []);

  // Initial active section setup based on pathname
  useEffect(() => {
    if (pathname === "/") {
      setActiveSection("home");
    } else if (pathname.startsWith("/dashboard")) {
      setActiveSection("about");
    } else if (pathname.startsWith("/events")) {
      setActiveSection("event");
    } else if (pathname.startsWith("/achievements")) {
      setActiveSection("achievement");
    } else if (pathname.startsWith("/contact")) {
      setActiveSection("contact");
    } else if (pathname.startsWith("/partners")) {
      setActiveSection("partners");
    } else if (pathname.startsWith("/internship")) {
      setActiveSection("internship");
    } else if (pathname.startsWith("/leaderboard")) {
      setActiveSection("leaderboard");
    } else {
      setActiveSection("home");
    }
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }

      // Only do section detection on homepage
      if (pathname === "/") {
        const sections = [
          "home",
          "about",
          "event",
          "achievement",
          "partners",
          "internship",
          "contact",
        ];
        const sectionElements = sections.map((id) =>
          document.getElementById(id)
        );
        const currentPosition = window.scrollY + 100;

        for (let i = sectionElements.length - 1; i >= 0; i--) {
          const section = sectionElements[i];
          if (section && section.offsetTop <= currentPosition) {
            if (activeSection !== sections[i]) {
              setActiveSection(sections[i]);
            }
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    // Initial call to set correct scroll state
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [pathname, scrolled, activeSection]);

  const navItemVariants: Variants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.1,
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  const menuVariants = {
    hidden: { opacity: 0, y: -20, height: 0 },
    visible: {
      opacity: 1,
      y: 0,
      height: "auto",
      transition: {
        duration: 0.3,
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
    exit: {
      opacity: 0,
      y: -20,
      height: 0,
      transition: {
        duration: 0.2,
      },
    },
  };

  const menuItemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.3 },
    },
    exit: {
      opacity: 0,
      x: -20,
      transition: { duration: 0.2 },
    },
  };

  const navItems = [
    { href: "/dashboard", id: "home", label: "Home" },
    { href: "/about", id: "mE", label: "About Us" },
    { href: "/events", id: "event", label: "Event" },
    { href: "/achievements", id: "achievement", label: "Achievement" },
    { href: "/partners", id: "partners", label: "Partners" },
    { href: "/contact", id: "contact", label: "Contact" },
    { href: "/leaderboard", id: "leaderboard", label: "Leaderboard" },
  ];

  return (
    <div className="fixed top-0 left-0 right-0 z-50 w-screen">
      <motion.nav
        className={`transition-all duration-300 ${
          scrolled
            ? "bg-white/10 backdrop-blur-md mx-4 md:mx-25 px-2 mt-2 rounded-full shadow-lg"
            : "bg-transparent px-24 py-4"
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{
          type: "spring",
          stiffness: 100,
          damping: 20,
          duration: 0.8,
        }}
      >
        <div className={`container mx-auto px-4 ${scrolled ? "px-6" : ""}`}>
          <div className="flex justify-between items-center h-20 md:h-16 lg:h-20">
            <div className="flex-1 flex justify-start">
              <motion.div
                className="flex items-center"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
              >
                <Link href="/" className="flex items-center">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center"
                  >
                    <Image src="/logo.svg" alt="Logo" width={64} height={64} />
                  </motion.div>
                </Link>
              </motion.div>
            </div>

            <div className="hidden lg:flex flex-1 justify-center items-center space-x-8">
              {navItems.map((item, i) => (
                <motion.div
                  key={item.href}
                  variants={navItemVariants}
                  initial="hidden"
                  animate="visible"
                  transition={{ delay: i * 0.1 }}
                >
                  <Link
                    href={item.href}
                    className={`whitespace-nowrap text-base transition-colors duration-300 ${
                      activeSection === item.id
                        ? "text-white font-bold"
                        : "text-gray-300 font-medium"
                    } hover:text-white`}
                  >
                    <motion.span
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {item.label}
                    </motion.span>
                  </Link>
                </motion.div>
              ))}
            </div>

            

            <div className="hidden lg:flex flex-1 justify-end items-center space-x-4">
              <motion.div
                className="flex items-center space-x-4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
              >
                <Link href="/dashboard/profile">
                  <motion.img
                    src="/gg_profile.svg"
                    whileHover={{
                      scale: 1.3,
                      boxShadow: "0px 0px 0px rgb(249,115,22)",
                    }}
                    whileTap={{ scale: 0.95 }}
                    className=" text-white font-bold px-8 py-2 rounded-full cursor-pointer"
                  >
                    
                  </motion.img>
                </Link>
                <motion.button
                  onClick={logout}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gradient-to-r from-red-500 to-red-600 text-white font-semibold px-6 py-2 rounded-full hover:from-red-600 hover:to-red-700 transition-all"
                >
                  Logout
                </motion.button>
              </motion.div>
            </div>

            <motion.div
              className="lg:hidden flex items-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              <motion.button
                className="outline-none mobile-menu-button"
                onClick={toggleMenu}
                whileTap={{ scale: 0.9 }}
              >
                <svg
                  className="w-6 h-6 text-white"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  {isMenuOpen ? (
                    <path d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </motion.button>
            </motion.div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Tetap Sama */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            className="lg:hidden fixed top-24 w-screen left-0 right-0 z-40"
            variants={menuVariants} 
          >
            <motion.div
              className={`mx-4 md:mx-12 bg-white/10 backdrop-blur-md shadow-lg rounded-2xl border border-white/20`}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <div className="px-4 py-6 space-y-4">
                {navItems.map((item, i) => (
                  <motion.div
                    key={item.href}
                    variants={menuItemVariants}
                    custom={i}
                  >
                    <Link
                      href={item.href}
                      className={`block px-4 py-2 rounded-lg transition-colors ${
                        activeSection === item.id
                          ? "text-white font-bold bg-white/20"
                          : "text-gray-300 hover:bg-white/10 hover:text-white"
                      }`}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                ))}
                <motion.div
                  variants={menuItemVariants}
                  className="pt-4 border-t border-white/20 space-y-2"
                >
                  <Link
                    href="/dashboard/profile"
                    className="flex justify-center items-center px-4 py-2 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-medium rounded-lg hover:bg-yellow-400"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    PROFILE
                  </Link>
                  <motion.button
                    onClick={() => {
                      setIsMenuOpen(false);
                      logout();
                    }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full flex justify-center items-center px-4 py-2 bg-gradient-to-r from-red-500 to-red-600 text-white font-medium rounded-lg hover:from-red-600 hover:to-red-700"
                  >
                    LOGOUT
                  </motion.button>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default NavbarDash;
