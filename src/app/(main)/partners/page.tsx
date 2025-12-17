"use client";

import { motion, Variants } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const PartnersPage = () => {
  // Daftar mitra kampus
  const campusPartners = [
    {
      id: 1,
      name: "Universitas Nahdlatul Ulama Yogyakarta",
      image: "/unu.png",
      link: "https://unu-jogja.ac.id/",
      width: 400,
    },
    {
      id: 2,
      name: "Massachusetts Institute of Technology",
      image: "/mit.png",
      link: "https://web.mit.edu/",
      width: 500,
    },
  ];

  // DATA DIPISAHKAN: Menjadi dua kategori
  const professionalPartners = [
    {
      id: 1,
      name: "Nvidia",
      image: "/navantia.png",
      link: "https://www.nvidia.com/",
    },
    {
      id: 2,
      name: "IBM",
      image: "/sinarmas.png",
      link: "https://www.ibm.com/",
    },
    {
      id: 3,
      name: "Google",
      image: "/cloud.png",
      link: "https://www.google.com/",
    },
    {
      id: 4,
      name: "Microsoft Azure",
      image: "/azure.png",
      link: "https://azure.microsoft.com/",
    },
    {
      id: 5,
      name: "Samsung",
      image: "/samsung.png",
      link: "https://www.samsung.com/",
    },
    {
      id: 6,
      name: "PhinCon",
      image: "/ust.png",
      link: "https://www.phincon.com/",
    },
    { id: 7, name: "UCRang", image: "/ucrang.png", link: "#" }, // Link bisa disesuaikan
  ];

  const communityPartners = [
    {
      id: 8,
      name: "Microsoft",
      image: "/ibm.png",
      link: "https://www.microsoft.com/",
    },
    {
      id: 9,
      name: "Dicoding",
      image: "/nvidia.png",
      link: "https://www.dicoding.com/",
    },
    {
      id: 10,
      name: "Google Developer Groups",
      image: "/table.png",
      link: "https://gdg.community.dev/",
    },
    {
      id: 11,
      name: "Intel",
      image: "/tri.png",
      link: "https://www.intel.com/",
    },
    {
      id: 12,
      name: "AWS",
      image: "/yri.png",
      link: "https://aws.amazon.com/",
    },
    {
      id: 13,
      name: "Oracle",
      image: "/unisula.png",
      link: "https://www.oracle.com/",
    },
    {
      id: 14,
      name: "Apple Developer",
      image: "/hmunu.png",
      link: "https://developer.apple.com/",
    },
  ];

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" as const },
    },
  };

  const marqueeLeftVariants: Variants = {
    animate: {
      x: ["0%", "-50%"],
      transition: {
        ease: "linear",
        duration: 50,
        repeat: Infinity,
      },
    },
  };

  const marqueeRightVariants: Variants = {
    animate: {
      x: ["-50%", "0%"],
      transition: {
        ease: "linear",
        duration: 50,
        repeat: Infinity,
      },
    },
  };

  return (
    <div
      className="min-h-screen background-comp overflow-x-hidden"
      style={{
        backgroundImage: "url('/bgpartners.svg')",
        backgroundColor: "#00070F",
        backgroundSize: "auto",
        backgroundPosition: "center top",
        backgroundRepeat: "no-repeat",
      }}
    >

      <motion.section
        className="pt-52 pb-20"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        <div className="container mx-auto max-w-6xl px-4 lg:px-8">
          {/* Teks Pengantar */}
          <motion.div
            variants={itemVariants}
            className="text-center mb-20 max-w-4xl mx-auto"
          >
            <p className="text-white text-lg lg:text-2xl leading-relaxed satoshi-regular">
              No magic grows alone. With students, professionals, and allies
              from distant realms, we forge alliances to shape a future where AI
              becomes a force for good.
            </p>
          </motion.div>

          {/* Mitra Kampus */}
          <motion.div variants={itemVariants} className="mb-24">
            <h2
              className="text-4xl lg:text-5xl font-bold text-white text-center mb-12 heading-malking"
              style={{ textShadow: "0px 2px 10px #FFF" }}
            >
              CAMPUS PARTNERS
            </h2>
            <div className="flex justify-center w-3/4 items-center gap-4 p-8 lg:p-8 bg-gradient-to-t from-cyan-600/20 to-transparent rounded-2xl mx-auto">
              {campusPartners.map((partner) => (
                <motion.a
                  key={partner.id}
                  href={partner.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-all duration-300"
                  whileHover={{ scale: 1.05 }}
                >
                  <Image
                    src={partner.image}
                    alt={partner.name}
                    height={400}
                    width={partner.width}
                    className="object-contain"
                  />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Judul Mitra Komunitas & Profesional */}
          <motion.div variants={itemVariants} className="mb-16">
            <h2
              className="text-4xl lg:text-5xl font-bold text-white text-center heading-malking"
              style={{ textShadow: "0px 2px 10px #FFF" }}
            >
              COMMUNITY AND PROFESSIONALS
            </h2>
          </motion.div>
        </div>

        {/* Marquee untuk Mitra - 2 Baris Terpisah */}
        <div className="w-full flex flex-col gap-4 lg:gap-6">
          {/* Baris 1: KOMUNITAS - Bergerak ke Kanan */}
          <div className="w-full overflow-hidden">
            <motion.div
              className="flex gap-4 lg:gap-6 w-max"
              variants={marqueeRightVariants}
              animate="animate"
            >
              {[...communityPartners, ...communityPartners].map(
                (partner, index) => (
                  <div key={index} className="flex-shrink-0">
                    {/* KODE DIPERBAIKI: Menghapus legacyBehavior dan <a> */}
                    <Link
                      href={partner.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-40 h-28 bg-gradient-to-t from-cyan-600/20 to-transparent rounded-2xl flex justify-center items-center p-4"
                      title={partner.name}
                    >
                      <Image
                        src={partner.image}
                        alt={partner.name}
                        width={100}
                        height={100}
                        className="object-contain max-h-full max-w-full hover:grayscale-0 transition-all duration-300"
                      />
                    </Link>
                  </div>
                )
              )}
            </motion.div>
          </div>
          {/* Baris 2: PROFESIONAL - Bergerak ke Kiri */}
          <div className="w-full overflow-hidden">
            <motion.div
              className="flex gap-4 lg:gap-6 w-max"
              variants={marqueeLeftVariants}
              animate="animate"
            >
              {[...professionalPartners, ...professionalPartners].map(
                (partner, index) => (
                  <div key={index} className="flex-shrink-0">
                    {/* KODE DIPERBAIKI: Menghapus legacyBehavior dan <a> */}
                    <Link
                      href={partner.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-40 h-28 bg-gradient-to-t from-cyan-600/20 to-transparent rounded-2xl flex justify-center items-center p-4"
                      title={partner.name}
                    >
                      <Image
                        src={partner.image}
                        alt={partner.name}
                        width={100}
                        height={100}
                        className="object-contain max-h-full max-w-full hover:grayscale-0 transition-all duration-300"
                      />
                    </Link>
                  </div>
                )
              )}
            </motion.div>
          </div>
        </div>
      </motion.section>
    </div>
  );
};

export default PartnersPage;