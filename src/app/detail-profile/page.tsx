"use client";

import { motion } from "framer-motion";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

interface StatCardData {
  id: string;
  title: string;
  value: string | number;
  subtitle: string;
}

// Simple reusable transitions
const easeCurve: [number, number, number, number] = [0.16, 1, 0.3, 1];
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easeCurve, delay } },
});
const fadeScale = (delay = 0) => ({
  initial: { opacity: 0, y: 36, scale: 0.96 },
  animate: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.55, ease: easeCurve, delay } },
});

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.05 },
  },
} as const;

const cardVariants = {
  hidden: { opacity: 0, y: 28, scale: 0.92 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5 } },
} as const;

const fmt = (n: number) => n.toLocaleString("en-US");

function DetailProfileContent() {
  const searchParams = useSearchParams();
  const name = searchParams.get("name") || "Unknown";
  const pointsRaw = Number(searchParams.get("points") || "0");
  const points = Number.isFinite(pointsRaw) ? pointsRaw : 0;
  const rankRaw = Number(searchParams.get("rank") || "0");
  const rank = Number.isFinite(rankRaw) ? rankRaw : 0;

  const statsData: StatCardData[] = [
    { id: "points", title: "Points", value: fmt(points), subtitle: "Points" },
    { id: "presence", title: "Presence", value: 0, subtitle: "Of 40 meetings" },
    { id: "permission", title: "Permission", value: 0, subtitle: "Times permission" },
    { id: "absence", title: "Absence", value: 0, subtitle: "Not present" },
  ];
  return (
    <div
      id="internship"
      className="relative min-h-screen background-comp overflow-hidden bg-gradient-to-b from-[#00070F] via-[#00070F] to-[#001C42]"
      style={{
        backgroundSize: "auto",
        backgroundPosition: "center top",
        backgroundRepeat: "no-repeat",
      }}
    >
      <motion.section
        className="relative z-10 pt-10 md:pt-14 lg:pt-20 pb-16 md:pb-24 px-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, ease: easeCurve }}
      >
        {/* Header */}
        <div className="w-full md:container md:mx-auto sm:px-5 md:px-6 text-white mt-20 sm:mt-20">
          <motion.div
            className="flex flex-col md:flex-row md:items-center gap-6 md:gap-10"
            {...fadeUp(0.05)}
          >
            <motion.img
              src="/pp.svg"
              alt="Profile"
              className="w-30 h-30 mx-auto md:mx-0 sm:w-24 sm:h-24 md:w-32 md:h-32 lg:w-56 lg:h-56 rounded-full object-cover ring-4 ring-[#00A6FF]/40 shadow-lg"
              initial={{ scale: 0.85, opacity: 0, rotate: 4 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 160, damping: 18 }}
            />
            <div className="flex flex-col pt-2 sm:pt-4 md:pt-0 p-4 sm:p-6 md:p-10 lg:p-14 -ml-2 md:ml-0">
              <motion.h1
                {...fadeUp(0.1)}
                className="text-[clamp(1.9rem,6vw,3rem)] pb-4 sm:pb-5 font-bold bg-gradient-to-r from-[#D9D9D9] via-[#D0F1FF] to-[#00A6FF] text-transparent bg-clip-text drop-shadow leading-tight heading-malking"
              >
                {name}
                <span className="mt-3 md:mt-0 inline-flex items-center justify-center bg-gradient-to-r from-[#FFB972] via-[#FC7113] to-[#C43E0A] rounded-full px-4 py-1.5 text-base sm:text-lg md:text-xl md:ml-6 text-[#f6f6f7] shadow-md border-1 border-[#FFB972] max-w-xs">
                  PM Of HoDS Data Science
                </span>
                
              </motion.h1>
              <motion.p
                {...fadeUp(0.15)}
                className="text-base sm:text-lg md:text-xl text-white/85 relative flex gap-4 sm:gap-6 pb-4 items-center"
              >
                <img src="/piala.svg" alt="" className="w-8 h-8 sm:w-10 sm:h-10" />
                <span className="font-semibold tracking-wide text-white bg-clip-text">
                  #{rank} | {fmt(points)} Points
                </span>
              </motion.p>
              <motion.p
                {...fadeUp(0.2)}
                className="text-sm sm:text-base md:text-lg text-white/80 max-w-2xl flex justify-between gap-6 items-start "
              >
                <span>
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Quos, blanditiis unde veniam asperiores molestiae quo.
                </span>
                
              </motion.p>
            </div>
          </motion.div>
        </div>

        {/* Stats Grid */}
        <motion.div
          className="container mx-auto px-0 md:px-7 lg:px-7 mt-14 grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6 text-white"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {statsData.map((card) => (
            <motion.div
              key={card.id}
              variants={cardVariants}
              whileHover={{ y: -6, rotateX: 0, boxShadow: "0 10px 28px -8px rgba(0,0,0,0.55)" }}
              whileTap={{ scale: 0.97 }}
              className="relative overflow-hidden border-1 border-[#ffffff]/44 p-4 md:p-5 rounded-tl-[32px] rounded-br-[32px] rounded-tr-[16px] rounded-bl-[16px] bg-gradient-to-r from-[#B7B8C270]/44 to-[#FFFFFF85]/52 backdrop-blur-sm group lg:mb-30 will-change-transform"
            >
              <div className="relative z-10">
                <h3 className="font-semibold heading-malking md:text-2xl text-2xl tracking-wide mb-10">{card.title}</h3>
                <p className="md:text-3xl text-xl font-bold bg-gradient-to-r from-[#00A6FF]  to-[#F6F6F7] bg-clip-text text-transparent leading-none mb-1">{card.value}</p>
                <span className="md:text-lg text-gray-300/80">{card.subtitle}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.section>
    </div>
  );
}

export default function DetailProfilePage() {
  return (
    <Suspense fallback={<div className="text-white/80 p-6">Loading profile…</div>}>
      <DetailProfileContent />
    </Suspense>
  );
}
