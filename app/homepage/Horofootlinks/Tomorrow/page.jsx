'use client'
import Horocommon from "@/components/navbarcomp/Horoscope/Foothorolink/Horocommon"

export default function Tomrolink () {
    const tomroData = {
  heading: "Tomorrow Horoscope",
  subheading: "Check your tomorrow's horoscope",
  icon: "/icons/sun.png", // Ensure this exists in your public/icons folder
  paragraphs: [
    `It is not always bad to do things in advance and the same logic applies when it comes to reading your horoscope. 
     If you seek to stay one step ahead in life, your Tomorrow's horoscope can help you in doing so.`,

    `Tomorrow's horoscope is the study of the Moon's movement and placement before it actually happens, and based on the same, 
     it highlights what would or wouldn't change for you in the upcoming days.`,

    `Your tomorrow's horoscope is prepared by expert astrologers at Astrotalk... it helps you plan for success.`
  ]
};
    return(
        <Horocommon {...tomroData} />
    )
}