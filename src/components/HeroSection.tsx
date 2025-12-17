'use client';
import React from "react";
import Image from "next/image";
import { motion, Variants } from "framer-motion";

const DataSorcerersHero = () => {
  // Animation variants for different elements
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.5,
        staggerChildren: 0.2
      }
    }
  };

  const slideUpVariants: Variants = {
    hidden: { 
      y: 200, 
      opacity: 0 
    },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: {
        duration: 1.2,
        ease: "easeOut"
      }
    }
  };

  const slideUpDelayedVariants: Variants = {
    hidden: { 
      y: 150, 
      opacity: 0 
    },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: {
        duration: 1,
        ease: "easeOut"
      }
    }
  };

  const heroImageVariants: Variants = {
    hidden: { 
      y: 300, 
      opacity: 0
    },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: {
        duration: 1.4,
        ease: "easeOut"
      }
    }
  };

  const glowVariants: Variants = {
    hidden: { 
      opacity: 0,
      y: 200
    },
    visible: { 
      opacity: 1,
      y: 0,
      transition: {
        duration: 1.2,
        ease: "easeOut"
      }
    }
  };

  const buttonVariants: Variants = {
    hidden: { 
      y: 100, 
      opacity: 0 
    },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  return (
    <>
      {/* DESKTOP VERSION - Hidden on mobile */}
      <motion.div 
        className="hidden lg:block h-screen bg-[#00070F] relative overflow-hidden"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="container mx-auto h-full relative">
          {/* Main Heading */}
          <motion.div 
            className="text-center pt-44 relative z-10 heading-malking"
            variants={slideUpVariants}
            transition={{ delay: 0.2 }}
          >
            <h1 className="text-[180px] font-bold text-transparent data-sorcerers-outline leading-[0.9]">
              DATA
              <br />
              SORCERERS
            </h1>
          </motion.div>

          {/* Hero Image Overlay - Positioned at Bottom */}
          <motion.div 
            className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-20"
            variants={heroImageVariants}
            transition={{ delay: 0.8 }}
          >
            <div className="relative">
              <Image
                src="/hero.svg"
                alt="Data Sorcerers Hero Image"
                width={100}
                height={100}
                className="relative z-10 w-full scale-105"
              />

              {/* Blue Circle Shadow */}
              <motion.div
                className="absolute inset-0 transform -translate-x-1/2 -translate-y-1/2 rounded-full"
                style={{
                  top: "50%",
                  left: "50%",
                  width: "800px",
                  height: "800px",
                  background:
                    "radial-gradient(circle, rgba(46, 202, 255, 0.7) 0%, rgba(0,255,255,0) 70%)",
                  filter: "blur(150px)",
                  zIndex: 0,
                }}
                variants={glowVariants}
              />

              {/* White Circle Shadow  */}
              <motion.div
                className="absolute inset-0 transform -translate-x-1/2 -translate-y-1/2 rounded-full"
                style={{
                  top: "50%",
                  left: "50%",
                  width: "500px",
                  height: "500px",
                  background:
                    "radial-gradient(circle, rgba(255,255,255,0.5) 0%, rgba(255,255,255,0) 70%)",
                  filter: "blur(100px)",
                  zIndex: 0,
                  opacity: 0.8,
                }}
                variants={glowVariants}
              />
            </div>
          </motion.div>

          {/* Bottom Content */}
          <motion.div 
            className="absolute bottom-32 left-0 right-0 flex flex-row justify-between mx-24 items-start z-30"
            variants={slideUpDelayedVariants}
          >
            <motion.div 
              className="text-5xl font-bold"
              variants={slideUpDelayedVariants}
            >
              <motion.h2 
                className="mb-1 bg-gradient-to-r from-cyan-400 to-white bg-clip-text text-transparent"
                variants={slideUpVariants}
              >
                SORCERY IN
              </motion.h2>
              <motion.h2 
                className="mb-1 text-cyan-400"
                variants={slideUpVariants}
              >
                DATA,
              </motion.h2>
              <motion.h2 
                className="mb-1 bg-gradient-to-r from-cyan-400 to-white bg-clip-text text-transparent"
                variants={slideUpVariants}
              >
                MAGIC IN
              </motion.h2>
              <motion.h2 
                className="text-cyan-400"
                variants={slideUpVariants}
              >
                AI!
              </motion.h2>
            </motion.div>
            
            <motion.div 
              className="flex flex-col gap-y-6 text-2xl"
              variants={buttonVariants}
              transition={{ delay: 1.2 }}
            >
              <motion.a 
                href="https://docs.google.com/forms/d/e/1FAIpQLSdxkt0hr7jbQUlCmzmEw8E1LmuQ65wWW9M2LtmFap8lDHPUYw/viewform?usp=dialog"
                target="_blank"
                rel="noopener noreferrer"
                className="px-12 py-5 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold rounded-full hover:from-cyan-600 hover:to-blue-600 transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/25 border-2 border-cyan-400 text-center"
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0 20px 40px rgba(6, 182, 212, 0.3)"
                }}
                whileTap={{ scale: 0.95 }}
              >
                JOIN THE SORCERY
              </motion.a>
              
              <motion.button 
                className="px-12 py-5 border-2 border-cyan-400 text-cyan-400 font-semibold rounded-full bg-white/20 hover:bg-cyan-400/10 transition-all duration-300 transform hover:scale-105 text-center"
                whileHover={{ 
                  scale: 1.05,
                  backgroundColor: "rgba(6, 182, 212, 0.1)"
                }}
                whileTap={{ scale: 0.95 }}
              >
                EXPLORE OUR PROJECT
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* MOBILE VERSION - Visible only on mobile */}
      <motion.div 
        className="block lg:hidden h-screen bg-[#00070F] relative overflow-hidden"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Content Container with flex layout */}
        <div className="h-full flex flex-col relative z-10">
          
          {/* Top Content Section */}
          <div className="flex-1 flex flex-col justify-center px-6 pt-32 pb-4">
            
            {/* 1. Main Title - DATA SORCERERS */}
            <motion.div 
              className="text-center mb-6"
              variants={slideUpVariants}
              transition={{ delay: 0.2 }}
            >
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-transparent data-sorcerers-outline leading-[0.9]">
                DATA
                <br />
                SORCERERS
              </h1>
            </motion.div>

            {/* 2. Sub Heading - SORCERY IN DATA, MAGIC IN AI */}
            <motion.div 
              className="text-center mb-8"
              variants={slideUpDelayedVariants}
              transition={{ delay: 0.4 }}
            >
              <motion.h2 
                className="text-lg sm:text-xl md:text-2xl font-bold mb-1 bg-gradient-to-r from-cyan-400 to-white bg-clip-text text-transparent"
                variants={slideUpVariants}
              >
                SORCERY IN DATA,
              </motion.h2>
              <motion.h2 
                className="text-lg sm:text-xl md:text-2xl font-bold mb-1 bg-gradient-to-r from-cyan-400 to-white bg-clip-text text-transparent"
                variants={slideUpVariants}
              >
                MAGIC IN AI!
              </motion.h2>
            </motion.div>

            {/* 3. Buttons */}
            <motion.div 
              className="flex flex-col gap-4 px-4 mb-8"
              variants={buttonVariants}
              transition={{ delay: 0.6 }}
            >
              <motion.a 
                href="https://docs.google.com/forms/d/e/1FAIpQLSdxkt0hr7jbQUlCmzmEw8E1LmuQ65wWW9M2LtmFap8lDHPUYw/viewform?usp=dialog"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full px-6 py-3 sm:px-8 sm:py-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold rounded-full hover:from-cyan-600 hover:to-blue-600 transition-all duration-300 border-2 border-cyan-400 text-sm sm:text-base text-center"
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: "0 10px 25px rgba(6, 182, 212, 0.3)"
                }}
                whileTap={{ scale: 0.98 }}
              >
                JOIN THE SORCERY
              </motion.a>
              
              <motion.button 
                className="w-full px-6 py-3 sm:px-8 sm:py-4 border-2 border-cyan-400 text-cyan-400 font-semibold rounded-full bg-white/20 hover:bg-cyan-400/10 transition-all duration-300 text-sm sm:text-base"
                whileHover={{ 
                  scale: 1.02,
                  backgroundColor: "rgba(6, 182, 212, 0.1)"
                }}
                whileTap={{ scale: 0.98 }}
              >
                EXPLORE OUR PROJECT
              </motion.button>
            </motion.div>
          </div>

          {/* Bottom Hero Image Section */}
          <div className="flex-shrink-0 relative">
            <motion.div 
              className="relative w-full flex justify-center"
              variants={heroImageVariants}
              transition={{ delay: 0.8 }}
            >
              <div className="relative w-3/4 max-w-md sm:max-w-lg md:max-w-xl">
                <Image
                  src="/hero.svg"
                  alt="Data Sorcerers Hero Image"
                  width={400}
                  height={400}
                  className="relative z-10 w-full h-auto object-contain"
                />

                {/* Blue Circle Shadow - Mobile */}
                <motion.div
                  className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 rounded-full"
                  style={{
                    width: "120%",
                    height: "120%",
                    background:
                      "radial-gradient(circle, rgba(46, 202, 255, 0.6) 0%, rgba(0,255,255,0) 70%)",
                    filter: "blur(60px)",
                    zIndex: 0,
                  }}
                  variants={glowVariants}
                />

                {/* White Circle Shadow - Mobile */}
                <motion.div
                  className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 rounded-full"
                  style={{
                    width: "80%",
                    height: "80%",
                    background:
                      "radial-gradient(circle, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0) 70%)",
                    filter: "blur(40px)",
                    zIndex: 0,
                    opacity: 0.8,
                  }}
                  variants={glowVariants}
                />
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </>
  );
};

export default DataSorcerersHero;