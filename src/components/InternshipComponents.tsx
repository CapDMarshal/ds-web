import { motion } from "framer-motion";
import type { InternshipCategory, InternshipRole } from "@/types/internship";

interface InternshipRoleCardProps {
  role: InternshipRole;
  delay?: number;
}

interface InternshipCategoryCardProps {
  category: InternshipCategory;
  delay?: number;
  hasRegisterButton?: boolean;
}

const InternshipRoleCard = ({ role, delay = 0 }: InternshipRoleCardProps) => {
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
      <h3 className="text-lg lg:text-xl font-semibold mb-3 text-white">{role.title}</h3>
      <ul className="list-disc ml-6 space-y-2 text-gray-300">
        {role.responsibilities.map((responsibility, index) => (
          <li key={index}>{responsibility}</li>
        ))}
      </ul>
    </motion.div>
  );
};

export const InternshipCategoryCard = ({ 
  category, 
  delay = 0, 
  hasRegisterButton = false 
}: InternshipCategoryCardProps) => {
  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" as const, delay },
    },
  };

  return (
    <motion.div 
      variants={cardVariants} 
      className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-600/30 space-y-6"
    >
      <motion.h2
        className="text-2xl lg:text-3xl font-bold text-white text-center mb-8"
        style={{
          background:
            "linear-gradient(90deg, var(--color3-50, #F6F6F7) 0%, var(--Primary-400, #2ECAFF) 30%, var(--Primary-500, #00A6FF) 100%)",
          backgroundClip: "text",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        {category.title}
      </motion.h2>
      
      <div className="space-y-6">
        {category.roles.map((role, index) => (
          <InternshipRoleCard 
            key={role.title} 
            role={role} 
            delay={delay + index * 0.1} 
          />
        ))}
      </div>

      {hasRegisterButton && (
        <div className="text-center mt-8 pt-6 border-t border-gray-600/30">
          <motion.a
            href="https://docs.google.com/forms/d/e/1FAIpQLSdxkt0hr7jbQUlCmzmEw8E1LmuQ65wWW9M2LtmFap8lDHPUYw/viewform?usp=dialog"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-3 px-8 py-3 text-white font-bold text-base rounded-full transition-all duration-300"
            style={{
              background:
                "linear-gradient(94deg, rgba(113, 224, 255, 0.90) -8.2%, rgba(0, 166, 255, 0.90) 50.67%, rgba(0, 100, 255, 0.90) 109.53%)",
              border: "2px solid rgba(113, 224, 255, 0.3)",
            }}
            whileHover={{
              scale: 1.05,
              boxShadow: "0 15px 30px rgba(59, 130, 246, 0.4)",
            }}
            whileTap={{ scale: 0.95 }}
          >
            <span>Register Now</span>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </motion.a>
        </div>
      )}
    </motion.div>
  );
};

export const SectionCard = ({ 
  title, 
  children, 
  delay = 0 
}: { 
  title?: string; 
  children: React.ReactNode; 
  delay?: number; 
}) => {
  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" as const, delay },
    },
  };

  return (
    <motion.div 
      variants={cardVariants}
      className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-600/30"
    >
      {title && (
        <motion.h2
          className="text-2xl lg:text-3xl font-bold text-white mb-6"
          style={{
            background:
              "linear-gradient(90deg, var(--color3-50, #F6F6F7) 0%, var(--Primary-400, #2ECAFF) 30%, var(--Primary-500, #00A6FF) 100%)",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          {title}
        </motion.h2>
      )}
      <div className="text-gray-300 text-base lg:text-lg leading-relaxed space-y-4">
        {children}
      </div>
    </motion.div>
  );
};
