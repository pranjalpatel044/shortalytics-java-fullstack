import React, { useState } from "react";
import Graph from "./Graph";
import { useStoreContext } from "../../contextApi/ContextApi";
import { useFetchMyShortUrls, useFetchTotalClicks } from "../../hooks/useQuery";
import ShortenPopUp from "./ShortenPopUp";
import { FaLink } from "react-icons/fa";
import ShortenUrlList from "./ShortenUrlList";
import { useNavigate } from "react-router-dom";
import Loader from "../Loader";
import { motion } from "framer-motion";

const DashboardLayout = () => {
  const { token } = useStoreContext();
  const navigate = useNavigate();
  const [shortenPopUp, setShortenPopUp] = useState(false);

  function onError() {
    navigate("/error");
  }

  const { isLoading, data: myShortenUrls, refetch } = useFetchMyShortUrls(token, onError);
  const { isLoading: loader, data: totalClicks } = useFetchTotalClicks(token, onError);

  return (
    <div className="relative min-h-[calc(100vh-64px)] flex justify-center items-start bg-gradient-to-br from-[#0f172a] via-[#1e1b4b] to-[#1e293b] overflow-hidden px-4 sm:px-6 lg:px-12 py-6">
      
      {/* Decorative Gradient Blobs */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-gradient-to-r from-[#7F00FF] to-[#E100FF] rounded-full blur-3xl opacity-20 animate-pulse" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-gradient-to-r from-cyan-400 to-blue-600 rounded-full blur-3xl opacity-20 animate-pulse delay-300" />

      {loader ? (
        <Loader />
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative z-10 w-full max-w-7xl"
        >
          {/* Glass Container */}
          <div className="bg-white/10 backdrop-blur-xl border border-white/20 shadow-xl rounded-3xl p-8 flex flex-col gap-8">
            
            {/* Graph Section */}
            <div className="h-96 relative bg-white/5 rounded-2xl p-4 shadow-inner border border-white/10">
              {(!totalClicks || totalClicks.length === 0) && (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <h1 className="text-white font-serif text-2xl font-bold mb-2">
                    No Analytics Available Yet
                  </h1>
                  <p className="text-gray-300 sm:w-96 w-[90%] text-sm sm:text-base">
                    Share your shortened links to start tracking engagement and view analytics here.
                  </p>
                </div>
              )}
              <Graph graphData={totalClicks} />
            </div>

            {/* Create Short URL Button */}
            <div className="flex justify-end">
              <motion.button
                onClick={() => setShortenPopUp(true)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-[#7F00FF] to-[#E100FF] px-6 py-3 rounded-lg text-white font-semibold shadow-lg shadow-[#7F00FF]/40 hover:shadow-[#E100FF]/60 transition-all duration-300"
              >
                + Create New Short Link
              </motion.button>
            </div>

            {/* URL List Section */}
            <div className="grid gap-4">
              {!isLoading && myShortenUrls.length === 0 ? (
                <div className="flex justify-center pt-6">
                  <div className="flex gap-3 items-center py-6 px-5 sm:px-10 rounded-xl shadow-lg bg-white/10 backdrop-blur-md border border-white/20">
                    <FaLink className="text-blue-400 sm:text-2xl text-lg" />
                    <h1 className="text-gray-200 font-montserrat sm:text-[18px] text-[15px] font-medium">
                      You haven’t created any short links yet.
                    </h1>
                  </div>
                </div>
              ) : (
                <ShortenUrlList data={myShortenUrls} />
              )}
            </div>
          </div>
        </motion.div>
      )}

      {/* Shorten URL Popup */}
      <ShortenPopUp refetch={refetch} open={shortenPopUp} setOpen={setShortenPopUp} />
    </div>
  );
};

export default DashboardLayout;
