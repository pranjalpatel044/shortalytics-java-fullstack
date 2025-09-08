import dayjs from "dayjs";
import React, { useEffect, useState } from "react";
import CopyToClipboard from "react-copy-to-clipboard";
import { FaExternalLinkAlt, FaRegCalendarAlt } from "react-icons/fa";
import { IoCopy } from "react-icons/io5";
import { LiaCheckSolid } from "react-icons/lia";
import { MdAnalytics, MdOutlineAdsClick } from "react-icons/md";
import api from "../../api/api";
import { Link, useNavigate } from "react-router-dom";
import { useStoreContext } from "../../contextApi/ContextApi";
import { Hourglass } from "react-loader-spinner";
import Graph from "./Graph";
import { motion } from "framer-motion";

const ShortenItem = ({ originalUrl, shortUrl, clickCount, createdDate }) => {
  const { token } = useStoreContext();
  const navigate = useNavigate();
  const [isCopied, setIsCopied] = useState(false);
  const [analyticToggle, setAnalyticToggle] = useState(false);
  const [loader, setLoader] = useState(false);
  const [selectedUrl, setSelectedUrl] = useState("");
  const [analyticsData, setAnalyticsData] = useState([]);

  const subDomain = import.meta.env.VITE_REACT_FRONT_END_URL.replace(
    /^https?:\/\//,
    ""
  );

  const analyticsHandler = (shortUrl) => {
    if (!analyticToggle) setSelectedUrl(shortUrl);
    setAnalyticToggle(!analyticToggle);
  };

  const fetchMyShortUrl = async () => {
    setLoader(true);
    try {
      const startDate = dayjs()
        .subtract(1, "year")
        .startOf("day")
        .format("YYYY-MM-DDTHH:mm:ss");
      const endDate = dayjs().endOf("day").format("YYYY-MM-DDTHH:mm:ss");

      const { data } = await api.get(
        `/api/urls/analytics/${selectedUrl}?startDate=${startDate}&endDate=${endDate}`,
        {
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setAnalyticsData(data);
      setSelectedUrl("");
    } catch (error) {
      navigate("/error");
      console.error("Analytics fetch error:", error);
    } finally {
      setLoader(false);
    }
  };

  useEffect(() => {
    if (selectedUrl) fetchMyShortUrl();
  }, [selectedUrl]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="relative bg-gradient-to-br from-[#0f172a]/80 to-[#1e1b4b]/80 
                 backdrop-blur-xl rounded-2xl shadow-xl border border-white/10 
                 p-6 mb-6 hover:scale-[1.02] transition-transform duration-300"
    >
      {/* Top Section */}
      <div className="flex sm:flex-row flex-col justify-between items-start gap-5">
        {/* URL Info */}
        <div className="flex-1 space-y-2">
          <div className="flex items-center gap-2 text-cyan-400 font-semibold text-lg">
            <Link
              target="_blank"
              to={`${import.meta.env.VITE_REACT_FRONT_END_URL}/s/${shortUrl}`}
              className="hover:underline truncate"
            >
              {subDomain}/s/{shortUrl}
            </Link>
            <FaExternalLinkAlt className="text-cyan-300 text-sm" />
          </div>

          <p className="text-gray-300 text-sm break-all">{originalUrl}</p>

          <div className="flex gap-6 pt-4 text-sm font-medium">
            <div className="flex items-center gap-2 text-emerald-400">
              <MdOutlineAdsClick className="text-lg" />
              <span>{clickCount}</span>
              <span>{clickCount === 1 ? "Click" : "Clicks"}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-400">
              <FaRegCalendarAlt />
              <span>{dayjs(createdDate).format("MMM DD, YYYY")}</span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex sm:flex-row flex-col gap-3 sm:items-center">
          {/* Copy Button */}
          <CopyToClipboard
            text={`${import.meta.env.VITE_REACT_FRONT_END_URL}/s/${shortUrl}`}
            onCopy={() => setIsCopied(true)}
          >
            <button className="flex items-center justify-center gap-2 px-5 py-2 
                               rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 
                               text-white font-medium shadow-lg hover:shadow-xl 
                               hover:scale-105 transition-transform duration-300">
              {isCopied ? "Copied" : "Copy"}{" "}
              {isCopied ? <LiaCheckSolid className="text-md" /> : <IoCopy className="text-md" />}
            </button>
          </CopyToClipboard>

          {/* Analytics Button */}
          <button
            onClick={() => analyticsHandler(shortUrl)}
            className="flex items-center justify-center gap-2 px-5 py-2 
                       rounded-xl bg-gradient-to-r from-pink-500 to-rose-600 
                       text-white font-medium shadow-lg hover:shadow-xl 
                       hover:scale-105 transition-transform duration-300"
          >
            Analytics <MdAnalytics className="text-md" />
          </button>
        </div>
      </div>

      {/* Analytics Section */}
      <motion.div
        initial={{ height: 0, opacity: 0 }}
        animate={{ height: analyticToggle ? "auto" : 0, opacity: analyticToggle ? 1 : 0 }}
        transition={{ duration: 0.5 }}
        className="overflow-hidden mt-6"
      >
        <div className="border-t border-white/20 pt-6">
          {loader ? (
            <div className="flex justify-center items-center min-h-[250px]">
              <Hourglass height="50" width="50" colors={["#22d3ee", "#6366f1"]} />
            </div>
          ) : analyticsData.length === 0 ? (
            <div className="flex flex-col items-center text-center py-10">
              <h1 className="text-gray-300 font-semibold text-lg mb-2">No Data Available</h1>
              <p className="text-gray-400 text-sm">
                Share your short link to start tracking clicks and engagement.
              </p>
            </div>
          ) : (
            <Graph graphData={analyticsData} />
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ShortenItem;
