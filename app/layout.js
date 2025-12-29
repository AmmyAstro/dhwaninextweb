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

import { Poppins, Sonsie_One } from "next/font/google";
import "@/app/styles/globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-primary",
  display: "swap",
});

const sonsie = Sonsie_One({
  weight: "400",
  variable: "--font-accent",
  display: "swap",
});

export const dynamic = "auto";

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`scroll-smooth ${poppins.variable} ${sonsie.variable}`}
    >
      <head>
        <title>
          Best Astrologer Near Me | Online Jyotish Consultation by Dhwani Astro
        </title>
        <meta
          name="description"
          content="Looking for an Online Jyotish consultation in Delhi? Check out Dhwani Astro and contact the best astrologer in India"
        />
        <link rel="icon" href="/favicon.png" />
      </head>

      <body className="antialiased">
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
