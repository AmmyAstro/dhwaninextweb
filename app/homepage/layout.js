"use client";
import Footerlinks from "@/components/Footerlinks";
import Header from "@/components/Header";
import Navbarmob from "@/components/Navbarmob";
import Callchatsec from "@/components/Smcompo/Callchatsec";
import SignInModal from "@/components/Homepagecomp/Signin/Signin"; 
import { useState } from "react";


export default function layout({ children }) {
  const [showSignInModal, setShowSignInModal] = useState(false);
  return (
    <>
      <div className="head_nav_top_all fixed top-0 left-0 z-333">
      <Header openSignInModal={() => setShowSignInModal(true)} />
                <Navbarmob />   
           </div>
      <div className="lg:pt-36 md:pt-34 sm:pt-34 pt-12 flex justify-center w-full">
        {children}
      </div>
      <Callchatsec />
      <Footerlinks />
        {showSignInModal && (
        <SignInModal onClose={() => setShowSignInModal(false)} />
      )}
    </>
  );
}
