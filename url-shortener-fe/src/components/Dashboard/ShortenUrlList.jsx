import React from "react";
import ShortenItem from "./ShortenItem";

const ShortenUrlList = ({ data }) => {
  if (!data || data.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <h2 className="text-slate-800 font-semibold text-lg sm:text-xl mb-2">
          No Short Links Yet
        </h2>
        <p className="text-slate-600 text-sm sm:text-base max-w-md">
          Start creating short links to see them listed here and track analytics in real time.
        </p>
      </div>
    );
  }

  return (
    <div className="my-8 space-y-6">
      {data.map((item) => (
        <ShortenItem key={item.id} {...item} />
      ))}
    </div>
  );
};

export default ShortenUrlList;
