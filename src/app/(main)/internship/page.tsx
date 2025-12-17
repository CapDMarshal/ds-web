"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import internshipData from "@/data/internship.json";
import type { InternshipData } from "@/types/internship";

export default function InternshipPage() {
  const data = internshipData as InternshipData;

  // Single carousel state for all positions
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState<'next' | 'prev' | null>(null);

  // Combine all roles from all categories
  const allRoles = [
    ...data.positions.teknisAIData.roles.map(role => ({ ...role, category: 'Teknis / AI & Data' })),
    ...data.positions.desainPengalaman.roles.map(role => ({ ...role, category: 'Desain & Pengalaman Pengguna' })),
    ...data.positions.pengembanganSoftware.roles.map(role => ({ ...role, category: 'Pengembangan Software' })),
    ...data.positions.kreatifKomunikasi.roles.map(role => ({ ...role, category: 'Kreatif & Komunikasi' }))
  ];

  // Responsive items per view logic
  const getItemsPerView = () => {
    if (typeof window !== 'undefined') {
      if (window.innerWidth >= 1024) return 3; // lg and above: 3 cards
      if (window.innerWidth >= 768) return 2;  // md: 2 cards
      return 1; // sm and below: 1 card
    }
    return 3; // default for SSR
  };

  const [itemsPerView, setItemsPerView] = useState(getItemsPerView);
  const maxSlide = Math.max(0, Math.ceil(allRoles.length / itemsPerView) - 1);

  // Handle window resize
  useEffect(() => {
    const handleResize = () => {
      const newItemsPerView = getItemsPerView();
      setItemsPerView(newItemsPerView);
      // Reset to first slide when items per view changes
      setCurrentSlide(0);
      setDirection(null);
    };

    if (typeof window !== 'undefined') {
      window.addEventListener('resize', handleResize);
      return () => window.removeEventListener('resize', handleResize);
    }
  }, []);

  const handleCarouselNav = (navDirection: 'prev' | 'next') => {
    const newMaxSlide = Math.max(0, Math.ceil(allRoles.length / itemsPerView) - 1);
    setDirection(navDirection);
    setCurrentSlide(prev => 
      navDirection === 'next' 
        ? Math.min(prev + 1, newMaxSlide)
        : Math.max(prev - 1, 0)
    );
  };

  const RoleCard = ({ role, index }: { role: any; index: number }) => (
    <motion.div
      key={index}
      className="rounded-2xl p-8 h-[500px] flex flex-col"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      style={{
        background: "linear-gradient(180deg, rgba(255, 255, 255, 0.1) 25%,rgba(35, 110, 152, 1) 100%)",
        border: "2px solid gray",
      }}
    >
      {/* Category Badge */}
      <div className="mb-4">
        <span className="inline-block px-3 py-1 text-xs font-semibold rounded-full bg-blue-600/20 text-blue-300 border border-blue-500/30">
          {role.category}
        </span>
      </div>
      
      <h3 className="text-2xl font-bold text-white mb-6 satoshi-bold">
        {role.title}
      </h3>
      <ul className="list-disc ml-6 space-y-3 text-gray-300 text-base leading-relaxed satoshi-regular flex-grow">
        {role.responsibilities.map((responsibility: string, respIndex: number) => (
          <li key={respIndex}>{responsibility}</li>
        ))}
      </ul>
      <div className="mt-8 flex justify-center">
        <motion.a
          href="https://docs.google.com/forms/d/e/1FAIpQLSftirAvVq06DTW_z2VV2HDgAbNRvDg_2LtR1BUC-uoiUF5EaA/viewform?usp=dialog"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center space-x-2 px-6 py-2 text-white font-bold text-sm rounded-full transition-all duration-300 satoshi-bold"
          style={{
            background: "linear-gradient(94deg, rgba(113, 224, 255, 0.90) -8.2%, rgba(0, 166, 255, 0.90) 50.67%, rgba(0, 100, 255, 0.90) 109.53%)",
            border: "2px solid rgba(113, 224, 255, 0.3)",
          }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <span>Register Now</span>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </motion.a>
      </div>
    </motion.div>
  );

  // New unified carousel component
  const UnifiedCarousel = () => {
    const visibleRoles = allRoles.slice(currentSlide * itemsPerView, (currentSlide + 1) * itemsPerView);
    const currentMaxSlide = Math.max(0, Math.ceil(allRoles.length / itemsPerView) - 1);
    
    // Animation variants based on direction
    const getAnimationVariants = () => {
      if (direction === 'next') {
        return {
          initial: { opacity: 0, x: 100 }, // slide in from right
          animate: { opacity: 1, x: 0 },
          exit: { opacity: 0, x: -100 } // slide out to left
        };
      } else if (direction === 'prev') {
        return {
          initial: { opacity: 0, x: -100 }, // slide in from left
          animate: { opacity: 1, x: 0 },
          exit: { opacity: 0, x: 100 } // slide out to right
        };
      } else {
        return {
          initial: { opacity: 0, x: 0 },
          animate: { opacity: 1, x: 0 },
          exit: { opacity: 0, x: 0 }
        };
      }
    };
    
    // Handle swipe/drag gestures
    const handleDragEnd = (event: any, info: any) => {
      const threshold = 50; // minimum distance for swipe
      
      if (info.offset.x > threshold && currentSlide > 0) {
        // Swipe right - go to previous slide
        handleCarouselNav('prev');
      } else if (info.offset.x < -threshold && currentSlide < currentMaxSlide) {
        // Swipe left - go to next slide
        handleCarouselNav('next');
      }
    };
    
    return (
      <div className="relative">
        {/* Navigation Arrows - Hidden on < xl, visible on xl+ */}
        {allRoles.length > itemsPerView && (
          <>
            <button
              onClick={() => handleCarouselNav('prev')}
              disabled={currentSlide === 0}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-gray-800/80 hover:bg-gray-700/80 disabled:opacity-50 disabled:cursor-not-allowed rounded-full items-center justify-center transition-all duration-300 -translate-x-16 hidden xl:flex"
            >
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={() => handleCarouselNav('next')}
              disabled={currentSlide === currentMaxSlide}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-gray-800/80 hover:bg-gray-700/80 disabled:opacity-50 disabled:cursor-not-allowed rounded-full items-center justify-center transition-all duration-300 translate-x-16 hidden xl:flex"
            >
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </>
        )}
        
        {/* Cards Container with drag support */}
        <div className="overflow-hidden">
          <motion.div
            key={currentSlide}
            initial={getAnimationVariants().initial}
            animate={getAnimationVariants().animate}
            exit={getAnimationVariants().exit}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.1}
            onDragEnd={handleDragEnd}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 cursor-grab active:cursor-grabbing md:cursor-default md:pointer-events-none"
          >
            {visibleRoles.map((role, index) => (
              <div key={`${currentSlide}-${index}`} className="pointer-events-auto">
                <RoleCard role={role} index={index} />
              </div>
            ))}
          </motion.div>
        </div>
        
        {/* Pagination Dots */}
        <div className="flex justify-center mt-8 space-x-2">
          {Array.from({ length: currentMaxSlide + 1 }, (_, index) => (
            <button
              key={index}
              onClick={() => {
                setDirection(index > currentSlide ? 'next' : 'prev');
                setCurrentSlide(index);
              }}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentSlide 
                  ? 'bg-blue-500' 
                  : 'bg-gray-600 hover:bg-gray-500'
              }`}
            />
          ))}
        </div>
        
        {/* Mobile Swipe Hint */}
        {allRoles.length > itemsPerView && (
          <div className="flex justify-center mt-4 xl:hidden">
            <p className="text-gray-400 text-sm satoshi-regular flex items-center space-x-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
              </svg>
              <span>Swipe to navigate</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </p>
          </div>
        )}
      </div>
    );
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.8, ease: "easeOut" as const },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" as const },
    },
  };

  return (
    <div
      id="internship"
      className="min-h-screen background-comp"
      style={{
        backgroundImage: "url('/recruitment-bg.svg')",
        backgroundColor: "#00070F",
        backgroundSize: "auto",
        backgroundPosition: "center top",
        backgroundRepeat: "no-repeat",
      }}
    >

      <motion.section
        className="pt-52 pb-20 px-4 lg:px-4"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        <div className="container mx-auto max-w-6xl">
          {/* Header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h1
              className="text-4xl lg:text-5xl font-bold text-white mb-8 heading-malking"
              style={{
                textShadow: "0px 2px 10px #FFF",
              }}
            >
              SORCERY INTERNSHIP
            </h1>
          </motion.div>

          {/* Container for internship content */}
          <motion.div variants={itemVariants} className="relative">
            {/* Single Card Container */}
            <div
              className="cardcont relative bg-contain bg-center bg-no-repeat overflow-hidden"
              style={{
                    backgroundImage: "url('/internship/card-internship.svg')",
                    minHeight: "500px",
                    backgroundSize: "100% 100%",
                  }}
            >
              {/* Background Ellipse - Top Right */}
              <div
                className="absolute top-50 right-20 w-360 h-360 opacity-100 hidden lg:block"
                style={{
                  backgroundImage: "url('/bg-ellipse.png')",
                  backgroundSize: "contain",
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "top right",
                  zIndex: 1,
                }}
              ></div>

              <div className="relative z-10 px-12 py-16 lg:px-20 lg:py-20">
                {/* Internship Content */}
                <div className="space-y-4 lg:space-y-6">
                  {/* Tujuan Magang Section */}
                  <motion.div variants={cardVariants}>
                    <motion.h2
                      className="text-3xl lg:text-4xl font-bold pb-2 text-white mb-4 satoshi-bold"
                      style={{
                        background:
                          "linear-gradient(90deg, var(--color3-50, #F6F6F7) 0%, var(--Primary-400, #2ECAFF) 30%, var(--Primary-500, #00A6FF) 100%)",
                        backgroundClip: "text",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                      }}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 }}
                    >
                      {data.tujuanMagang.title}
                    </motion.h2>
                    <div className="space-y-4 text-gray-300 text-base lg:text-xl leading-relaxed satoshi-regular text-justify">
                      <p>{data.tujuanMagang.description}</p>
                      <ul className="list-disc ml-6 space-y-2">
                        {data.tujuanMagang.goals.map((goal, index) => (
                          <li key={index}>{goal}</li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>

                  {/* Timeline Section */}
                  <motion.div variants={cardVariants}>
                    <motion.h2
                      className="text-3xl lg:text-4xl font-bold pb-2 text-white mb-4 satoshi-bold"
                      style={{
                        background:
                          "linear-gradient(90deg, var(--color3-50, #F6F6F7) 0%, var(--Primary-400, #2ECAFF) 30%, var(--Primary-500, #00A6FF) 100%)",
                        backgroundClip: "text",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                      }}
                    >
                      {data.timeline.title}
                    </motion.h2>
                    <div className="space-y-4 text-gray-300 text-base lg:text-xl leading-relaxed satoshi-regular">
                      <ul className="list-disc ml-6 space-y-2">
                        {data.timeline.events.map((event, index) => (
                          <li key={index}>
                            <span className="font-semibold satoshi-bold">{event.event}:</span> {event.date}
                          </li>
                        ))}
                          <span className= "text-gray-400">*Rolling Base: lebih cepat, lebih dahulu</span>
                      </ul>
                    </div>
                  </motion.div>

                  {/* Lingkup Pekerjaan Section */}
                  <motion.div variants={cardVariants}>
                    <motion.h2
                      className="text-3xl lg:text-4xl font-bold pb-2 text-white mb-4 satoshi-bold"
                      style={{
                        background:
                          "linear-gradient(90deg, var(--color3-50, #F6F6F7) 0%, var(--Primary-400, #2ECAFF) 30%, var(--Primary-500, #00A6FF) 100%)",
                        backgroundClip: "text",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                      }}
                    >
                      {data.lingkupPekerjaan.title}
                    </motion.h2>
                    <div className="space-y-4 text-gray-300 text-base lg:text-xl leading-relaxed satoshi-regular text-justify">
                      <p>{data.lingkupPekerjaan.description}</p>
                      <ul className="list-disc ml-6 space-y-2">
                        {data.lingkupPekerjaan.tasks.map((task, index) => (
                          <li key={index}>{task}</li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>

                  {/* Durasi & Jam Kerja Section */}
                  <motion.div variants={cardVariants}>
                    <motion.h2
                      className="text-3xl lg:text-4xl font-bold pb-2 text-white mb-4 satoshi-bold"
                      style={{
                        background:
                          "linear-gradient(90deg, var(--color3-50, #F6F6F7) 0%, var(--Primary-400, #2ECAFF) 30%, var(--Primary-500, #00A6FF) 100%)",
                        backgroundClip: "text",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                      }}
                    >
                      {data.durasiJamKerja.title}
                    </motion.h2>
                    <div className="space-y-4 text-gray-300 text-base lg:text-xl leading-relaxed satoshi-regular text-justify">
                      <p>{data.durasiJamKerja.duration}</p>
                      <p>{data.durasiJamKerja.flexibility}</p>
                      <ul className="list-disc ml-6 space-y-2">
                        {data.durasiJamKerja.requirements.map((req, index) => (
                          <li key={index}>{req}</li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>

                  {/* Output yang Diharapkan Section */}
                  <motion.div variants={cardVariants}>
                    <motion.h2
                      className="text-3xl lg:text-4xl font-bold pb-2 text-white mb-4 satoshi-bold"
                      style={{
                        background:
                          "linear-gradient(90deg, var(--color3-50, #F6F6F7) 0%, var(--Primary-400, #2ECAFF) 30%, var(--Primary-500, #00A6FF) 100%)",
                        backgroundClip: "text",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                      }}
                    >
                      {data.outputDiharapkan.title}
                    </motion.h2>
                    <div className="space-y-4 text-gray-300 text-base lg:text-xl leading-relaxed satoshi-regular">
                      <ul className="list-disc ml-6 space-y-2">
                        {data.outputDiharapkan.outputs.map((output, index) => (
                          <li key={index}>{output}</li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>

                  {/* Kualifikasi Peserta Section */}
                  <motion.div variants={cardVariants}>
                    <motion.h2
                      className="text-3xl lg:text-4xl font-bold pb-2 text-white mb-4 satoshi-bold"
                      style={{
                        background:
                          "linear-gradient(90deg, var(--color3-50, #F6F6F7) 0%, var(--Primary-400, #2ECAFF) 30%, var(--Primary-500, #00A6FF) 100%)",
                        backgroundClip: "text",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                      }}
                    >
                      {data.kualifikasiPeserta.title}
                    </motion.h2>
                    <div className="space-y-4 text-gray-300 text-base lg:text-xl leading-relaxed satoshi-regular">
                      <ul className="list-disc ml-6 space-y-2">
                        {data.kualifikasiPeserta.requirements.map((req, index) => (
                          <li key={index}>{req}</li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>

                  {/* Benefit Magang Section */}
                  <motion.div variants={cardVariants}>
                    <motion.h2
                      className="text-3xl lg:text-4xl font-bold pb-2 text-white mb-4 satoshi-bold"
                      style={{
                        background:
                          "linear-gradient(90deg, var(--color3-50, #F6F6F7) 0%, var(--Primary-400, #2ECAFF) 30%, var(--Primary-500, #00A6FF) 100%)",
                        backgroundClip: "text",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                      }}
                    >
                      {data.benefitMagang.title}
                    </motion.h2>
                    <div className="space-y-4 text-gray-300 text-base lg:text-xl leading-relaxed satoshi-regular">
                      <ul className="list-disc ml-6 space-y-2">
                        {data.benefitMagang.benefits.map((benefit, index) => (
                          <li key={index}>{benefit}</li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>

                  {/* Catatan Section */}
                  <motion.div variants={cardVariants}>
                    <motion.h2
                      className="text-3xl lg:text-4xl font-bold pb-2 text-white mb-4 satoshi-bold"
                      style={{
                        background:
                          "linear-gradient(90deg, var(--color3-50, #F6F6F7) 0%, var(--Primary-400, #2ECAFF) 30%, var(--Primary-500, #00A6FF) 100%)",
                        backgroundClip: "text",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                      }}
                    >
                      {data.catatan.title}
                    </motion.h2>
                    <div className="space-y-4 text-gray-300 text-base lg:text-xl leading-relaxed satoshi-regular">
                      <p>{data.catatan.note}</p>
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* All Positions Unified Carousel Section */}
      <motion.section
        className="pt-20 pb-20 px-4 lg:px-4"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        <div className="container mx-auto max-w-6xl">
          {/* Header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h1
              className="text-4xl lg:text-5xl font-bold text-white mb-8 heading-malking"
              style={{
                textShadow: "0px 2px 10px #FFF",
              }}
            >
              AVAILABLE POSITIONS
            </h1>
            <p className="text-xl text-gray-300 satoshi-regular">
              Explore all available internship positions across different departments
            </p>
          </motion.div>

          {/* Unified Carousel Container */}
          <motion.div variants={itemVariants} className="relative">
            <UnifiedCarousel />
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
}
