"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import BlurEffect from "@/components/BlurEffect";
const AboutPage = () => {
    const [activeCategory, setActiveCategory] = useState("UI/UX");
    const [currentButtonSlide, setCurrentButtonSlide] = useState(0);

    const founders = [
        {
            id: 1,
            name: "MARCHEL A.S",
            role: "FOUNDER",
            image: "/about/founder.png",
            linkedin: "https://www.linkedin.com/in/marchelshevchenko/"
        },
        {
            id: 2,
            name: "HIZBULLAH N",
            role: "CO-FOUNDER",
            image: "/about/cofounder1.png",
            linkedin: "https://www.linkedin.com/in/hizbullah-najihan/"
        },
        {
            id: 3,
            name: "NAFAL M.A",
            role: "CO-FOUNDER",
            image: "/about/cofounder2.png",
            linkedin: "https://www.linkedin.com/in/nafal-maulana-abdillah-8809a4274/"
        }
    ];

    const categories = [
        "UI/UX", "MACHINE LEARNING", "DATA SCIENCE", "COMPUTER VISION", 
        "GENERATIVE AI", "NLP", "BIO INFORMATICS", "DATA ENGINEERING", 
        "CREATIVE TEAM", "COMING SOON"
    ];

    const teamMembers = {
        "UI/UX": [
            { id: 1, name: "ZIDAN AMIKUL A", role: "PROJECT MANAGER", image: "/about/uiux1.png", linkedin: "https://www.linkedin.com/in/zidan-amikul-afham-9122572aa/" },
            { id: 2, name: "MUCHAMMAD HASBI", role: "STAFF", image: "/about/uiux2.png", linkedin: "https://www.linkedin.com/in/muchashsh/" },
            { id: 3, name: "ERVIN KHOIRUS S", role: "STAFF", image: "/about/uiux3.png", linkedin: "https://www.linkedin.com/in/ervin-khoirus-639942288/" },
            { id: 4, name: "SHEVRYNA B", role: "STAFF", image: "/about/uiux4.png", linkedin: "https://www.linkedin.com/in/shevryna-b-47123a273/" },
            { id: 5, name: "ZELIA LATIFAH", role: "STAFF", image: "/about/uiux5.png", linkedin: "https://www.linkedin.com/in/zelia-latifah-3b67b9307/" },
            { id: 6, name: "DEA ISWARI", role: "STAFF", image: "/about/uiux6.png", linkedin: "https://www.linkedin.com/in/dea-iswari-b3b727285/" },
            { id: 8, name: "KEVIN GERALDI H.L", role: "STAFF", image: "/about/uiux8.png", linkedin: "https://www.linkedin.com/in/kghl/" },
            { id: 9, name: "RIDHO LESTARI A", role: "STAFF", image: "/about/uiux9.png", linkedin: "https://www.linkedin.com/in/ridholess/" }
        ],
        "MACHINE LEARNING": [
            { id: 1, name: "ALIE PRATAMA", role: "PROJECT MANAGER", image: "/about/ml1.png", linkedin: "https://www.linkedin.com/in/aliepratama/" },
            { id: 2, name: "ZAKKI FARIAN", role: "STAFF", image: "/about/ml2.png", linkedin: "https://www.linkedin.com/in/zakki-farian-5272b6247/" },
            { id: 4, name: "HUSNA KAMILA S", role: "STAFF", image: "/about/ml4.png", linkedin: "https://www.linkedin.com/in/husnakamilaa" }
        ],
        "DATA SCIENCE": [
            { id: 3, name: "TRISNA JULIANTO", role: "PROJECT MANAGER", image: "/about/dasc3.png", linkedin: "https://www.linkedin.com/in/julian-tris-29a219343/" },
            { id: 2, name: "ZHAFIR ZIDAN", role: "STAFF", image: "/about/dasc2.png", linkedin: "https://www.linkedin.com/in/zhafirzidan/" },
            { id: 4, name: "SARWO MIJU", role: "STAFF", image: "/about/dasc4.png", linkedin: "https://www.linkedin.com/in/sarwo-miju-2ab6812a0/" },
            { id: 5, name: "MUHAMMAD SOLEH", role: "STAFF", image: "/about/pr1.png", linkedin: "https://www.linkedin.com/in/muhamad-soleh-405baa368/" },
        ],
        "COMPUTER VISION": [
            { id: 1, name: "FATIH M", role: "PROJECT MANAGER", image: "/about/cv1.png", linkedin: "https://www.linkedin.com/in/fvt1h/" },
            { id: 2, name: "AKBAR NUR R", role: "STAFF", image: "/about/cv2.png", linkedin: "https://www.linkedin.com/in/akbarnurrizqi/" },
            { id: 3, name: "ALFITO JUANDA", role: "STAFF", image: "/about/cv3.png", linkedin: "https://www.linkedin.com/in/alfito-juanda/" },
            { id: 4, name: "JAYSTKA P", role: "STAFF", image: "/about/cv4.png", linkedin: "https://www.linkedin.com/in/jaystka/" },
            { id: 5, name: "M YUSUF FARHANI", role: "STAFF", image: "/about/cv5.png", linkedin: "https://www.linkedin.com/in/myusuffarhani/" }
        ],
        "GENERATIVE AI": [
            { id: 1, name: "IFAN HAKIM", role: "PROJECT MANAGER", image: "/about/gen1.png", linkedin: "https://www.linkedin.com/in/ifanhakim/" },
            { id: 2, name: "FAIZ A", role: "STAFF", image: "/about/gen2.png", linkedin: "https://www.linkedin.com/in/faiz-abdurrachman-46539b340" },
            { id: 3, name: "FARDILA BINTANG A", role: "STAFF", image: "/about/gen3.png", linkedin: "http://www.linkedin.com/in/fardilabintang" },
            { id: 4, name: "ARDYAN P.F", role: "STAFF", image: "/about/gen4.png", linkedin: "https://www.linkedin.com/in/ardyan-praditya-febriansyah-12b287282" },
        ],
        "NLP": [
            { id: 1, name: "RAKHMAD R.M", role: "PROJECT MANAGER", image: "/about/nlp2.png", linkedin: "https://www.linkedin.com/in/rakhmadramdhanim/" },
        ],
        "BIO INFORMATICS": [
            { id: 1, name: "NAFAL M A", role: "PROJECT MANAGER", image: "/about/cofounder2.png", linkedin: "https://www.linkedin.com/in/nafal-maulana-abdillah-8809a4274/" },
            { id: 2, name: "M FATTACHUL A", role: "STAFF", image: "/card-black.svg", linkedin: "https://www.linkedin.com/in/mofttach/" },
            { id: 3, name: "DIMAS ZAKARIA", role: "STAFF", image: "/about/bio3.png", linkedin: "https://www.linkedin.com/in/dimas-zakaria-8a5256330/" },
        ],
        "DATA ENGINEERING": [
            { id: 1, name: "HIZBULLAH N", role: "PROJECT MANAGER", image: "/about/cofounder1.png", linkedin: "https://www.linkedin.com/in/hizbullah-najihan/" },
        ],
        "CREATIVE TEAM": [
            { id: 1, name: "AKHMAD ZAQI R", role: "PROJECT MANAGER", image: "/card-black.svg", linkedin: "https://www.linkedin.com/in/akhmadzaqiriyadi/" },
        ],
        "COMING SOON": []
    };

    const currentTeam = teamMembers[activeCategory as keyof typeof teamMembers] || [];

    // Carousel logic for large screens
    const [isLargeScreen, setIsLargeScreen] = useState(false);
    const [slideDirection, setSlideDirection] = useState(0); // 1 for next, -1 for previous
    const buttonsPerSlide = 3;
    const displayedButtons = isLargeScreen 
        ? categories.slice(currentButtonSlide * buttonsPerSlide, currentButtonSlide * buttonsPerSlide + buttonsPerSlide)
        : categories;
    const totalButtonSlides = Math.ceil(categories.length / buttonsPerSlide);

    useEffect(() => {
        const updateScreenSize = () => {
            setIsLargeScreen(window.innerWidth >= 1024);
        };
        
        updateScreenSize();
        window.addEventListener('resize', updateScreenSize);
        
        return () => window.removeEventListener('resize', updateScreenSize);
    }, []);

    const nextButtonSlide = () => {
        setSlideDirection(1);
        setCurrentButtonSlide((prev) => (prev + 1) % totalButtonSlides);
    };

    const prevButtonSlide = () => {
        setSlideDirection(-1);
        setCurrentButtonSlide((prev) => (prev - 1 + totalButtonSlides) % totalButtonSlides);
    };

    const handleCategoryChange = (category: string) => {
        setActiveCategory(category);
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.3,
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

    // Carousel slide variants
    const slideVariants = {
        enter: (direction: number) => ({
            x: direction > 0 ? 300 : -300,
            opacity: 0
        }),
        center: {
            x: 0,
            opacity: 1
        },
        exit: (direction: number) => ({
            x: direction > 0 ? -300 : 300,
            opacity: 0
        })
    };

    return (
        <div 
            className="min-h-screen background-comp"
            style={{
                backgroundImage: "url('/about-bg.png')",
                backgroundColor: "#00070F",
                backgroundSize: "auto",
                backgroundPosition: "center top",
                backgroundRepeat: "no-repeat"
            }}>
            <motion.section
                className="pt-52 pb-20 px-4 lg:px-8"
                initial="hidden"
                animate="visible"
                variants={containerVariants}
            >
                <div className="container mx-auto max-w-10xl">
                    {/* About Description */}
                    <motion.div 
                        variants={itemVariants}
                        className="text-center mb-20"
                    >
                        <div className="max-w-4xl mx-auto">
                            <p className="text-white text-lg lg:text-xl leading-relaxed satoshi-regular">
                                Data Sorcerers is an organization that prepare digital talent for the Artificial Intelligence World by developing project based and open source initiatives. Bridging students with professionals, practitioner, academician, and cross specialization to rising collaborative ecosystem.
                            </p>
                        </div>
                    </motion.div>

                    {/* Founder Team Section */}
                    <motion.div variants={itemVariants} className="text-center">
                        <h2 className="text-4xl lg:text-5xl font-bold text-white mb-16 heading-malking"
                            style={{
                                textShadow: "0px 2px 10px #FFF"
                            }}
                        >
                            FOUNDER TEAM
                        </h2>

                        {/* Founders Grid */}
                        <motion.div 
                            className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12"
                            variants={containerVariants}
                        >
                            {founders.map((founder) => (
                                <motion.div
                                    key={founder.id}
                                    variants={cardVariants}
                                    whileHover={{ 
                                        scale: 1.05,
                                        y: -10
                                    }}
                                    className="group cursor-pointer"
                                >
                                    {/* Card Container */}
                                    <div 
                                        className="relative overflow-hidden py-4"
                                        style={{
                                            backgroundImage: "url('/card.png')",
                                            backgroundSize: "100% 100%",
                                            backgroundPosition: "center",
                                            backgroundRepeat: "no-repeat",
                                            minHeight: "300px",
                                            width: "full",
                                        }}
                                    >
                                        {/* Founder Image */}
                                        <div className="mb-3 mt-4">
                                            <div 
                                                className="w-72 h-72 mx-auto overflow-hidden shadow-2xl relative mt-12 image-container rounded-2xl"
                                                style={{
                                                    backgroundImage: "url('/card-black.svg')",
                                                    backgroundSize: "100% 100%",
                                                    backgroundPosition: "center",
                                                    backgroundRepeat: "no-repeat"
                                                }}
                                            >
                                                <Image
                                                    src={founder.image}
                                                    alt={founder.name}
                                                    width={400}
                                                    height={400}
                                                    className="w-full h-full object-cover"
                                                    style={{
                                                        imageRendering: 'crisp-edges',
                                                        filter: 'contrast(1.1) saturate(1.1) brightness(1.05)',
                                                    }}
                                                    quality={100}
                                                    priority={true}
                                                />
                                                {/* Smooth blur overlay at bottom */}
                                                <BlurEffect className="z-10 h-32 bg-gradient-to-t from-black/75 to-transparent" position="bottom" intensity={75}/>
                                            </div>
                                        </div>

                                        {/* Founder Info */}
                                        <div className="text-center px-2">
                                            <h3 className="text-2xl font-bold mb-1 satoshi-bold bg-gradient-to-r from-blue-50 via-blue-100 to-blue-600 bg-clip-text text-transparent">
                                                {founder.name}
                                            </h3>
                                            <div className="flex items-center justify-center space-x-2">
                                                <p className="text-orange-400 font-semibold text-xl satoshi-medium">
                                                    {founder.role}
                                                </p>
                                                
                                                {/* LinkedIn Icon */}
                                                <motion.a
                                                    href={founder.linkedin}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-flex items-center justify-center"
                                                    whileHover={{ scale: 1.1 }}
                                                    whileTap={{ scale: 0.95 }}
                                                >
                                                    <Image
                                                        src="/about/linkedin-icon.svg"
                                                        alt="LinkedIn"
                                                        width={16}
                                                        height={16}
                                                        className="w-5 h-5"
                                                    />
                                                </motion.a>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>
                    </motion.div>

                    {/* House of Data Sorcerers Section */}
                    <motion.div variants={itemVariants} className="text-center mt-32">
                        <h2 className="text-4xl lg:text-5xl font-bold text-white mb-16 heading-malking"
                            style={{
                                textShadow: "0px 2px 10px #FFF"
                            }}
                        >
                            HOUSE OF DATA SORCERERS
                        </h2>

                        {/* Category Navigation - Responsive Carousel/Slider */}
                        <div className="mb-12 relative">
                            {/* Large Screen: Carousel with Navigation */}
                            <div className="hidden lg:block">
                                <div className="flex justify-center items-center space-x-4">
                                    {/* Previous Button */}
                                    {totalButtonSlides > 1 && (
                                        <button
                                            onClick={prevButtonSlide}
                                            className="bg-gray-800/80 hover:bg-gray-700/90 text-white p-3 rounded-full transition-all duration-300 backdrop-blur-sm border border-gray-600/50 shadow-lg"
                                        >
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                                            </svg>
                                        </button>
                                    )}

                                    {/* Category Buttons - Carousel */}
                                    <div className="flex gap-4 overflow-hidden px-2 py-2">
                                        <AnimatePresence mode="wait" custom={slideDirection}>
                                            <motion.div
                                                key={currentButtonSlide}
                                                className="flex gap-4"
                                                custom={slideDirection}
                                                variants={slideVariants}
                                                initial="enter"
                                                animate="center"
                                                exit="exit" 
                                                transition={{ 
                                                    type: "spring",
                                                    stiffness: 300,
                                                    damping: 30,
                                                    duration: 0.5
                                                }}
                                            >
                                                {displayedButtons.map((category) => (
                                                    <motion.button
                                                        key={category}
                                                        onClick={() => handleCategoryChange(category)}
                                                        className={`transition-all duration-300 text-xl whitespace-nowrap flex-shrink-0 heading-malking flex items-center justify-center ${
                                                            activeCategory === category
                                                                ? 'text-white'
                                                                : 'text-white hover:text-gray-200'
                                                        }`}
                                                        style={{
                                                            width: '285px',
                                                            height: '70px',
                                                            backgroundImage: activeCategory === category
                                                                ? "url('/about/button-card-active.png')"
                                                                : "url('/about/button-card.png')",
                                                            backgroundSize: '100% 100%',
                                                            backgroundRepeat: 'no-repeat',
                                                            backgroundPosition: 'center',
                                                        }}
                                                        whileHover={{ scale: 1.05 }}
                                                        whileTap={{ scale: 0.95 }}
                                                        layout
                                                    >
                                                        {category}
                                                    </motion.button>
                                                ))}
                                            </motion.div>
                                        </AnimatePresence>
                                    </div>

                                    {/* Next Button */}
                                    {totalButtonSlides > 1 && (
                                        <button
                                            onClick={nextButtonSlide}
                                            className="bg-gray-800/80 hover:bg-gray-700/90 text-white p-3 rounded-full transition-all duration-300 backdrop-blur-sm border border-gray-600/50 shadow-lg"
                                        >
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                            </svg>
                                        </button>
                                    )}
                                </div>

                                {/* Carousel Indicators */}
                                {totalButtonSlides > 1 && (
                                    <div className="flex justify-center mt-4 space-x-2">
                                        {Array.from({ length: totalButtonSlides }).map((_, index) => (
                                            <button
                                                key={index}
                                                onClick={() => {
                                                    setSlideDirection(index > currentButtonSlide ? 1 : -1);
                                                    setCurrentButtonSlide(index);
                                                }}
                                                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                                                    index === currentButtonSlide ? 'bg-cyan-400' : 'bg-gray-600 hover:bg-gray-400'
                                                }`}
                                            />
                                        ))}
                                    </div>
                                )}
                            </div>

                            {/* Small/Medium Screen: Horizontal Slider */}
                            <div className="block lg:hidden">
                                <div className="overflow-x-auto scrollbar-hide">
                                    <div className="flex gap-4 px-4 min-w-max justify-start">
                                        {displayedButtons.map((category) => (
                                            <motion.button
                                                key={category}
                                                onClick={() => handleCategoryChange(category)}
                                                className={`transition-all duration-300 whitespace-nowrap flex-shrink-0 flex items-center justify-center ${
                                                    activeCategory === category
                                                        ? 'text-white'
                                                        : 'text-white hover:text-gray-200'
                                                }`}
                                                style={{
                                                    width: '185px',
                                                    height: '45px',
                                                    backgroundImage: activeCategory === category
                                                        ? "url('/about/button-card-active.png')"
                                                        : "url('/about/button-card.png')",
                                                    backgroundSize: '100% 100%',
                                                    backgroundRepeat: 'no-repeat',
                                                    backgroundPosition: 'center',
                                                    backdropFilter: 'blur(5px)'
                                                }}
                                                whileHover={{ scale: 1.05 }}
                                                whileTap={{ scale: 0.95 }}
                                            >
                                                {category}
                                            </motion.button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Team Members Grid - Show All */}
                        {currentTeam.length > 0 ? (
                            <motion.div 
                                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12"
                                key={activeCategory}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5 }}
                            >
                                {currentTeam.map((member) => (
                                        <motion.div
                                            key={member.id}
                                            initial="visible"
                                            animate="visible"
                                            variants={cardVariants}
                                            whileHover={{ 
                                                scale: 1.05,
                                                y: -10
                                            }}
                                            className="group cursor-pointer"
                                        >
                                            {/* Card Container */}
                                            <div 
                                                className="relative overflow-hidden py-4"
                                                style={{
                                                    backgroundImage: "url('/card.png')",
                                                    backgroundSize: "100% 100%",
                                                    backgroundPosition: "center",
                                                    backgroundRepeat: "no-repeat",
                                                    minHeight: "300px",
                                                    width: "full",
                                                }}
                                            >
                                                {/* Member Image */}
                                                <div className="mb-3 mt-4">
                                                    <div 
                                                        className="w-72 h-72 mx-auto overflow-hidden shadow-2xl relative mt-12 image-container rounded-2xl"
                                                        style={{
                                                            backgroundImage: "url('/card-black.svg')",
                                                            backgroundSize: "100% 100%",
                                                            backgroundPosition: "center",
                                                            backgroundRepeat: "no-repeat"
                                                        }}
                                                    >
                                                        <Image
                                                            src={member.image}
                                                            alt={member.name}
                                                            width={400}
                                                            height={400}
                                                            className="w-full h-full object-cover"
                                                            style={{
                                                                imageRendering: 'crisp-edges',
                                                                filter: 'contrast(1.1) saturate(1.1) brightness(1.05)',
                                                            }}
                                                            quality={100}
                                                            priority={false}
                                                        />
                                                        {/* Smooth blur overlay at bottom */}
                                                        <BlurEffect className="z-10 h-24 bg-gradient-to-t from-black/75 to-transparent" position="bottom" intensity={75}/>
                                                    </div>
                                                </div>

                                                {/* Member Info */}
                                                <div className="text-center px-2">
                                                    <h3 className="text-2xl font-bold mb-1 satoshi-bold bg-gradient-to-r from-blue-50 via-blue-100 to-blue-600 bg-clip-text text-transparent">
                                                        {member.name}
                                                    </h3>
                                                    <div className="flex items-center justify-center space-x-2">
                                                        <p className="text-orange-400 font-semibold text-xl satoshi-medium">
                                                            {member.role}
                                                        </p>
                                                        
                                                        {/* LinkedIn Icon */}
                                                        <motion.a
                                                            href={member.linkedin}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="inline-flex items-center justify-center"
                                                            whileHover={{ scale: 1.1 }}
                                                            whileTap={{ scale: 0.95 }}
                                                        >
                                                            <Image
                                                                src="/about/linkedin-icon.svg"
                                                                alt="LinkedIn"
                                                                width={16}
                                                                height={16}
                                                                className="w-5 h-5"
                                                            />
                                                        </motion.a>
                                                    </div>
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))}
                                </motion.div>
                            ) : (
                                <div className="text-center py-20">
                                    <h3 className="text-2xl font-bold text-white mb-4">Coming Soon</h3>
                                    <p className="text-gray-400">This team section is under development</p>
                                </div>
                            )}
                        </motion.div>
                    </div>
                </motion.section>
            </div>
        );
    };

    export default AboutPage;