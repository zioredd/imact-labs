import Button from "./Button";

const RevenuePowerhouseSection = () => (
  <section className="w-screen min-h-[80vh] flex flex-col items-center justify-center bg-[#e5e2f1] px-4 py-12">
    <div className="max-w-4xl w-full mx-auto text-center">
      <h2 className="font-serif font-bold text-[#0D1164] text-[7vw] md:text-[3vw] leading-tight mb-6">
        Turn Your Brand into a Revenue–
        <br className="hidden md:block" />
        Driving Powerhouse
      </h2>
      <div className="text-[#0D1164] text-[5vw] md:text-[1.3vw] font-normal mb-10">
        Our Advertising Agency in Ethiopia is Committed to Helping Your Brand
        Capture Attention, Drive Action, and Achieve Results.
      </div>
      <Button />
    </div>
  </section>
);

export default RevenuePowerhouseSection;
