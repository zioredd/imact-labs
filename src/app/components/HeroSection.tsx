import Image from "next/image";
import bg from "../../../public/hand-drawn-abstract-outline-background.png";
import Button from "./Button";

const telegramUrl = "https://t.me/roiznid"; // Replace with your actual Telegram username

const HeroSection = () => (
  <div className="relative max-h-screen w-screen overflow-hidden">
    {/* Background image */}
    <div className="absolute inset-0 z-0">
      <Image
        src={bg}
        alt="Background"
        fill
        style={{
          objectFit: "cover",
          objectPosition: "center",
          opacity: 0.05,
        }}
        className="pointer-events-none select-none"
      />
    </div>
    {/* Overlay content */}
    <div className="relative z-10 flex flex-col justify-center min-h-screen px-4 sm:px-8 md:px-[6vw]">
      <div className="w-full max-w-6xl mx-auto text-left">
        {/* Orange headline */}
        <div className="flex items-center mb-4 md:mb-[1.2vw]">
          <span className="flex hidden md:block w-[60px] h-[5px] bg-[#F78D60] mr-1 md:mr-[0.7vw]" />
          <span className="text-[#8A7EAD]  md:text-[1.5vw] font-bold text-center md:text-left">
            Generate Leads. Close Sales. Grow Revenue.
          </span>
        </div>
        {/* Main heading */}
        <h1 className="text-2xl md:text-[3.2vw] font-bold md:font-extrabold leading-tight text-[#0D1164] mb-4 md:mb-[1.2vw] max-w-[90%] md:max-w-[80%] text-center md:text-left">
          We Help Businesses Generate More Leads and Sales Through Social Media
          Marketing and Paid Ads
        </h1>

        {/* Subheading */}
        <div className="text-lg md:text-[1.3vw] font-bold text-[#777777] mb-4 md:mb-[1.2vw] text-center md:text-left">
          We Do Digital Marketing.
        </div>
        {/* Button */}
        <div className="text-center md:text-left">
          <Button />
        </div>
      </div>
    </div>
  </div>
);

export default HeroSection;
