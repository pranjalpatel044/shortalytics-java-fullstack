import React, { useState } from "react";
import { useStoreContext } from "../../contextApi/ContextApi";
import { useForm } from "react-hook-form";
import TextField from "../TextField";
import { Tooltip } from "@mui/material";
import { RxCross2 } from "react-icons/rx";
import api from "../../api/api";
import toast from "react-hot-toast";
import { motion } from "framer-motion";

const CreateNewShorten = ({ setOpen, refetch }) => {
  const { token } = useStoreContext();
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      originalUrl: "",
    },
    mode: "onTouched",
  });

  const createShortUrlHandler = async (data) => {
    setLoading(true);
    try {
      const { data: res } = await api.post("/api/urls/shorten", data, {
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Authorization: "Bearer " + token,
        },
      });

      const shortenUrl = `${
        import.meta.env.VITE_REACT_FRONT_END_URL + "/s/" + res.shortUrl
      }`;

      navigator.clipboard.writeText(shortenUrl).then(() => {
        toast.success("Short URL Copied to Clipboard 🎉", {
          position: "bottom-center",
          className: "mb-5",
          duration: 3000,
        });
      });

      reset();
      setOpen(false);
      refetch?.();
    } catch (error) {
      toast.error("Failed to create Short URL 🚫");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center w-full h-full px-4">
      <motion.form
        onSubmit={handleSubmit(createShortUrlHandler)}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="relative bg-[#0f172a]/90 backdrop-blur-md border border-[#7F00FF]/30
                   sm:w-[460px] w-full py-8 px-6 sm:px-8 rounded-2xl shadow-2xl shadow-[#7F00FF]/50 flex flex-col gap-6"
      >
        {/* Close Button */}
        <Tooltip title="Close">
          <button
            type="button"
            disabled={loading}
            onClick={() => setOpen(false)}
            className="absolute right-4 top-4 p-1 hover:bg-[#7F00FF]/20 rounded-full transition"
          >
            <RxCross2 className="text-white text-2xl" />
          </button>
        </Tooltip>

        {/* Title */}
        <h1 className="text-center font-bold text-2xl sm:text-3xl font-montserrat
                       bg-gradient-to-r from-[#7F00FF] via-[#C600FF] to-[#E100FF] 
                       bg-clip-text text-transparent">
          Create Short URL
        </h1>

        <p className="text-center text-gray-400 text-sm sm:text-base">
          Paste your long link below to generate a shortened URL instantly.
        </p>

        {/* Input Field */}
        <TextField
          label="Destination URL"
          required
          id="originalUrl"
          placeholder="https://example.com/my-long-url"
          type="url"
          message="URL is required"
          register={register}
          errors={errors}
        />

        {/* Submit Button */}
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          disabled={loading}
          className="w-full py-3 mt-2 rounded-xl font-semibold text-white
                     bg-gradient-to-r from-[#7F00FF] via-[#C600FF] to-[#E100FF] 
                     shadow-lg shadow-[#E100FF]/50 hover:opacity-90 transition-all duration-200"
          type="submit"
        >
          {loading ? "Generating..." : "Create Short Link"}
        </motion.button>
      </motion.form>
    </div>
  );
};

export default CreateNewShorten;
