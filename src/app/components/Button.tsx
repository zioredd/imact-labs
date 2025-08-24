import React from "react";

const telegramUrl = "https://t.me/roiznid"; // Replace with your actual Telegram username

const Button = () => {
  return (
    <div>
      <a
        href={telegramUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block"
      >
        <button className="bg-[#0D1164] text-white text-base md:text-[0.9vw] font-bold px-4 py-2 md:px-[1.2vw] md:py-[0.7vw] rounded shadow-lg hover:bg-[#1E279F] transition-all duration-200">
          CONTACT US &rarr;
        </button>
      </a>
    </div>
  );
};

export default Button;
