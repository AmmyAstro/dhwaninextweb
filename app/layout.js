// ❌ REMOVE "use client"
// RootLayout should stay SERVER component for performance & SSG/ISR

import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "swiper/css";
import "swiper/css/navigation";

import { Toaster } from "react-hot-toast";
import Providers from "./redux/provider";
import { SocketProvider } from "./context/socketContext";
import Footerlinks from "@/components/Footerlinks";
import SignInModalWrapper from "../components/Homepagecomp/Signin/SignInWrap";
import { ChatToast } from "./common";
import ScrollToTop from "../Hooks/ScrollTop";
import { LanguageProvider } from "./context/LangContext";

const geistSans = Geist({ 
  variable: "--font-geist-sans", 
  subsets: ["latin"],
  display: "swap"        
});

const geistMono = Geist_Mono({ 
  variable: "--font-geist-mono", 
  subsets: ["latin"],
  display: "swap"       
});

export const dynamic = "auto";

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* ⭐ Critical font optimization */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />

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
            <SocketProvider>
              <SignInModalWrapper>
                <main className="flex justify-center w-full pt-12 lg:pt-37 md:pt-37">
                  {children}

                  {/* Modals */}
                  <div id="modal-root"></div>
                  <ChatToast />
                </main>

                <Footerlinks />
              </SignInModalWrapper>

              <Toaster position="top-center" reverseOrder={false} />
            </SocketProvider>
          </Providers>

          <ScrollToTop />
        </LanguageProvider>
      </body>
    </html>
  );
}
