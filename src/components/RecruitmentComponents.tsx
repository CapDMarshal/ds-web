import { motion } from "framer-motion";
import type { House, RecruitmentRole } from "@/types/recruitment";

interface RoleCardProps {
  role: RecruitmentRole;
  delay?: number;
}

interface HouseCardProps {
  house: House;
  delay?: number;
}

const RoleCard = ({ role, delay = 0 }: RoleCardProps) => {
  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" as const, delay },
    },
  };

  return (
    <motion.div variants={cardVariants} className="mb-8">
      <p className="text-lg lg:text-xl font-semibold mb-3">{role.title}:</p>
      <ul className="list-disc ml-6 space-y-2 mb-4">
        {role.responsibilities.map((responsibility, index) => (
          <li key={index}>{responsibility}</li>
        ))}
      </ul>
      <p className="text-base lg:text-lg font-medium mt-4 mb-2">Requirements:</p>
      <ul className="list-disc ml-6 space-y-1">
        {role.requirements.map((requirement, index) => (
          <li key={index}>{requirement}</li>
        ))}
      </ul>
    </motion.div>
  );
};

export const HouseCard = ({ house, delay = 0 }: HouseCardProps) => {
  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" as const, delay },
    },
  };

  return (
    <motion.div variants={cardVariants} className="space-y-6">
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
        {house.title}
      </motion.h2>
      <div className="space-y-8 text-gray-300 text-base lg:text-xl leading-relaxed satoshi-regular">
        {house.roles.map((role, index) => (
          <RoleCard key={role.title} role={role} delay={delay + index * 0.1} />
        ))}
      </div>
    </motion.div>
  );
};

export const BenefitsSection = ({ benefits }: { benefits: string[] }) => {
  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" as const },
    },
  };

  return (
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
        Benefit Bergabung Data Sorcerers 2025
      </motion.h2>
      <div className="space-y-4 text-gray-300 text-base lg:text-xl leading-relaxed satoshi-regular">
        <p>
          Bergabung dengan Data Sorcerers berarti menjadi bagian dari penyihir
          data yang tidak hanya membangun teknologi, tetapi juga menciptakan
          dampak sosial. Setiap anggota akan mendapatkan berbagai manfaat
          berikut:
        </p>
        <ul className="list-disc ml-6 space-y-2">
          {benefits.map((benefit, index) => (
            <li key={index}>{benefit}</li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
};
