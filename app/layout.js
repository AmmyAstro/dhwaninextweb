import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "swiper/css";
import "swiper/css/navigation";
import { Toaster } from 'react-hot-toast';
import { Provider } from "react-redux";
import store from "./redux/store";

// import {Providers} from "./redux/provider";




const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});
 
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Best Astrologer Near Me | Online Jyotish Consultation by Dhwani Astro",
  description: "Looking for an Online Jyotish consultation in Delhi? Check out Dhwani Astro and contact the best astrologer in India",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
          <Provider store={store}>
        {children}
       
        <Toaster position="top-center" reverseOrder={false} />
        </Provider>
      </body>
    </html>
  );
}
