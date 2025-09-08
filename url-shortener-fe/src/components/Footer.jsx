import React from "react";
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa";
import { motion } from "framer-motion";

const socialLinks = [
  { icon: <FaFacebook />, color: "#1877F2", link: "#" },
  { icon: <FaInstagram />, color: "#E4405F", link: "#" },
  { icon: <FaLinkedin />, color: "#0A66C2", link: "#" },
];

const quickLinks = ["Home", "About", "Dashboard"];

const Footer = () => {
  return (
    <footer className="relative bg-[rgba(15,23,42,0.95)] backdrop-blur-xl text-gray-300 pt-16 pb-8 border-t border-cyan-500/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-14 grid sm:grid-cols-3 gap-12">
        {/* Brand & About */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h1 className="font-extrabold text-2xl sm:text-3xl bg-gradient-to-r from-[#00fff7] to-[#ff00d4] bg-clip-text text-transparent italic tracking-wider drop-shadow-lg">
            Shortalytics
          </h1>
          <p className="text-sm text-gray-400 leading-relaxed">
            Shortalytics helps you shorten, manage, and track all your links in
            one place. Fast, secure, and easy-to-use with smart analytics.
          </p>
        </motion.div>

        {/* Quick Links */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <h3 className="font-semibold text-white mb-3 text-lg">Quick Links</h3>
          <ul className="space-y-2">
            {quickLinks.map((link, idx) => (
              <li key={idx}>
                <a
                  href={`/${link.toLowerCase()}`}
                  className="text-sm transition-colors hover:text-cyan-400 hover:pl-2 inline-block duration-300"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Social & Contact */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <h3 className="font-semibold text-white mb-3 text-lg">
            Connect With Us
          </h3>
          <div className="flex space-x-6 mt-3 text-2xl">
            {socialLinks.map((social, idx) => (
              <motion.a
                key={idx}
                href={social.link}
                className="transition-transform transform hover:scale-110 duration-300"
                whileHover={{ y: -3 }}
              >
                <span
                  className="hover:drop-shadow-[0_0_10px] transition-all"
                  style={{ color: social.color }}
                >
                  {social.icon}
                </span>
              </motion.a>
            ))}
          </div>
          <p className="text-gray-400 text-sm mt-4">
            Questions? Email us at{" "}
            <a
              href="mailto:support@shortalytics.com"
              className="text-cyan-400 hover:underline"
            >
              support@shortalytics.com
            </a>
          </p>
        </motion.div>
      </div>

      {/* Divider */}
      <div className="mt-12 border-t border-white/10" />

      {/* Copyright */}
      <div className="mt-6 text-center text-gray-500 text-xs">
        &copy; 2025 Shortalytics. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
