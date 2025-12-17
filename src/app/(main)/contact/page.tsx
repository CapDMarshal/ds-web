"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

const ContactPage = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Handle form submission logic
        console.log("Form submitted:", formData);
        // form submission logic
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.3,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6 },
        },
    };

    return (
        <div className="min-h-screen background-comp" style={{ 
                backgroundImage: "url('/contact-bg.svg')",
                backgroundColor: "#00070F",
                backgroundSize: "auto",
                backgroundPosition: "center top",
                backgroundRepeat: "no-repeat"
            }}>
            {/* Contact Section */}
            <motion.section
                className="pt-64 py-32 px-8 lg:px-42"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
            >
                <div className="container mx-auto max-w-full">
                    <div className="flex flex-col lg:flex-row gap-32">

                        {/* Contact Form */}
                        <motion.div variants={itemVariants} className="lg:w-[37.5%]">
                            <form onSubmit={handleSubmit} className="space-y-6">

                                {/* Form Container */}
                                <div className="bg-white/20 backdrop-blur-md rounded-2xl py-8 px-6 border border-white">

                                    {/* Form Title */}
                                    <h1 className="text-3xl font-bold text-white mb-8 text-center heading-malking">Get In Touch</h1>

                                    {/* Name Fields */}
                                    <motion.div
                                        whileFocus={{ scale: 1.02 }}
                                        transition={{ type: "spring", stiffness: 300 }}
                                    >
                                        <label htmlFor="name" className="block text-white my-1 satoshi-light">
                                            Name
                                        </label>
                                        <input
                                            type="text"
                                            id="name"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleInputChange}
                                            required
                                            className="w-full px-4 py-2 bg-gray-300 rounded-lg text-gray-500 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-300"
                                            placeholder="Your Name..."
                                        />
                                    </motion.div>

                                    {/* Email Field */}
                                    <motion.div
                                        whileFocus={{ scale: 1.02 }}
                                        transition={{ type: "spring", stiffness: 300 }}
                                    >
                                        <label htmlFor="email" className="block text-white mt-3 mb-1 satoshi-light">
                                            Email
                                        </label>
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleInputChange}
                                            required
                                            className="w-full px-4 py-2 bg-gray-300 rounded-lg text-gray-500 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-300"
                                            placeholder="example123@gmail.com"
                                        />
                                    </motion.div>

                                    {/* Subject Field */}
                                    <motion.div
                                        whileFocus={{ scale: 1.02 }}
                                        transition={{ type: "spring", stiffness: 300 }}
                                    >
                                        <label htmlFor="subject" className="block text-white mt-3 mb-1 satoshi-light">
                                            Subject
                                        </label>
                                        <input
                                            type="text"
                                            id="subject"
                                            name="subject"
                                            value={formData.subject}
                                            onChange={handleInputChange}
                                            required
                                            className="w-full px-4 py-2 bg-gray-300 rounded-lg text-gray-500 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-300"
                                            placeholder="Title..."
                                        />
                                    </motion.div>

                                    {/* Message Field */}
                                    <motion.div
                                        whileFocus={{ scale: 1.02 }}
                                        transition={{ type: "spring", stiffness: 300 }}
                                    >
                                        <label htmlFor="message" className="block text-white mt-3 mb-1 satoshi-light">
                                            Message
                                        </label>
                                        <textarea
                                            id="message"
                                            name="message"
                                            value={formData.message}
                                            onChange={handleInputChange}
                                            required
                                            rows={5}
                                            className="w-full px-4 py-3 bg-gray-300 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-300 resize-none"
                                            placeholder="Type Here..."
                                        />
                                    </motion.div>

                                    {/* Submit Button */}
                                    <div className="flex justify-center mt-5">
                                        <motion.button
                                            type="submit"
                                            className="w-auto h-8 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold rounded-full hover:from-cyan-600 hover:to-blue-600 transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/25 border-2 border-cyan-400 px-6 flex items-center space-x-2"
                                            whileHover={{
                                                scale: 1.05,
                                                boxShadow: "0 20px 40px rgba(6, 182, 212, 0.3)"
                                            }}
                                            whileTap={{ scale: 0.95 }}
                                        >
                                            <span>Send Now</span>
                                            <svg
                                                className="w-4 h-4"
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
                                        </motion.button>
                                    </div>
                                </div>
                            </form>
                        </motion.div>

                        {/* Contact Information*/}
                        <motion.div variants={itemVariants} className="lg:w-[62.5%]">
                            <div className="bg-white/20 backdrop-blur-md rounded-2xl px-4 py-6 border border-white">
                                
                                {/* Contact Cards Grid */}
                                <div className="grid grid-cols-2 gap-0 mb-16">
                                    
                                    {/* Email Card */}
                                    <motion.div
                                        className="text-center"
                                        whileHover={{ scale: 1.02, y: -5 }}
                                    >
                                        <div className="rounded-xl w-fit mx-auto mb-4">
                                            <Image src="/sms.svg" alt="Email" width={64} height={64} className="text-white" />
                                        </div>
                                        <h3 className="text-white font-semibold text-lg">Email Address</h3>
                                        <p className="text-white text-md font-light">datasorcerers.id@gmail.com</p>
                                    </motion.div>

                                    {/* Instagram Card */}
                                    <motion.div
                                        className="text-center"
                                        whileHover={{ scale: 1.02, y: -5 }}
                                    >
                                        <div className="rounded-xl w-fit mx-auto mb-4">
                                            <Image src="/instagram.svg" alt="Instagram" width={64} height={64} className="text-white" />
                                        </div>
                                        <h3 className="text-white font-semibold text-lg">Instagram</h3>
                                        <p className="text-white text-md font-light">datasorcerers</p>
                                    </motion.div>

                                    {/* Partnership Card */}
                                    <motion.div
                                        className="pt-3 text-center"
                                        whileHover={{ scale: 1.02, y: -5 }}
                                    >
                                        <div className="rounded-xl w-fit mx-auto mb-4">
                                            <Image src="/people.svg" alt="Partnership" width={64} height={64} className="text-white" />
                                        </div>
                                        <h3 className="text-white font-semibold text-lg">Partnership</h3>
                                        <p className="text-white text-md font-light">contact@data-sorcerers.com</p>
                                    </motion.div>

                                    {/* Office Location Card */}
                                    <motion.div
                                        className="pt-3 text-center"
                                        whileHover={{ scale: 1.02, y: -5 }}
                                    >
                                        <div className="rounded-xl w-fit mx-auto mb-4">
                                            <Image src="/location.svg" alt="Location" width={64} height={64} className="text-white" />
                                        </div>
                                        <h3 className="text-white font-semibold text-lg">Our Office</h3>
                                        <p className="text-white text-md font-light">Yogyakarta, Indonesia</p>
                                    </motion.div>
                                </div>

                                {/* Google Map */}
                                <div className="rounded-xl overflow-hidden border border-white">
                                    <iframe
                                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3952.9236842105263!2d110.3789524!3d-7.8289023!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a57aae37059d9%3A0x2aa8ea9e9ef11a73!2sJCH%20by%20Coding%20Collective!5e0!3m2!1sen!2s!4v1704363600000!5m2!1sen!2s"
                                        width="100%"
                                        height="215 "
                                        style={{ border: 0 }}
                                        allowFullScreen={true}
                                        loading="lazy"
                                        referrerPolicy="no-referrer-when-downgrade"
                                        className="grayscale hover:grayscale-0 transition-all duration-300"
                                    />
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </motion.section>
        </div>
    );
};

export default ContactPage;
