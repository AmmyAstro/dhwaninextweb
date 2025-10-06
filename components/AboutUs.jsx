"use client";
import useScrollZoom from "@/app/Hooks/scrollZoom";
import Image from "next/image";
import Link from "next/link";

export default function AboutUs() {
useScrollZoom(".head-wrap");
  return (
    <section className="bg-gradient-to-r from-purple-900  to-purple-900  p-5 mb-[1px] flex items-center justify-center">
      <div
        className="flex flex-col head-wrap items-center justify-between gap-3 about-us-da max-w-7xl lg:gap-10 sm:flex-column lg:flex-row justify-self-center ">
        <div className="image-da justify-self-center">
          <Image src="/ds-img/logo.webp" alt="about us image" className="w-43 h-15 sm:w-60 sm:h-20 justify-self-center" unoptimized
            width={200} height={200} />
        </div>
        <div className="about-con flex flex-col sm:w-[60%] w-full ">
          <h5 className="text-[#ffd70a] text-xl font-semibold">About Us</h5>
          <p className="text-[#fff] text-xs sm:text-sm lg:text-base">Dhwani Astro is India's most renowned astrology consultancy
            company. We're an online marketplace for  
            astrology and related counseling services. Promoted by Mrs. Dhwani Jain with blessing and mentorship of
            Pandit Gajanand Jee. We have expanded our focus on young people who need help with their mental health
            issues. In the meantime, our teams are working on different modalities in Reiki Healing, Vedic Practices,
            Meditation & etc.</p>
        </div>

        <div className="flex flex-col items-center gap-1 subsc-mail sm:gap-2 ">
          <h5 className="text-[#fff] text-sm sm:text-base font-bold">SUBSCRIBE TO OUR NEWSLETTER</h5>
          <p className="text-[#fff]  text-sm sm:text-base">Get Astrology Updates delivered to your doorstep.</p>
          <div className="flex items-center w-full input-search">
            <input className="input-email bg-[#fff] py-2 px-5 w-2/3" type="mail" placeholder="Enter E-mail ID" /> <button
              className="submit-email bg-[#ffd70a] text-[#000] py-2 px-5 w-1/3" type="submit">SUBMIT</button>
          </div>
        </div>
      </div>
    </section>
  );
}