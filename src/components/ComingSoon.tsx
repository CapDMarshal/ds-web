"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

const ComingSoon = () => {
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

    const iconVariants = {
        hidden: { opacity: 0, scale: 0.5 },
        visible: {
            opacity: 1,
            scale: 1,
            transition: { 
                duration: 1,
                ease: "easeOut" as const,
                delay: 0.3
            },
        },
    };

    const pulseVariants = {
        animate: {
            scale: [1, 1.05, 1],
            opacity: [0.7, 1, 0.7],
            transition: {
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut" as const
            }
        }
    };

    return (
        <div 
            className="min-h-screen flex items-center justify-center pt-32"
            style={{
                backgroundImage: "url('/contact-bg.svg')",
                backgroundColor: "#00070F",
                backgroundSize: "cover",
                backgroundPosition: "center top",
                backgroundRepeat: "no-repeat"
            }}
        >
            <motion.div
                className="text-center px-4 max-w-4xl mx-auto mb-10"
                initial="hidden"
                animate="visible"
                variants={containerVariants}
            >
                {/* 404 Number */}
                <motion.div
                    variants={iconVariants}
                    className="mb-8"
                >
                    <h1 className="text-8xl lg:text-9xl font-bold text-transparent bg-gradient-to-r from-blue-50 via-blue-350 to-blue-500 bg-clip-text heading-malking">
                        404
                    </h1>
                </motion.div>

                {/* Coming Soon Icon */}
                <motion.div
                    variants={iconVariants}
                    animate="animate"
                    className="mb-8"
                >
                    <motion.div
                        variants={pulseVariants}
                        animate="animate"
                        className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-gray-800 via-gray-900 to-black border-2 border-dashed border-cyan-400 flex items-center justify-center"
                    >
                        <svg className="w-16 h-16 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                    </motion.div>
                </motion.div>

                {/* Main Message */}
                <motion.div variants={itemVariants} className="mb-8">
                    <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6 heading-malking"
                        style={{
                            textShadow: "0px 2px 10px #FFF"
                        }}
                    >
                        Coming Soon
                    </h2>
                    <p className="text-xl lg:text-2xl text-gray-300 mb-4 satoshi-regular">
                        This page is under development
                    </p>
                    <p className="text-lg text-gray-400 satoshi-regular max-w-2xl mx-auto">
                        We're working hard to bring you something amazing. Our magical developers are crafting the perfect experience for you.
                    </p>
                </motion.div>

                {/* Action Buttons */}
                <motion.div
                    variants={itemVariants}
                    className="flex flex-col sm:flex-row gap-4 justify-center items-center"
                >
                    <Link href="/">
                        <motion.div
                            className="px-8 py-3 text-white font-semibold rounded-full hover:shadow-lg transition-all duration-300 satoshi-medium"
                            style={{
                                background: "linear-gradient(94deg, rgba(113, 224, 255, 0.80) -8.2%, rgba(0, 166, 255, 0.80) 50.67%, rgba(0, 100, 255, 0.80) 109.53%)"
                            }}
                            whileHover={{
                                scale: 1.05,
                                boxShadow: "0 20px 40px rgba(59, 130, 246, 0.3)"
                            }}
                            whileTap={{ scale: 0.95 }}
                        >
                            ← Back to Home
                        </motion.div>
                    </Link>

                    <motion.button
                        onClick={() => window.history.back()}
                        className="px-8 py-3 text-cyan-400 font-semibold border-2 border-cyan-400 rounded-full hover:text-white  transition-all duration-300 satoshi-medium"
                        whileHover={{ 
                            scale: 1.05, 
                            background: "linear-gradient(94deg, rgba(113, 224, 255, 0.80) -8.2%, rgba(0, 166, 255, 0.80) 50.67%, rgba(0, 100, 255, 0.80) 109.53%)"
                        }}
                        whileTap={{ scale: 0.95 }}
                    >
                        ← Go Back
                    </motion.button>
                </motion.div>

                {/* Social Media Links */}
                <motion.div
                    variants={itemVariants}
                    className="mt-12"
                >
                    <p className="text-gray-400 mb-4 satoshi-regular">
                        Stay updated on our progress:
                    </p>
                    <div className="flex justify-center space-x-6">
                        <motion.a
                            href="https://instagram.com/datasorcerers"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-gray-400 hover:text-cyan-400 transition-colors duration-300"
                            whileHover={{ scale: 1.2 }}
                            whileTap={{ scale: 0.9 }}
                        >
                            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                            </svg>
                        </motion.a>
                        <motion.a
                            href="https://linkedin.com/company/data-sorcerers"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-gray-400 hover:text-cyan-400 transition-colors duration-300"
                            whileHover={{ scale: 1.2 }}
                            whileTap={{ scale: 0.9 }}
                        >
                            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                            </svg>
                        </motion.a>
                    </div>
                </motion.div>
            </motion.div>
        </div>
    );
};

export default ComingSoon;
