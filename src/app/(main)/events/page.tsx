"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const EventsPage = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showAllRecentEvents, setShowAllRecentEvents] = useState(false);
  const events = [
    {
      id: 8,
      title: "Sorcery Gathering #7",
      description:
        "Join us for an exciting event where we explore the latest in technology, innovations, and magical developments. Connect with fellow sorcerers and expand your knowledge in this enchanting gathering.",
      image: "/soga7.jpeg",
      link: "https://s.id/SOGA7",
      isUpcoming: false,
    },
    {
      id: 7,
      title: "Sorcery Gathering #6",
      description:
        "Join us for an exciting event where we explore the latest in technology, innovations, and magical developments. Connect with fellow sorcerers and expand your knowledge in this enchanting gathering.",
      image: "/soga6.3.png",
      link: "https://www.instagram.com/p/DLKwwNsz1C5/",
      isUpcoming: false,
    },
    {
      id: 6,
      title: "Sorcery Workshop",
      description: "A previous workshop on magical programming techniques.",
      image: "/soga6.0.png",
      link: "https://www.instagram.com/p/DLKwwNsz1C5/",
      isUpcoming: false,
    },
    {
      id: 5,
      title: "Tech Camp",
      description: "An intensive technology bootcamp for aspiring developers.",
      image: "/techcamp.png",
      link: "#",
      isUpcoming: false,
    },
    {
      id: 4,
      title: "Gathering #5.3",
      description: "The 5th gathering of our sorcery community.",
      image: "/soga5.3.png",
      link: "#",
      isUpcoming: false,
    },
    {
      id: 3,
      title: "Gathering #5.2",
      description: "The 5th gathering of our sorcery community.",
      image: "/soga5.2.png",
      link: "#",
      isUpcoming: false,
    },
    {
      id: 2,
      title: "Belajar AI",
      description: "A hands-on workshop focused on AI principles.",
      image: "/pkwn.png",
      link: "#",
      isUpcoming: false,
    },
    {
      id: 1,
      title: "Gathering #5",
      description: "The 5th gathering with focus on community building.",
      image: "/soga5.png",
      link: "#",
      isUpcoming: false,
    },
  ];

  // Sort events by ID in descending order (newest first)
  const sortedEvents = [...events].sort((a, b) => b.id - a.id);

  // Get initial upcoming and recent events
  let upcomingEvents = sortedEvents.filter((event) => event.isUpcoming);
  const recentEvents = sortedEvents.filter((event) => !event.isUpcoming);

  // If upcoming events are less than 2, add "Coming Soon" placeholders
  if (upcomingEvents.length < 2) {
    const maxId = Math.max(...events.map((e) => e.id));
    const neededPlaceholders = 2 - upcomingEvents.length;

    for (let i = 0; i < neededPlaceholders; i++) {
      const placeholderEvent = {
        id: maxId + i + 1,
        title: `Coming Soon`,
        description:
          "Coming Soon, stay tuned and follow us on social media for more updates.",
        image: "",
        link: "#",
        isUpcoming: true,
      };
      upcomingEvents.push(placeholderEvent);
    }
  }

  const displayedRecentEvents = showAllRecentEvents
    ? recentEvents
    : recentEvents.slice(0, 3);

  // Auto-slide functionality
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % upcomingEvents.length);
    }, 10000); // 10 seconds

    return () => clearInterval(interval);
  }, [upcomingEvents.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % upcomingEvents.length);
  };

  const prevSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + upcomingEvents.length) % upcomingEvents.length
    );
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" as const },
    },
  };

  return (
    <div
      className="min-h-screen background-comp"
      style={{
        backgroundImage: "url('/event-bg.png')",
        backgroundColor: "#00070F",
        backgroundSize: "auto",
        backgroundPosition: "center top",
        backgroundRepeat: "no-repeat",
      }}
    >

      {/* Upcoming Event Section */}
      <motion.section
        className="pt-52 pb-16 px-4 lg:pt-48 relative"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        <div className="container mx-auto max-w-6xl">
          <motion.div variants={itemVariants} className="text-center mb-12">
            <h1
              className="text-4xl lg:text-5xl font-bold text-white lg:mb-4 heading-malking"
              style={{
                textShadow: "0px 2px 10px #FFF",
              }}
            >
              UPCOMING EVENT
            </h1>
          </motion.div>

          {/* Carousel Container */}
          <motion.div variants={itemVariants} className="relative">
            <div className="relative overflow-hidden rounded-3xl">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide}
                  initial={{ opacity: 0, x: 300 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -300 }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                  className="relative"
                >
                  {/* Card Container */}
                  <div
                    className="cardcont relative bg-contain bg-center bg-no-repeat overflow-hidden"
                    style={{
                      backgroundImage: "url('/card.png')",
                      minHeight: "500px",
                      backgroundSize: "100% 100%",
                    }}
                  >
                    <div className="flex flex-col justify-around lg:flex-row items-center px-8 py-4 lg:p-12 lg:pt-20 h-225 lg:h-135 ">
                      {/* Event Image */}
                      <div className="lg:w-1/3 mb-8 lg:mb-0 lg:mr-8">
                        <div className="relative">
                          {upcomingEvents[currentSlide].image ? (
                            <Image
                              src={upcomingEvents[currentSlide].image}
                              alt={upcomingEvents[currentSlide].title}
                              width={300}
                              height={400}
                              className="w-full h-full rounded-2xl shadow-2xl"
                            />
                          ) : (
                            <div className="w-full h-100 rounded-2xl shadow-2xl bg-gradient-to-br from-gray-800 via-gray-900 to-black border-2 border-dashed border-gray-600 flex flex-col items-center justify-center text-center p-6">
                              <div className="mb-4">
                                <svg
                                  className="w-16 h-16 text-gray-500 mx-auto"
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={1.5}
                                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                                  />
                                </svg>
                              </div>
                              <h3 className="text-2xl font-bold text-gray-300 mb-2 satoshi-bold">
                                Coming Soon
                              </h3>
                              <p className="text-gray-500 text-sm satoshi-regular">
                                Event details will be announced soon
                              </p>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Event Content */}
                      <div className="lg:w-2/3 text-center lg:text-left lg:pl-12">
                        <h1 className="text-3xl lg:text-4xl lg:py-4 font-bold mb-12 satoshi-bold bg-gradient-to-r from-blue-50 via-blue-400 to-blue-500 bg-clip-text text-transparent">
                          {upcomingEvents[currentSlide].title}
                        </h1>
                        <p className="text-gray-300 text-lg leading-relaxed mb-16 satoshi-regular">
                          {upcomingEvents[currentSlide].description}
                        </p>
                        <div className="flex justify-center lg:justify-end">
                          <motion.a
                            href={
                              upcomingEvents[currentSlide].image
                                ? upcomingEvents[currentSlide].link
                                : "#"
                            }
                            {...(upcomingEvents[currentSlide].link !== "#" &&
                              upcomingEvents[currentSlide].image && {
                                target: "_blank",
                                rel: "noopener noreferrer",
                              })}
                            className={`inline-flex items-center space-x-2 px-8 py-3 font-semibold rounded-full transition-all duration-300 satoshi-medium border-2 ${
                              upcomingEvents[currentSlide].image
                                ? "text-white border-cyan-400 hover:shadow-lg"
                                : "text-gray-500 border-gray-600 cursor-not-allowed opacity-50"
                            }`}
                            style={
                              upcomingEvents[currentSlide].image
                                ? {
                                    background:
                                      "linear-gradient(94deg, rgba(113, 224, 255, 0.80) -8.2%, rgba(0, 166, 255, 0.80) 50.67%, rgba(0, 100, 255, 0.80) 109.53%)",
                                  }
                                : {
                                    background:
                                      "linear-gradient(94deg, rgba(107, 114, 128, 0.50) -8.2%, rgba(75, 85, 99, 0.50) 50.67%, rgba(55, 65, 81, 0.50) 109.53%)",
                                  }
                            }
                            whileHover={
                              upcomingEvents[currentSlide].image
                                ? {
                                    scale: 1.05,
                                    boxShadow:
                                      "0 20px 40px rgba(59, 130, 246, 0.3)",
                                  }
                                : {}
                            }
                            whileTap={
                              upcomingEvents[currentSlide].image
                                ? { scale: 0.95 }
                                : {}
                            }
                          >
                            <span>
                              {upcomingEvents[currentSlide].image
                                ? "Register Now"
                                : "Coming Soon"}
                            </span>
                            {upcomingEvents[currentSlide].image ? (
                              <svg
                                className="w-5 h-5"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                                />
                              </svg>
                            ) : (
                              <svg
                                className="w-5 h-5"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                                />
                              </svg>
                            )}
                          </motion.a>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Navigation Arrows - Hidden on small devices, positioned outside on large devices */}
            <button
              onClick={prevSlide}
              className="hidden lg:block absolute left-[-120px] top-1/2 transform -translate-y-1/2 bg-gray-800/80 hover:bg-gray-700/90 text-white p-4 rounded-full transition-all duration-300 backdrop-blur-sm border border-gray-600/50 shadow-lg"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>
            <button
              onClick={nextSlide}
              className="hidden lg:block absolute right-[-120px] top-1/2 transform -translate-y-1/2 bg-gray-800/80 hover:bg-gray-700/90 text-white p-4 rounded-full transition-all duration-300 backdrop-blur-sm border border-gray-600/50 shadow-lg"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>

            {/* Slide Indicators with Navigation Arrows on small devices */}
            <div className="flex justify-center items-center mt-6 space-x-4">
              {/* Left Arrow - Visible only on small devices */}
              <button
                onClick={prevSlide}
                className="lg:hidden bg-gray-800/80 hover:bg-gray-700/90 text-white p-3 rounded-full transition-all duration-300 backdrop-blur-sm border border-gray-600/50 shadow-lg"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>

              {/* Slide Indicators */}
              <div className="flex space-x-2">
                {upcomingEvents.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      index === currentSlide
                        ? "bg-cyan-400"
                        : "bg-gray-600 hover:bg-gray-400"
                    }`}
                  />
                ))}
              </div>

              {/* Right Arrow - Visible only on small devices */}
              <button
                onClick={nextSlide}
                className="lg:hidden bg-gray-800/80 hover:bg-gray-700/90 text-white p-3 rounded-full transition-all duration-300 backdrop-blur-sm border border-gray-600/50 shadow-lg"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Recent Events Section */}
      <motion.section
        className="pb-20 px-4 relative"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="container mx-auto max-w-7xl">
          <motion.div variants={itemVariants} className="text-center mb-12">
            <h2
              className="text-4xl lg:text-5xl font-bold text-white mb-4 heading-malking"
              style={{
                textShadow: "0px 2px 10px #FFF",
              }}
            >
              RECENT EVENT
            </h2>
          </motion.div>

          {/* Recent Events Grid */}
          <motion.div variants={itemVariants} className="mb-12" layout>
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-24 gap-y-16"
              layout
            >
              <AnimatePresence>
                {displayedRecentEvents.map((event, index) => (
                  <motion.div
                    key={event.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -30 }}
                    transition={{
                      duration: 0.4,
                      delay:
                        showAllRecentEvents && index >= 3
                          ? (index - 3) * 0.1
                          : 0,
                      ease: "easeOut",
                    }}
                    whileHover={{ scale: 1.05 }}
                    layout
                    className="relative group cursor-pointer"
                    onClick={() => {
                      if (event.link && event.link !== "#" && event.image) {
                        window.open(event.link, "_blank");
                      }
                    }}
                  >
                    {/* Card Container with Background */}
                    <div
                      className="cardcont relative overflow-hidden rounded-2xl shadow-2xl"
                      style={{
                        backgroundImage: "url('/card.png')",
                        backgroundSize: "100% 100%",
                        backgroundPosition: "center",
                        backgroundRepeat: "no-repeat",
                        minHeight: "450px",
                      }}
                    >
                      <div className="p-6 pt-12 lg:pt-18  flex flex-col items-center text-center h-full justify-center">
                        {/* Event Image with Title Overlay */}
                        <div className="mb-4 relative">
                          {event.image ? (
                            <div className="relative">
                              <Image
                                src={event.image}
                                alt={event.title}
                                width={450}
                                height={450}
                                className="w-80 h-100 object-cover rounded-xl shadow-lg transition-transform duration-300 group-hover:scale-105"
                              />
                              {/* Event Title Overlay - Inside the image */}
                              <div className="absolute inset-0 flex items-end justify-center p-4 rounded-xl">
                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-300 rounded-xl lg:scale-105"></div>
                                <h3 className="relative text-xl font-bold text-white satoshi-bold text-center opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-300 z-10">
                                  {event.title}
                                </h3>
                              </div>
                            </div>
                          ) : (
                            <div className="w-80 h-100 rounded-xl shadow-lg bg-gradient-to-br from-gray-800 via-gray-900 to-black border-2 border-dashed border-gray-600 flex flex-col items-center justify-center text-center p-8 transition-transform duration-300 group-hover:scale-105">
                              <div className="mb-6">
                                <svg
                                  className="w-20 h-20 text-gray-500 mx-auto"
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={1.5}
                                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                                  />
                                </svg>
                              </div>
                              <h3 className="text-2xl font-bold text-gray-300 mb-3 satoshi-bold">
                                {event.title}
                              </h3>
                              <p className="text-gray-500 text-sm satoshi-regular">
                                Event details will be announced soon
                              </p>
                              <div className="mt-4 px-4 py-2 bg-cyan-400/20 rounded-full">
                                <span className="text-cyan-400 text-xs font-semibold satoshi-medium">
                                  COMING SOON
                                </span>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                      {/* Hover Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </motion.div>

          {/* See More/Show Less Button */}
          <motion.div variants={itemVariants} className="text-center">
            <motion.button
              onClick={() => setShowAllRecentEvents(!showAllRecentEvents)}
              className="px-8 py-3 text-cyan-400 font-semibold border-2 border-cyan-400 rounded-full hover:bg-cyan-400 hover:text-black transition-all duration-300 satoshi-medium"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              animate={{
                y: showAllRecentEvents ? 5 : 0,
              }}
              transition={{
                duration: 0.3,
                ease: "easeInOut",
              }}
            >
              {showAllRecentEvents ? "SHOW LESS" : "SEE MORE"}
            </motion.button>
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
};

export default EventsPage;
