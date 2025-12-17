'use client';
import React from "react";
import { motion, Variants } from "framer-motion";
import Image from "next/image";

const DataSorcerersVisionMission = () => {
  // Animation variants for different elements
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.5,
        staggerChildren: 0.3
      }
    }
  };

  const slideUpVariants: Variants = {
    hidden: { 
      y: 100, 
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

  const slideInLeftVariants: Variants = {
    hidden: { 
      x: -100, 
      opacity: 0 
    },
    visible: { 
      x: 0, 
      opacity: 1,
      transition: {
        duration: 1.2,
        ease: "easeOut"
      }
    }
  };

  const slideInRightVariants: Variants = {
    hidden: { 
      x: 100, 
      opacity: 0 
    },
    visible: { 
      x: 0, 
      opacity: 1,
      transition: {
        duration: 1.2,
        ease: "easeOut"
      }
    }
  };

  const fadeInVariants: Variants = {
    hidden: { 
      opacity: 0,
      scale: 0.8
    },
    visible: { 
      opacity: 1,
      scale: 1,
      transition: {
        duration: 1.5,
        ease: "easeOut"
      }
    }
  };

  const glowVariants: Variants = {
    hidden: { 
      opacity: 0,
      scale: 0.5
    },
    visible: { 
      opacity: 1,
      scale: 1,
      transition: {
        duration: 2,
        ease: "easeOut"
      }
    }
  };

  return (
    <motion.div 
      className="min-h-screen bg-[#00070F] relative overflow-hidden py-20"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="container mx-auto md:px-24 px-8  relative z-10">
        
        {/* Vision and Mission Layout */}
        <motion.div 
          className="grid grid-cols-1 lg:grid-cols-2 py-32 gap-16 items-start min-h-[80vh]"
          variants={slideUpVariants}
        >
          {/* Vision Section - Left Side */}
          <motion.div 
            className="text-left"
            variants={slideInLeftVariants}
          >
            <motion.h2 
              className="text-4xl lg:text-6xl font-bold bg-gradient-to-r from-cyan-400 to-white bg-clip-text text-transparent mb-8"
              variants={slideUpVariants}
            >
              OUR VISION
            </motion.h2>
            <motion.div 
              className="text-white text-base lg:text-lg leading-relaxed space-y-4"
              variants={slideUpVariants}
            >
              <p>
                We envision a future where AI is not merely a tool, but a 
                catalyst for positive transformation across industries.
              </p>
              <p>
                Through Data Sorcerers, we aim to equip the next 
                generation of AI professionals with the skills, knowledge, 
                and mindset needed to excel in the workplace and 
                contribute to solving real-world challenges.
              </p>
            </motion.div>
          </motion.div>

          {/* Mission Section - Right Side */}
          <motion.div 
            className="text-right lg:self-end"
            variants={slideInRightVariants}
          >
            <motion.h2 
              className="text-4xl lg:text-6xl font-bold mb-8 bg-gradient-to-r from-cyan-400 to-white bg-clip-text text-transparent"
              variants={slideUpVariants}
            >
              OUR MISSION
            </motion.h2>
            <motion.div 
              className="text-white text-base lg:text-lg leading-relaxed space-y-4"
              variants={slideUpVariants}
            >
              <p>
                Data Sorcerers aims to provide deep and accessible AI 
                education that goes beyond the basics. By leveraging our 
                collective experience and expertise, we are committed to 
                creating a learning environment that bridges the gap 
                between academia and industry.
              </p>
              <p>
                We focus on preparing our participants to meet the demands 
                of the job market, ensuring they are not only knowledgeable 
                but also practical and ready to make an impact from day one.
              </p>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Background SVG */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <Image 
          src="/vision-mission-bg.svg" 
          alt="Vision Mission Background" 
          width={1920}
          height={1080}
          className="w-full h-full object-cover"
        />
      </div>
    </motion.div>
  );
};

export default DataSorcerersVisionMission;