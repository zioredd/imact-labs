const stats = [
  { value: "2x", label: "ROI Growth" },
  { value: "40%+", label: "Lower CAC" },
  { value: "60%", label: "Brand Recognition" },
  { value: "95%", label: "Client Retention Rate" },
];

const StatsSection = () => (
  <section className="w-screen bg-white py-[5vw]">
    <div className="max-w-[1100px] mx-auto px-4 text-center">
      <h2 className="text-[6vw] md:text-[2.5vw] font-bold text-[#0D1164] mb-[2vw]">
        Marketing That Makes a Lasting Impact
      </h2>
      <div className="text-[5vw] md:text-[1.3vw] text-[#666] mb-[1vw] font-normal">
        At Impact Labs, our mission is to empower businesses and entrepreneurs
        to grow online through creative digital marketing, paid advertising, and
        authentic brand storytelling. We believe in making real results
        accessible to everyone, no matter where you start.
      </div>
      <div className="flex justify-center mb-[3vw]">
        <span className="inline-block bg-[#E5E2F1] text-[#0D1164] text-[5vw] md:text-[1vw] font-semibold px-6 py-2 my-2 rounded-full shadow-sm">
          Our Proven Track Record of Success
        </span>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-b border-[#eee]">
        {stats.map((stat, i) => (
          <div
            key={stat.label}
            className={`py-[2vw] px-[1vw] border-[#eee] 
              ${i % 2 === 0 && "border-r"} 
              ${i < 2 && "border-b lg:border-b-0"} 
              ${i !== stats.length - 1 && "lg:border-r"}`}
          >
            <div className="text-[8vw] md:text-[2vw] font-extrabold text-[#0D1164] mb-[0.5vw]">
              {stat.value}
            </div>
            <div className="text-[4vw] md:text-[1.2vw] font-bold text-[#666]">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default StatsSection;
