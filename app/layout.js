"use client";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "swiper/css";
import "swiper/css/navigation";
import { Toaster } from 'react-hot-toast';
import Providers from "./redux/provider";
import { SocketProvider } from "./context/socketContext";
// import { ThemeModeScript } from "flowbite-react";

import Footerlinks from "@/components/Footerlinks";
import Header from "@/components/Header";
import Navbarmob from "@/components/Navbarmob";
import SignInModal from "@/components/Homepagecomp/Signin/Signin";
import { useState } from "react";
import { ChatToast } from "./common";
import { ZodiacProvider } from "@/components/navbarcomp/Horoscope/Zodyester/Context/ZodiacContext";
import ScrollToTop from "../Hooks/ScrollTop";

import { PersistGate } from "redux-persist/integration/react";
import { persistor } from "./redux/store";
// import { persistReducer } from "redux-persist";
// persistor 






// import {Providers} from "./redux/provider";



const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// export const metadata = {
//   title: "",
//   description: "Looking for an Online Jyotish consultation in Delhi? Check out Dhwani Astro and contact the best astrologer in India",
// };

export default function RootLayout({ children }) {
  const [showSignInModal, setShowSignInModal] = useState(false);


  return (
    <html lang="en">
      <title>Best Astrologer Near Me | Online Jyotish Consultation by Dhwani Astro</title>
      <link rel="icon" href="/favicon.png" />
      <link rel="icon" type="image/png" href="/favicon.png" />
      <meta name="description" content="Looking for an Online Jyotish consultation in Delhi? Check out Dhwani Astro and contact the best astrologer in India" />

      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <Providers>
            <PersistGate loading={null} persistor={persistor}>
          <ScrollToTop/>
          <ZodiacProvider>
            <SocketProvider>
              <div className="fixed top-0 left-0 head_nav_top_all z-333">
                <Header openSignInModal={() => setShowSignInModal(true)} />
                <Navbarmob />
              </div>
              <div className="flex justify-center w-full pt-12 lg:pt-36 md:pt-34 sm:pt-34">
                {children}
                <ChatToast />
              </div>
              <Footerlinks />
              {showSignInModal && (
                <SignInModal onClose={() => setShowSignInModal(false)} />

              )}
              <Toaster position="top-center" reverseOrder={false} />
            </SocketProvider>
          </ZodiacProvider>
          </PersistGate>
        </Providers>
      </body>
    </html>
  );
}




