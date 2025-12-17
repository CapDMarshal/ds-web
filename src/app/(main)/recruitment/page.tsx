"use client";

import { motion } from "framer-motion";
import recruitmentData from "@/data/recruitment.json";
import type { RecruitmentData } from "@/types/recruitment";
import { HouseCard, BenefitsSection } from "@/components/RecruitmentComponents";

export default function RecruitmentPage() {
  const data = recruitmentData as RecruitmentData;
  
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

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" as const },
    },
  };

  return (
    <div
      id="recruitment"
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
              REQUIREMENTS
            </h1>
          </motion.div>

          {/* Container for requirements */}
          <motion.div variants={itemVariants} className="relative">
            {/* Single Card Container */}
            <div
              className="cardcont  relative bg-contain bg-center bg-no-repeat overflow-hidden"
            >
              {/* Background Ellipse - Top Left */}
              <div
                className="absolute top-50 right-20 w-360 h-360 opacity-100 hidden lg:block"
                style={{
                  backgroundImage: "url('/bg-ellipse.png')",
                  backgroundSize: "contain",
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "top left",
                  zIndex: 1,
                }}
              ></div>

              <div className="relative z-10 px-12 py-16 lg:px-20 lg:py-20">
                {/* Requirements Content */}
                <div className="space-y-8 lg:space-y-10">
                  {/* About Data Sorcerers Section */}
                  <motion.div variants={cardVariants}>
                    <motion.h2
                      className="text-3xl lg:text-4xl font-bold pb-5 text-white mb-8 satoshi-bold"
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
                      {data.aboutDataSorcerers.title}
                    </motion.h2>
                    <div className="space-y-7 text-gray-300 text-base lg:text-xl leading-relaxed satoshi-regular text-justify">
                      <p>{data.aboutDataSorcerers.description}</p>
                      
                      <p className="text-lg lg:text-xl font-semibold">
                        {data.aboutDataSorcerers.mission.title}
                      </p>
                      <p>{data.aboutDataSorcerers.mission.content}</p>
                      
                      <p className="text-lg lg:text-xl font-semibold">
                        {data.aboutDataSorcerers.vision.title}
                      </p>
                      <p>{data.aboutDataSorcerers.vision.content}</p>

                      <p className="text-lg lg:text-xl font-semibold">Events:</p>
                      <ul className="list-disc ml-6 space-y-2">
                        {data.aboutDataSorcerers.events.map((event, index) => (
                          <li key={index}>{event}</li>
                        ))}
                      </ul>

                      <p className="text-lg lg:text-xl font-semibold">Projects:</p>
                      <ul className="list-disc ml-6 space-y-2">
                        {data.aboutDataSorcerers.projects.map((project, index) => (
                          <li key={index}>{project}</li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>

                  {/* CODEMAGE Section */}
                  <motion.div variants={cardVariants}>
                    <motion.h2
                      className="text-3xl lg:text-4xl font-bold pb-5 text-white mb-8 mt-18 satoshi-bold"
                      style={{
                        background:
                          "linear-gradient(90deg, var(--color3-50, #F6F6F7) 0%, var(--Primary-400, #2ECAFF) 30%, var(--Primary-500, #00A6FF) 100%)",
                        backgroundClip: "text",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                      }}
                    >
                      {data.divisions.codemage.title}
                    </motion.h2>
                    <div className="space-y-7 text-gray-300 text-base lg:text-xl leading-relaxed satoshi-regular text-justify">
                      <p>{data.divisions.codemage.description}</p>
                      
                      <p className="text-lg lg:text-xl font-semibold">Peran Utama:</p>
                      <ul className="list-disc ml-6 space-y-2">
                        {data.divisions.codemage.mainRoles.map((role, index) => (
                          <li key={index}>{role}</li>
                        ))}
                      </ul>
                      
                      <p>{data.divisions.codemage.motto}</p>
                    </div>
                  </motion.div>

                  {/* SOCIOMAGE Section */}
                  <motion.div variants={cardVariants}>
                    <motion.h2
                      className="text-3xl lg:text-4xl font-bold pb-5 text-white mb-8 satoshi-bold"
                      style={{
                        background:
                          "linear-gradient(90deg, var(--color3-50, #F6F6F7) 0%, var(--Primary-400, #2ECAFF) 30%, var(--Primary-500, #00A6FF) 100%)",
                        backgroundClip: "text",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                      }}
                    >
                      {data.divisions.sociomage.title}
                    </motion.h2>
                    <div className="space-y-7 text-gray-300 text-base lg:text-xl leading-relaxed satoshi-regular text-justify">
                      <p>{data.divisions.sociomage.description}</p>
                      
                      <p className="text-lg lg:text-xl font-semibold">Peran Utama:</p>
                      <ul className="list-disc ml-6 space-y-2">
                        {data.divisions.sociomage.mainRoles.map((role, index) => (
                          <li key={index}>{role}</li>
                        ))}
                      </ul>
                      
                      <p>{data.divisions.sociomage.motto}</p>
                    </div>
                  </motion.div>

                  {/* Benefits Section */}
                  <BenefitsSection benefits={data.benefits} />

                  {/* General Requirements Section */}
                  <motion.div variants={cardVariants}>
                    <motion.h2
                      className="text-3xl lg:text-4xl font-bold pb-5 text-white mb-8 satoshi-bold"
                      style={{
                        background:
                          "linear-gradient(90deg, var(--color3-50, #F6F6F7) 0%, var(--Primary-400, #2ECAFF) 30%, var(--Primary-500, #00A6FF) 100%)",
                        backgroundClip: "text",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                      }}
                    >
                      Syarat Umum Pendaftaran
                    </motion.h2>
                    <div className="space-y-4 text-gray-300 text-base lg:text-xl leading-relaxed satoshi-regular">
                      <p>{data.generalRequirements.eligibility}</p>
                      
                      <p className="text-lg lg:text-xl font-semibold">Berdomisili di:</p>
                      <div className="ml-4 space-y-2">
                        <div>
                          <span className="font-medium">Daerah Istimewa Yogyakarta:</span> {data.generalRequirements.location.diy.join(", ")}
                        </div>
                        <div>
                          <span className="font-medium">Jawa Tengah:</span> {data.generalRequirements.location.jawaTengah.join(", ")}
                        </div>
                        <div>
                          <span className="font-medium">Jawa Barat:</span> {data.generalRequirements.location.jawaBarat.join(", ")}
                        </div>
                        <div>
                          <span className="font-medium">Jawa Timur:</span> {data.generalRequirements.location.jawaTimur.join(", ")}
                        </div>
                      </div>
                      
                      <ul className="list-disc ml-6 space-y-2">
                        {data.generalRequirements.commitments.map((commitment, index) => (
                          <li key={index}>{commitment}</li>
                        ))}
                      </ul>
                      
                      <ul className="list-disc ml-6 space-y-2">
                        <li>{data.generalRequirements.recommendations.codemage}</li>
                        <li>{data.generalRequirements.recommendations.sociomage}</li>
                      </ul>
                    </div>
                  </motion.div>

                  {/* Timeline Section */}
                  <motion.div variants={cardVariants}>
                    <motion.h2
                      className="text-3xl lg:text-4xl font-bold pb-5 text-white mb-8 satoshi-bold"
                      style={{
                        background:
                          "linear-gradient(90deg, var(--color3-50, #F6F6F7) 0%, var(--Primary-400, #2ECAFF) 30%, var(--Primary-500, #00A6FF) 100%)",
                        backgroundClip: "text",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                      }}
                    >
                      Timeline Rekrutmen 2025
                    </motion.h2>
                    <div className="space-y-4 text-gray-300 text-base lg:text-xl leading-relaxed satoshi-regular">
                      <ul className="list-disc ml-6 space-y-2">
                        <li><span className="font-medium">Pendaftaran Dibuka:</span> {data.timeline.pendaftaranDibuka}</li>
                        <li><span className="font-medium">Penutupan Pendaftaran:</span> {data.timeline.penutupanPendaftaran}</li>
                        <li><span className="font-medium">Seleksi & Interview:</span> {data.timeline.seleksiInterview}</li>
                        <li><span className="font-medium">Pengumuman Anggota Baru:</span> {data.timeline.pengumumanAnggotaBaru}</li>
                        <li><span className="font-medium">Onboarding & Training Awal:</span> {data.timeline.onboardingTraining}</li>
                      </ul>
                    </div>
                  </motion.div>

                  {/* Registration Process */}
                  <motion.div variants={cardVariants}>
                    <motion.h2
                      className="text-3xl lg:text-4xl font-bold pb-5 text-white mb-8 satoshi-bold"
                      style={{
                        background:
                          "linear-gradient(90deg, var(--color3-50, #F6F6F7) 0%, var(--Primary-400, #2ECAFF) 30%, var(--Primary-500, #00A6FF) 100%)",
                        backgroundClip: "text",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                      }}
                    >
                      Alur Pendaftaran
                    </motion.h2>
                    <div className="space-y-4 text-gray-300 text-base lg:text-xl leading-relaxed satoshi-regular">
                      <ol className="list-decimal ml-6 space-y-3">
                        {data.registrationProcess.map((step, index) => (
                          <li key={index}>
                            <span className="font-medium">{step.step}</span> – {step.description}
                          </li>
                        ))}
                      </ol>
                    </div>
                  </motion.div>

                  {/* All Positions - Houses */}
                  <HouseCard house={data.positions.hods} delay={0.1} />
                  <HouseCard house={data.positions.houseOfUIUX} delay={0.2} />
                  <HouseCard house={data.positions.hose} delay={0.3} />
                  <HouseCard house={data.positions.hoedl} delay={0.4} />
                  <HouseCard house={data.positions.home} delay={0.5} />
                  <HouseCard house={data.positions.hope} delay={0.6} />
                  <HouseCard house={data.positions.hochr} delay={0.7} />
                  <HouseCard house={data.positions.hoe} delay={0.8} />

                  {/* Register Now Button */}
                  <motion.div
                    variants={itemVariants}
                    className="text-center mt-16"
                  >
                    <motion.a
                      href="https://docs.google.com/forms/d/e/1FAIpQLSdxkt0hr7jbQUlCmzmEw8E1LmuQ65wWW9M2LtmFap8lDHPUYw/viewform?usp=dialog"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-3 px-12 py-3 text-white font-bold text-lg rounded-full transition-all duration-300 satoshi-bold"
                      style={{
                        background:
                          "linear-gradient(94deg, rgba(113, 224, 255, 0.90) -8.2%, rgba(0, 166, 255, 0.90) 50.67%, rgba(0, 100, 255, 0.90) 109.53%)",
                        border: "2px solid rgba(113, 224, 255, 0.3)",
                      }}
                      whileHover={{
                        scale: 1.05,
                        boxShadow: "0 20px 40px rgba(59, 130, 246, 0.4)",
                      }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <span>Register Now</span>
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
                          d="M17 8l4 4m0 0l-4 4m4-4H3"
                        />
                      </svg>
                    </motion.a>
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
};