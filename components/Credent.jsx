import Image from "next/image";

const PROMISES = [
  { title: "Spiritually Aligned Traditional Solutions", icon: "/ds-img/cred1.webp" },
  // { title: "Abhimantarit & Energized Products", icon: "/ds-img/cred2.webp" },
  { title: "Hassle-Free Delivery Across India", icon: "/ds-img/cred3.webp" },
  { title: "Data-backed Astrological Insights", icon: "/ds-img/cred4.webp" },
  { title: "Guidance by Licensed Astrologers", icon: "/ds-img/cred5.webp" },
  // { title: "Lab-Certified & Abhimantarit Products", icon: "/ds-img/cred5.webp" },
];

const STATS = [
  { title: "Licensed Guides", icon: "/ds-img/cred5.webp" },
  { title: "2K Astrologers", icon: "/ds-img/cred6.webp" },
  { title: "50 Lakh Customer Base", icon: "/ds-img/cred7.webp" },
  { title: "200K Kundalis Served", icon: "/ds-img/cred8.webp" },
];

export default function PromisesCredentials() {
  return (
    <section className="relative py-8 bg-linear-to-b from-[#f6f0ff] to-[#ede4ff]">
      <div className="max-w-7xl mx-auto px-4">


        <h2 className="text-center text-xl md:text-2xl font-semibold text-[#2a0e44] mb-8">
          • Dhwani Astro Promises & Credentials At a Glance •
        </h2>


        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 mb-5">
          {PROMISES.map((item, index) => (
            <Card
              key={index}
              title={item.title}
              icon={item.icon}
            />
          ))}
        </div>


        <div className="flex items-center justify-center mb-5">
          <span className="w-24 h-px bg-[#f9ca5c]" />
          <span className="mx-3 text-[#f9ca5c] text-xl">✦</span>
          <span className="w-24 h-px bg-[#f9ca5c]" />
        </div>




        <div
          className="mt-5 rounded-2xl px-6 py-8 shadow-lg bg-cover bg-center relative overflow-hidden"
          style={{ backgroundImage: "url('/ds-img/credbck.jpg')", }} >
          <div className="absolute inset-0 bg-white/0 backdrop-blur-xs" />
      
<div className="relative rounded-2xl px-10 py-8  flex flex-col bg-white/60 ">
  <div>
    hello
  </div>
            <div className="grid md:grid-cols-5 gap-6 text-center">
            <Stat value="2K" label="Astrologers" />
            <Stat value="50 Lakh" label="Customer Base" />
            <Stat value="200K" label="Kundalis Served" />
            <Stat value="100K" label="Consultations" />
            <Stat value="100K" label="Consultations" />
          </div>
</div>
        </div>


      </div>
    </section>
  );
}

function Card({ icon, title }) {
  return (
    <div
      className="group relative flex flex-col gap-1 justify-center rounded-2xl px-4 py-4 text-center shadow-xl border border-[#d6b76c]/30 hover:-translate-y-1 transition overflow-hidden"
      style={{
        backgroundImage: "url('/ds-img/credbck.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >

      <div className="absolute inset-0 bg-[#2b123f]/35 backdrop-blur-xs" />


      <div className="relative flex flex-col justify-between gap-1">
        <div className="flex justify-center">
          <Image
            src={icon}
            alt={title}
            width={42}
            height={42}
          />
        </div>

        <p className="text-[#f3e6b8] font-medium text-[15px]">
          {title}
        </p>
      </div>
    </div>

  );
}

function Stat({ value, label }) {
  return (
    <div>
      <p className="text-2xl font-bold text-[#f5db7b]">
        {value}
      </p>
      <p className="text-sm text-[#ffdd62] mt-1">
        {label}
      </p>
    </div>
  );
}
