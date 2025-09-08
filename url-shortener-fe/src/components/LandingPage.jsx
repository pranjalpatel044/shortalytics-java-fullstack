import { useNavigate } from "react-router-dom";
import React from "react";
import { motion } from "framer-motion";

import Card from "./Card";
import { useStoreContext } from "../contextApi/ContextApi";

const LandingPage = () => {
  const navigate = useNavigate();
  const { token } = useStoreContext();

  const dashBoardNavigateHandler = () => {
    navigate(token ? "/dashboard" : "/login");
  };

  return (
    <div className="min-h-[calc(100vh-64px)] relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0f172a] via-[#1e1b4b] to-[#1e293b] -z-10" />

      {/* Accent blobs */}
      <div className="absolute -top-20 -left-20 w-96 h-96 bg-[#7F00FF]/20 blur-3xl rounded-full -z-10" />
      <div className="absolute bottom-0 right-0 w-[28rem] h-[28rem] bg-[#E100FF]/20 blur-3xl rounded-full -z-10" />

      {/* Hero Section */}
      <div className="lg:flex-row flex-col lg:py-16 pt-24 lg:gap-20 gap-12 flex justify-between items-center max-w-7xl mx-auto px-6 lg:px-14">
        {/* Left Content */}
        <div className="flex-1 text-center lg:text-left">
          <motion.h1
            initial={{ opacity: 0, y: -80 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-extrabold font-roboto text-transparent bg-clip-text bg-gradient-to-r from-[#7F00FF] via-[#9D00FF] to-[#E100FF] md:text-6xl sm:text-5xl text-4xl leading-tight animate-gradient"
          >
            Smarter Link Management with Shortalytics
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-gray-300 text-base my-6 max-w-xl mx-auto lg:mx-0 leading-relaxed"
          >
            Streamline the way you share links. Generate clean, concise URLs
            in seconds — and track every click with powerful analytics.
            Fast, secure, and built for scale.
          </motion.p>

          <div className="flex items-center justify-center lg:justify-start gap-4 mt-6">
            <motion.button
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              onClick={dashBoardNavigateHandler}
              className="bg-gradient-to-r from-[#7F00FF] via-[#9D00FF] to-[#E100FF] w-44 text-white rounded-lg py-3 font-semibold shadow-lg shadow-[#7F00FF]/40 hover:shadow-[#E100FF]/50 hover:scale-105 transition-all"
            >
              Manage Links
            </motion.button>

            <motion.button
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              onClick={dashBoardNavigateHandler}
              className="border border-cyan-400 text-cyan-300 w-44 rounded-lg py-3 font-semibold hover:bg-cyan-400/10 hover:shadow-lg hover:shadow-cyan-400/30 hover:scale-105 transition-all"
            >
              Create Short Link
            </motion.button>
          </div>
        </div>

        {/* Right Illustration */}
        <div className="flex-1 flex justify-center w-full relative">
          {/* Glow effect behind image */}
          <div className="absolute w-[380px] h-[380px] bg-gradient-to-r from-[#7F00FF]/30 via-[#9D00FF]/20 to-[#E100FF]/30 blur-3xl rounded-full -z-10" />
          <motion.img
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1, y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity, repeatType: "mirror" }}
            className="sm:w-[480px] w-[360px] object-cover rounded-xl shadow-lg shadow-[#7F00FF]/30"
            src="/images/img1.png"
            alt="Shortalytics UI illustration"
          />
        </div>
      </div>

      {/* Features Section */}
      <div className="sm:pt-20 pt-14 max-w-7xl mx-auto px-6 lg:px-14">
        <motion.p
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-white font-roboto font-bold max-w-3xl mx-auto text-3xl text-center"
        >
          Trusted by individuals and teams across top organizations worldwide
        </motion.p>

        <div className="pt-10 pb-16 grid xl:grid-cols-4 lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-8">
          <Card
            title="Simple URL Shortening"
            desc="Create short, memorable links in just a few clicks with a clean interface and seamless user experience."
          />
          <Card
            title="Powerful Analytics"
            desc="Track every click with detailed insights — location, device, and referral sources — for smarter decisions."
          />
          <Card
            title="Enhanced Security"
            desc="Your links are protected with enterprise-grade encryption and security protocols for full reliability."
          />
          <Card
            title="Fast and Reliable"
            desc="Blazing-fast redirects and 99.9% uptime ensure your links are always live and ready to go."
          />
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
