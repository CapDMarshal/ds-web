"use client";

import { motion } from "framer-motion";
import { link } from "fs";
import Image from "next/image";

const AchievementPage = () => {
  const achievements = [
    {
      id: 0,
      title: "2nd Place UI/UX National",
      description:
        "Exciting news coming from the House of Data Sorcerers (HoDS) UI/UX! Muchammad Hasbi Ashshiddiqi, an Informatics student from Universitas Teknologi Yogyakarta (UTY) and an active member of HoDS UI/UX, won 2nd place in the national UI/UX competition.",
      image: "/2ndplaceuiux.png",
      link: "https://www.instagram.com/p/DGzipZvJ87_/",
    },
    {
      id: 1,
      title: "Student Exchange UCSI",
      description:
        "Great news coming from the House of Data Sorcerers (HoDS) UI/UX! One of its members, Dea Iswari, who is also a student of the Mathematics Department of UIN Sunan Kalijaga, successfully passed the Student Exchange program at UCSI University Malaysia.",
      image: "/ucsise.png",
      link: "https://www.instagram.com/p/DGzh-rvJiET/",
    },
    {
      id: 2,
      title: "Finalist Hackvidia",
      description:
        "Codename Error team made it to the final round in the Hackathon competition held by HMFI ITB in the Arkavidia 9.0 competition, where for the Hackvidia competition (Hackathon) is followed by more than 70 teams and there are only 10 teams that qualify for the final.",
      image: "/hackvidiafinalist.png",
      link: "#",
    },
    {
      id: 3,
      title: "1st Place UI/UX National",
      description:
        "Good News from our sorcerers Alie Pratama, Zelia Latifah, and Zidan Amikul Afham! They have successfully achieved 1st Place National in the Academic Competition UI/UX organized by Universitas Muhammadiyah Yogyakarta.",
      image: "/1stplaceuiux.png",
      link: "https://www.instagram.com/p/DKCVvzLzTpq/",
    },
    {
      id: 4,
      title: "Pilmapres UTY 2025",
      description:
        "Great news from our sorcerer, With a spell of hard work and a potion of achievement, Ali will proudly represent UTY in the Pilmapres Competition at the LLDIKTI Region V Yogyakarta level!",
      image: "/pilmapres.png",
      link: "https://www.instagram.com/p/DLC099xTXlH/",
    },
    {
      id: 5,
      title: "2nd Place UI/UX National",
      description:
        "Great news from our sorcerer, Sarwo Miju! With a spark of creativity and a spell of precision, Sarwo and his team Expose23 have claimed 2nd Place in the UI/UX DESIGN National Competition SILOGY EXPO 2025, hosted by HIMSIKA, Universitas Singaperbangsa Karawang!",
      image: "/2ndplaceuiux2.png",
      link: "https://www.instagram.com/p/DMdAhYKTSOp/",
    },
    {
      id: 6,
      title: "1st Place Essay National",
      description:
        "Congratulations, Muhammad Yusuf Farhani! A big round of applause to our brilliant mind, Muhammad Yusuf Farhani, for his outstanding achievement in the National Essay Competition held by Bytesfest 2025!",
      image: "/1stplaceessay.webp",
      link: "https://www.instagram.com/p/DMxsZiWT0yH/",
    },
    {
      id: 7,
      title: "Rising Changemaker Award 2025",
      description:
        "Exciting news from our realm of innovation! Data Sorcerers has been nominated for the Rising Changemaker Award 2025 under the STEAM category, an initiative by PKB to celebrate youth-led impact across Indonesia!",
      image: "/changemaker2025.webp",
      link: "https://www.instagram.com/p/DM2z3DszP7b/?img_index=1",
    },
    {
      id: 8,
      title: "1st Place UI/UX National",
      description:
        "We're beyond proud to announce that UI/UX DOENK TEAM from Data Sorcerers has officially claimed 1st Place at the UI/UX National Competition hosted by Universitas Muhammadiyah Tangerang.",
      image: "/1stuiux-2.png",
      link: "https://www.instagram.com/p/DOoCtugk-cq/",
    },
  ];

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
        backgroundImage: "url('/contact-bg.svg')",
        backgroundColor: "#00070F",
        backgroundSize: "auto",
        backgroundPosition: "center top",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Hero Section */}
      <motion.section
        className="pt-52 pb-2 px-4 lg:pt-48 relative"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        <div className="container mx-auto max-w-6xl text-center">
          <motion.div variants={itemVariants} className="mb-16">
            <p className="text-3xl text-gray-300 max-w-4xl mx-auto leading-relaxed satoshi-regular">
              Each achievement is a magical artifact we've crafted together.
              From competitions to real-world creations, these are the enchanted
              footprints we've left behind.
            </p>
          </motion.div>
        </div>
      </motion.section>

      {/* Achievements Section */}
      <motion.section
        className="pb-20 px-4 relative"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="container mx-auto max-w-6xl">
          <div className="space-y-12">
            {[...achievements].reverse().map((achievement, index) => (
              <motion.div
                key={achievement.id}
                variants={itemVariants}
                className="relative"
              >
                {/* Card Container using card.png */}
                <div
                  className="cardcont relative bg-contain bg-center bg-no-repeat overflow-hidden"
                  style={{
                    backgroundImage: "url('/card.png')",
                    minHeight: "500px",
                    backgroundSize: "100% 100%",
                  }}
                >
                  {/* Content */}
                  <div className="relative z-10 flex flex-col lg:flex-row items-center h-full p-8 pt-10 lg:p-12 lg:pt-24">
                    {/* Achievement Image */}
                    <div className="lg:w-1/3 mb-8 lg:mb-0 lg:mr-8">
                      <div className="relative w-full max-w-sm mx-auto">
                        <motion.div
                          whileHover={{ scale: 1.05 }}
                          transition={{ type: "spring", stiffness: 300 }}
                        >
                          <Image
                            src={achievement.image}
                            alt={achievement.title}
                            width={300}
                            height={400}
                            className="w-auto h-full rounded-2xl shadow-2xl"
                          />
                        </motion.div>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="lg:w-2/3 text-center lg:text-left">
                      <motion.h2
                        className="text-3xl lg:text-4xl font-bold text-white mb-6 satoshi-bold"
                        style={{
                          background:
                            "linear-gradient(90deg, var(--color3-50, #F6F6F7) 0%, var(--Primary-400, #2ECAFF) 70.19%, var(--Primary-500, #00A6FF) 100%)",
                          backgroundClip: "text",
                          WebkitBackgroundClip: "text",
                          WebkitTextFillColor: "transparent",
                        }}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                      >
                        {achievement.title}
                      </motion.h2>

                      <motion.p
                        className="text-gray-300 text-lg leading-relaxed mb-8 satoshi-regular"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 }}
                      >
                        {achievement.description}
                      </motion.p>

                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="flex justify-center lg:justify-end"
                      >
                        <motion.a
                          href={achievement.link || "#"}
                          className="inline-flex items-center space-x-2 px-8 py-3 text-white font-semibold rounded-full hover:shadow-lg transition-all duration-300 satoshi-medium border-2 border-cyan-400"
                          style={{
                            background:
                              "linear-gradient(94deg, rgba(113, 224, 255, 0.80) -8.2%, rgba(0, 166, 255, 0.80) 50.67%, rgba(0, 100, 255, 0.80) 109.53%)",
                          }}
                          whileHover={{
                            scale: 1.05,
                            boxShadow: "0 20px 40px rgba(59, 130, 246, 0.3)",
                          }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <span>Learn More</span>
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
                        </motion.a>
                      </motion.div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>
    </div>
  );
};

export default AchievementPage;
