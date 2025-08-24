const services = [
  {
    title: "Brand Strategy & Identity",
    desc: "We build brands with purpose. Our process goes beyond aesthetics to develop authentic brand identities—including logos, messaging, and full brand guidelines—that capture your essence and foster lasting connections with your target market.",
  },
  {
    title: "Web Design & Development",
    desc: "Your digital storefront should impress and perform. We create sleek, user-centric websites that are fully responsive, SEO-friendly, and built to convert. From sleek brochuresites to robust e-commerce platforms, we build digital experiences that grow with you.",
  },
  {
    title: "Content & Media Production",
    desc: "Tell your story with impact. Our team produces high-quality video, photography, and motion graphics that capture attention and communicate your message. We also handle end-to-end content strategy and distribution to boost visibility and engagement across channels.",
  },
  {
    title: "Social Media Strategy & Community Management",
    desc: "Transform your social channels into growth engines. We develop data-informed strategies, create scroll-stopping content, and manage day-to-day engagement to build authentic communities—driving brand affinity and measurable results on platforms like Instagram, TikTok, LinkedIn, and beyond.",
  },
  {
    title: "Experiential & Event Marketing",
    desc: "Create moments that matter. We design immersive brand experiences—from pop-ups and product launches to interactive installations—that foster real-world connections and turn audiences into advocates through creativity and emerging technology.",
  },
  {
    title: "Packaging & 3D Brand Assets",
    desc: "Stand out on the shelf and screen. We design striking packaging, labels, and 3D visualizations that not only reflect your brand's quality but are also optimized for manufacturability and market appeal.",
  },
];

const OurServicesSection = () => (
  <section className="w-full bg-white py-8 md:py-[3vw]">
    <div className="max-w-[1200px] mx-auto px-4">
      {/* Heading */}
      <div className="flex flex-col items-center justify-center mb-4 md:mb-[1vw]">
        <div className="flex items-center w-full justify-center">
          <span className="w-10 h-1 bg-[#FF5A00] rounded-full mr-2 md:w-[60px] md:h-[4px] md:mr-[1vw]" />
          <h2 className="text-[7vw] md:text-[2.5vw] font-bold text-[#0D1164] mx-2 text-center">
            Our Services
          </h2>
          <span className="w-10 h-1 bg-[#FF5A00] rounded-full ml-2 md:w-[60px] md:h-[4px] md:ml-[1vw]" />
        </div>
      </div>
      {/* Subheading */}
      <div className="text-center text-[#666] text-[5vw] md:text-[1.2vw] mb-6 md:mb-[2vw] max-w-[1100px] mx-auto font-normal">
        We combine data-driven strategy, creative storytelling, and expert media
        buying to deliver real results for your business. Our team manages
        campaigns across all major platforms—Facebook, Instagram, TikTok, and
        more—so you can focus on growth.
      </div>
      {/* Services grid */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-[1vw] lg:grid-cols-3">
        {services.map((service) => (
          <div
            key={service.title}
            className="bg-[#EFEFEF] rounded-2xl p-2 md:p-[1vw] shadow-sm"
          >
            <h3 className="text-[5vw] md:text-[1.3vw] font-semibold text-[#222] mb-2 md:mb-[0.7vw]">
              {service.title}
            </h3>
            <p className="text-[4vw] md:text-[0.95vw] text-[#444] font-normal">
              {service.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default OurServicesSection;
