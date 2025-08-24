"use client";

import React from "react";
import Image from "next/image";
import pickDelivery from "../../../public/pick-delivery.png";
import yoma from "../../../public/yoma.png";
import woolRug from "../../../public/wool-rug.png";
import beauty from "../../../public/beauty.png";
import restoreTech from "../../../public/restore-tech.png";

const logos = [
  { src: pickDelivery, alt: "Pick Delivery" },
  { src: yoma, alt: "Yoma" },
  { src: woolRug, alt: "Wool Rug" },
  { src: beauty, alt: "Beauty" },
  { src: restoreTech, alt: "Restore Tech" },
];

const ClientsSection = () => (
  <section className="w-screen bg-[#E5E2F1] py-[2vw]">
    <div
      className="flex justify-center items-center gap-8  overflow-x-auto scrollbar-hide"
      style={{ WebkitOverflowScrolling: "touch" }}
    >
      {logos.map((logo, i) => (
        <div key={i} className="flex flex-col items-center flex-shrink-0">
          <Image
            src={logo.src}
            alt={logo.alt}
            width={140}
            height={50}
            className="grayscale opacity-70 transition-all duration-300 hover:grayscale-0 hover:opacity-100"
            style={{ objectFit: "contain" }}
          />
        </div>
      ))}
    </div>
    <style jsx global>{`
      .scrollbar-hide {
        scrollbar-width: none;
        -ms-overflow-style: none;
      }
      .scrollbar-hide::-webkit-scrollbar {
        display: none;
      }
    `}</style>
  </section>
);

export default ClientsSection;
