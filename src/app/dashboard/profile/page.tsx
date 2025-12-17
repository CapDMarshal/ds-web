"use client";

import { motion } from "framer-motion";

// Simple reusable transition
const easeCurve: [number, number, number, number] = [0.16, 1, 0.3, 1];
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easeCurve, delay } }
});
const fadeScale = (delay = 0) => ({
  initial: { opacity: 0, y: 36, scale: 0.96 },
  animate: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.55, ease: easeCurve, delay } }
});

export default function Dashboard() {

  return (
    <>
    <div
      id="internship"
      className="relative min-h-screen background-comp overflow-hidden bg-gradient-to-b from-[#00070F] via-[#00070F] to-[#001C42]"
      style={{
        backgroundSize: "auto",
        backgroundPosition: "center top",
        backgroundRepeat: "no-repeat",
      }}
    >



      {/* All Positions Unified Carousel Section */}
      <motion.section
        className="relative z-10 pt-10 md:pt-14 lg:pt-20 pb-16 md:pb-24 px-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, ease: easeCurve }}
      >
        {/* Header (no absolute so content below flows normally) */}
  {/* Container hanya aktif di md ke atas, mobile pakai full width + padding supaya tidak mepet */}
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
              transition={{ type: 'spring', stiffness: 160, damping: 18 }}
            />
            <div className="flex flex-col pt-2 sm:pt-4 md:pt-0 p-4 sm:p-6 md:p-10 lg:p-14 -ml-2 md:ml-0">
              <motion.h1
                {...fadeUp(0.1)}
                className="text-[clamp(1.9rem,6vw,3rem)] pb-4 sm:pb-5 font-bold bg-gradient-to-r from-[#D9D9D9] via-[#D0F1FF] to-[#00A6FF] text-transparent bg-clip-text drop-shadow leading-tight"
              >
                Sarwo Miju
                <span className="mt-3 md:mt-0 inline-flex items-center justify-center bg-gradient-to-r from-[#FFB972] via-[#FC7113] to-[#C43E0A] rounded-full font-normal px-4 py-1.5 text-base sm:text-lg md:text-xl md:ml-6 text-[#f6f6f7] shadow-md border-1 border-[#FFB972]">
                  Staff Of HoDS Data Science
                </span>
              </motion.h1>
              <motion.p
                {...fadeUp(0.15)}
                className="text-base sm:text-lg md:text-xl text-white/85 relative flex gap-4 sm:gap-6 pb-4 items-center"
              >
                <img src="/piala.svg" alt="" className="w-8 h-8 sm:w-10 sm:h-10" />
                <span className="font-semibold tracking-wide text-white bg-clip-text">5000 Points</span>
              </motion.p>
              <motion.p
                {...fadeUp(0.2)}
                className="text-sm sm:text-base md:text-lg text-white/80 max-w-2xl flex justify-between gap-6 items-start cursor-pointer group"
              >
                <span>
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Quos, blanditiis unde veniam asperiores molestiae quo.
                </span>
                <img src="/edit-outline.svg" alt="" className="w-5 h-5 sm:w-6 sm:h-6 opacity-80 group-hover:opacity-100 transition" />
              </motion.p>
            </div>
          </motion.div>
        </div>

    <hr className="w-full md:container md:mx-auto my-6 sm:my-8 border-t-2 border-transparent px-4 sm:px-5 md:px-0
      [border-image:linear-gradient(to_right,#71E0FF,#00A6FF,#0064FF)_1]" />

        {/* Account Information */}
  <div className="w-full md:container md:mx-auto mt-14 md:mt-20 px-4 sm:px-5 md:px-6">
          <motion.h1
            {...fadeUp(0.05)}
            className="text-white text-3xl sm:text-4xl md:text-5xl font-bold mb-8 md:mb-10"
          >
            Account Information
          </motion.h1>
          <div className="space-y-8">
            {/* Row 1: Username and Email */}
            <motion.div
              {...fadeScale(0.1)}
              whileHover={{ scale: 1.015 }}
              className="-mx-4 sm:-mx-5 md:mx-0 bg-gradient-to-r from-[#B7B8C270]/40 to-[#FFFFFF85]/50 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-white/10 shadow-[0_0_0_1px_rgba(255,255,255,0.04)] relative overflow-hidden group"
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-tr from-[#00A6FF]/10 via-transparent to-[#FFFFFF15] pointer-events-none" />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <label className="text-gray-300 text-base font-medium block">Username</label>
                  <input
                    type="text"
                    name="username"
                    id="username"
                    className="w-full h-12 bg-[#D1D5DB] text-gray-800 px-4 py-3 rounded-lg border-0 focus:outline-none focus:ring-2 focus:ring-blue-400/50 transition-all placeholder-gray-500"
                    placeholder="NajihKun"
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-gray-300 text-base font-medium block">Email</label>
                  <input
                    type="email"
                    name="email"
                    id="email"
                    className="w-full h-12 bg-[#D1D5DB] text-gray-800 px-4 py-3 rounded-lg border-0 focus:outline-none focus:ring-2 focus:ring-blue-400/50 transition-all placeholder-gray-500"
                    placeholder="example123@gmail.com"
                  />
                </div>
              </div>
            </motion.div>

            {/* Row 2: Role Auth and HoDS Role */}
            <motion.div
              {...fadeScale(0.18)}
              whileHover={{ scale: 1.015 }}
              className="-mx-4 sm:-mx-5 md:mx-0 bg-gradient-to-r from-[#B7B8C270]/40 to-[#FFFFFF85]/50 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-white/10 shadow-[0_0_0_1px_rgba(255,255,255,0.04)] relative overflow-hidden group"
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-tr from-[#00A6FF]/10 via-transparent to-[#FFFFFF15] pointer-events-none" />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <label className="text-gray-300 text-base font-medium block">Role Auth</label>
                  <input
                    type="text"
                    name="roleAuth"
                    id="roleAuth"
                    className="w-full h-12 bg-[#D1D5DB] text-gray-800 px-4 py-3 rounded-lg border-0 focus:outline-none focus:ring-2 focus:ring-blue-400/50 transition-all placeholder-gray-500"
                    placeholder="Staff"
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-gray-300 text-base font-medium block">HoDS Role</label>
                  <input
                    type="text"
                    name="hodsRole"
                    id="hodsRole"
                    className="w-full h-12 bg-[#D1D5DB] text-gray-800 px-4 py-3 rounded-lg border-0 focus:outline-none focus:ring-2 focus:ring-blue-400/50 transition-all placeholder-gray-500"
                    placeholder="Data Sience"
                  />
                </div>
              </div>
            </motion.div>

            {/* Row 3: Join Date and Timestamp */}
            <motion.div
              {...fadeScale(0.26)}
              whileHover={{ scale: 1.015 }}
              className="-mx-4 sm:-mx-5 md:mx-0 bg-gradient-to-r from-[#B7B8C270]/40 to-[#FFFFFF85]/50 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-white/10 shadow-[0_0_0_1px_rgba(255,255,255,0.04)] relative overflow-hidden group"
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-tr from-[#00A6FF]/10 via-transparent to-[#FFFFFF15] pointer-events-none" />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <label className="text-gray-300 text-base font-medium block">Join Date</label>
                  <input
                    type="text"
                    name="joinDate"
                    id="joinDate"
                    className="w-full h-12 bg-[#D1D5DB] text-gray-800 px-4 py-3 rounded-lg border-0 focus:outline-none focus:ring-2 focus:ring-blue-400/50 transition-all placeholder-gray-500"
                    placeholder="example123@gmail.com"
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-gray-300 text-base font-medium block">Timestamp</label>
                  <input
                    type="text"
                    name="timestamp"
                    id="timestamp"
                    className="w-full h-12 bg-[#D1D5DB] text-gray-800 px-4 py-3 rounded-lg border-0 focus:outline-none focus:ring-2 focus:ring-blue-400/50 transition-all placeholder-gray-500"
                    placeholder="example123@gmail.com"
                  />
                </div>
              </div>
            </motion.div>
          </div>
          {/* Security  */}
        <div className="mt-16 md:mt-24">
          <motion.h1
            {...fadeUp(0.1)}
            className="text-white text-3xl sm:text-4xl md:text-5xl font-bold mb-8 md:mb-10 "
          >
            Security
          </motion.h1>
          <div className="  max-w-3xl">
            <motion.div
              {...fadeScale(0.15)}
              whileHover={{ scale: 1.015 }}
              className="-mx-4 sm:-mx-5 md:mx-0 bg-gradient-to-r from-[#B7B8C270]/40 to-[#FFFFFF85]/50 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-white/10 shadow-[0_0_0_1px_rgba(255,255,255,0.04)] relative overflow-hidden group"
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-tr from-[#00A6FF]/10 via-transparent to-[#FFFFFF15] pointer-events-none" />
              <div className="space-y-3">
                <label htmlFor="password" className="text-gray-300 text-base font-medium block">
                  Reset Password
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="password"
                    name="password"
                    id="password"
                    className="flex-1 h-12 w-full bg-[#D1D5DB] text-gray-800 px-4 py-3 rounded-lg border-0 focus:outline-none focus:ring-2 focus:ring-blue-400/50 transition-all placeholder-gray-500"
                    placeholder="**********"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
        </div>
      </motion.section>
    </div>
    </>
  );
}
