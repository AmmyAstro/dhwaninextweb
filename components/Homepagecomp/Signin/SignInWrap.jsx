"use client";
import { useState } from "react";
import Header from "@/components/Header";
import Navbarmob from "@/components/Navbarmob";
import SignInModal from "@/components/Homepagecomp/Signin/Signin";

export default function SignInModalWrapper({ children }) {
  const [showSignInModal, setShowSignInModal] = useState(false);

  return (
    <>
      <div className="fixed top-0 left-0 head_nav_top_all z-333">
        <Header openSignInModal={() => setShowSignInModal(true)} />
        <Navbarmob />
      </div>
      {children}
      {showSignInModal && (
        <SignInModal onClose={() => setShowSignInModal(false)} />
      )}
    </>
  );
}
