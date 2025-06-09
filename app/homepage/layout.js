import Footerlinks from "@/components/Footerlinks";
import Header from "@/components/Header";
import Navbarmob from "@/components/Navbarmob";
import Callchatsec from "@/components/Smcompo/Callchatsec";
import Script from "next/script";

<Script
  src="https://cdn.jsdelivr.net/npm/flowbite@3.1.2/dist/flowbite.min.js"
  strategy="afterInteractive"
/>

export default function layout({ children }) {
  return (
    <>
      <div className="head_nav_top_all fixed top-0 left-0 z-333">
        <Header />
        <Navbarmob />      </div>
      <div className="lg:pt-36 md:pt-34 sm:pt-34 pt-12 flex justify-center w-full">
        {children}
      </div>
      <Callchatsec />
      <Footerlinks />
    </>
  );
}
