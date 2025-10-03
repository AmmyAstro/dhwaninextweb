import Callchatsec from "@/components/Smcompo/Callchatsec";
import FAQue from "@/components/FAQue";
import Kuninterimg from "@/components/Kundli/Kundliinter/Kunfreeimg";
import Bestsell from "@/components/Smcompo/Bestsell";
import Freereport from "@/components/Smcompo/Freereport";
import Recastro from "@/components/Smcompo/Recastro";
import Sidebanner from "@/components/Smcompo/Sidebanner";
import Ytvideo from "@/components/Smcompo/Ytvideo";
import { ImBackward } from "react-icons/im";
import Link from "next/link";
export default function layout({ children }) {
  return (
    <>
      <section className="kundli-inter-page w-full flex flex-col items-center justify-center md:p-5 p-2">
        <div className="kundli-top-sec w-full">
          <Kuninterimg />
        </div>

        <div className="kundli-items-box-side flex flex-col md:grid grid-cols-4 md:px-0 lg:px-20 gap-2 lg:gap-5 py-5">
          <div className="kundli-items-main col-span-3 flex flex-col gap-2">
            <Link href={"/inKundli/getKundlipage"} className="text-2xl flex items-center gap-2 font-bold text-[#2f1254]"><ImBackward /><small className="text-xs font-extralight">Go to main page</small></Link>
            {children}
          </div>
          <div className="kundli-side flex flex-col gap-10 items-center justify-start ">
            {/* <Kunservice/> */}
            <Ytvideo />
            <Bestsell />
            <Sidebanner />
          </div>
        </div>

        <Freereport />
        <Recastro />
        <FAQue />
        <Callchatsec />

      </section>
    </>
  );
}
