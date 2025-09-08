import React from "react";
import { FaLink, FaShareAlt, FaEdit, FaChartLine } from "react-icons/fa";
import { motion, LazyMotion, domAnimation } from "framer-motion";

const features = [
  {
    icon: <FaLink className="text-blue-400 text-5xl" />,
    title: "Effortless URL Shortening",
    description:
      "Generate short, memorable links in seconds with our simple and intuitive interface.",
  },
  {
    icon: <FaShareAlt className="text-green-400 text-5xl" />,
    title: "Comprehensive Analytics",
    description:
      "Track clicks, locations, devices, and referrals with real-time analytics.",
  },
  {
    icon: <FaEdit className="text-purple-400 text-5xl" />,
    title: "Enterprise-Grade Security",
    description:
      "Your data is protected with encryption and modern security protocols.",
  },
  {
    icon: <FaChartLine className="text-pink-400 text-5xl" />,
    title: "Fast & Reliable Performance",
    description:
      "Lightning-fast redirects and 99.9% uptime with scalable infrastructure.",
  },
];

const AboutPage = () => {
  return (
    <div className="relative px-6 sm:px-10 lg:px-20 py-20 min-h-[calc(100vh-64px)]
        bg-gradient-to-br from-[#0f172a] via-[#1e1b4b] to-[#1e293b] text-gray-200 overflow-hidden">
      
      {/* Decorative Overlay */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 pointer-events-none" />

      <div className="max-w-6xl mx-auto text-center relative">
        <LazyMotion features={domAnimation}>
          
          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: -30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-4xl sm:text-5xl font-extrabold mb-6"
          >
            About{" "}
            <span className="bg-gradient-to-r from-[#7F00FF] to-[#E100FF] bg-clip-text text-transparent animate-gradient bg-[length:200%_200%]">
              Shortalytics
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-gray-300 text-base sm:text-lg max-w-3xl mx-auto mb-14 leading-relaxed"
          >
            Shortalytics is your all-in-one platform for smart link management.
            Shorten, share, and analyze URLs effortlessly — built for speed,
            security, and powerful insights.
          </motion.p>

          {/* Features Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-10">
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-2xl 
                           shadow-lg hover:shadow-xl p-8 flex flex-col items-center text-center 
                           transition-all duration-300"
              >
                <div className="mb-5 transition-transform hover:scale-110">
                  {feature.icon}
                </div>
                <h2 className="text-xl font-semibold mb-3 text-white">
                  {feature.title}
                </h2>
                <p className="text-gray-300 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </LazyMotion>
      </div>
    </div>
  );
};

export default AboutPage;
