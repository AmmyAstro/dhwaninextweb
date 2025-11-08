"use client";

import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "swiper/css";
import "swiper/css/navigation";
import { Toaster } from "react-hot-toast";

import Providers from "./redux/provider";
import { SocketProvider } from "./context/socketContext";
import Footerlinks from "@/components/Footerlinks";
import Header from "@/components/Header";
import Navbarmob from "@/components/Navbarmob";
import SignInModalWrapper from "../components/Homepagecomp/Signin/SignInWrap";
import { ChatToast } from "./common";
// import { ZodiacProvider } from "@/components/navbarcomp/Horoscope/Zodyester/Context/ZodiacContext";
import ScrollToTop from "../Hooks/ScrollTop";

import { LanguageProvider } from "./context/LangContext";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const dynamic = "auto";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <title>Best Astrologer Near Me | Online Jyotish Consultation by Dhwani Astro</title>
        <link rel="icon" href="/favicon.png" />
        <meta
          name="description"
          content="Looking for an Online Jyotish consultation in Delhi? Check out Dhwani Astro and contact the best astrologer in India"
        />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <LanguageProvider>
          <Providers>
            {/* <ZodiacProvider> */}
              <SocketProvider>
                <SignInModalWrapper>
                  {/* <Header /> */}
                  {/* <Navbarmob /> */}
                  <main className="flex justify-center w-full pt-12 lg:pt-37 md:pt-37">
                    {children}
                    <div id="modal-root"></div> {/* for portal modals */}
                    <ChatToast />
                  </main>
                  <Footerlinks />
                </SignInModalWrapper>
                <Toaster position="top-center" reverseOrder={false} />
              </SocketProvider>
            {/* </ZodiacProvider> */}
          </Providers>
          <ScrollToTop />
        </LanguageProvider>
      </body>
    </html>
  );
}
