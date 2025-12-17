'use client';
import { motion, Variants } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { Instagram, Linkedin } from 'lucide-react';

const Footer = () => {
  const fadeInVariants: Variants = {
    hidden: { 
      opacity: 0, 
      y: 20 
    },
    visible: { 
      opacity: 1, 
      y: 0 
    }
  };

  const containerVariants: Variants = {
    hidden: { 
      opacity: 0 
    },
    visible: { 
      opacity: 1 
    }
  };

  const menuItems = [
    { href: "/", id: "home", label: "Home" },
    { href: "/about", id: "about", label: "About Us" },
    { href: "/events", id: "event", label: "Event" },
    { href: "/achievements", id: "achievement", label: "Achievement" },
    { href: "/partners", id: "partners", label: "Partners" },
    { href: "/contact", id: "contact", label: "Contact" },
  ];

  const legalItems = [
    { href: "/#terms", label: "Terms" },
    { href: "/#privacy", label: "Privacy" },
    { href: "/#cookies", label: "Cookies" },
  ];

  return (
    <footer 
      className=" text-black relative overflow-hidden" 
      style={{ backgroundImage: "url('/bgnoise.svg')" }}
    >
      <div className="absolute inset-0 bg-white opacity-1 z-0"></div>

      <motion.div 
        className="container mx-auto px-4 py-16 relative z-10"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        transition={{
          staggerChildren: 0.1,
          delayChildren: 0.2
        }}
      >
        <div className="grid grid-cols-1 md:grid-cols-3   gap-12 mb-12">
          {/* Brand Section */}
          <motion.div 
            className="space-y-6"
            variants={fadeInVariants}
            transition={{
              duration: 0.6,
              ease: "easeOut"
            }}
          >
            <div className="space-y-2">
              <h1 className="text-4xl md:text-5xl font-bold  heading-malking tracking-wide">
                DATA SORCERERS
              </h1>
              <p className="text-lg font-medium text-red-950">
                Sorcery in Data, Magic in AI!
              </p>
            </div>
            <div className="space-y-2 text-gray-700">
              <p className="leading-relaxed">
                United by curiosity, driven by technology,
              </p>
              <p className="leading-relaxed">
                enchanted by collaboration.
              </p>
            </div>
          </motion.div>

          {/* Menu Section */}
          <motion.div 
            className="space-y-6"
            variants={fadeInVariants}
            transition={{
              duration: 0.6,
              ease: "easeOut"
            }}
          >
            <h3 className="text-xl font-bold text-black">Menu</h3>
            <nav className="space-y-3">
              {menuItems.map((item, index) => (
                <motion.div
                  key={item.href}
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <Link 
                    href={item.href}
                    className="block text-gray-700 hover:text-black transition-colors duration-300 text-lg"
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
          </motion.div>

          {/* Contact Section */}
          <motion.div 
            className="space-y-6"
            variants={fadeInVariants}
            transition={{
              duration: 0.6,
              ease: "easeOut"
            }}
          >
            <h3 className="text-xl font-bold text-black">Contact</h3>
            <div className="space-y-3 text-gray-700">
              <div>
                <p className="font-medium">Contact Person: +62 8572-7246-733</p>
              </div>
              <div>
                <p className="font-medium">Email: datasorcerers@gmail.com</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Section */}
        <motion.div 
          className="border-t border-gray-400 pt-8"
          variants={fadeInVariants}
          transition={{
            duration: 0.6,
            ease: "easeOut"
          }}
        >
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Copyright */}
            <div className="text-gray-600 text-sm order-1 md:order-1 w-full md:w-1/3 text-center md:text-left">
              © DATA SORCERERS 2025. All right reserved
            </div>

            {/* Legal Links */}
            <div className="flex space-x-12 order-2 md:order-2 w-full md:w-1/3 justify-center">
              {legalItems.map((item, index) => (
                <motion.div
                  key={item.href}
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.2 }}
                >
                  <Link 
                    href={item.href}
                    className="text-black font-medium hover:text-gray-700 transition-colors duration-300"
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </div>

            {/* Social Icons */}
            <div className="flex items-center space-x-4 order-3 md:order-3 w-full md:w-1/3 justify-center md:justify-end">
              <motion.a
                href="https://instagram.com/datasorcerers"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
                className="w-10 h-10 border-1 border-black rounded-full flex items-center justify-center text-black  hover:text-white hover:bg-gray-800 transition-colors duration-300"
              >
                <Instagram size={20} />
              </motion.a>
              <motion.a
                href="https://linkedin.com/company/data-sorcerers"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, rotate: -5 }}
                whileTap={{ scale: 0.95 }}
                className="w-10 h-10 border-1 border-black  rounded-full flex items-center justify-center text-black  hover:text-white hover:bg-gray-800 transition-colors duration-300"
              >
                <Linkedin size={20}  />
              </motion.a>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </footer>
  );
};

export default Footer;