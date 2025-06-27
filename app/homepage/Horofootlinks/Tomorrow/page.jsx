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
  ],
      horoscopes: [
      {
        sign: "Aries",
        date: "Tomorrow",
        img: "/ds-img/ARIESn.webp",
        text: `Personal: As the Sun enters your seventh house of relationships, harmony will be restored. Any issues or worries will be left in the past. Travel: You won’t need to go far to find what you are looking for today. Money: A positive outlook will bring you far more luck than anything else. Career: A trying time in t...`,
      },
      {
        sign: "Taurus",
        date: "Tomorrow",
        img: "/ds-img/Taurusn.webp",
        text: `Personal: Love yourself, and the right person will see the real you. Don’t let bad relationships knock your confidence. Travel: Let others lead you to exciting new places. Money: Believe in your greatness. Career: Lean on a friend if you need some career advice. Other people’s opinions might be exactly what you ...`,
      },
      {
        sign: "Gemini",
        date: "Tomorrow",
        img: "/ds-img/GEMINIn.webp",
        text: `Personal: Unfortunately feelings are hard to shake. Don’t let the good times with an ex overrule the bad times. You broke up for a reason, remember? Travel: A misunderstanding may cause some travel confusion. Make sure you double-check your bookings. Money: Your vision of your life is possible. Career: Kind gestu...`,
      },
      {
        sign: "Cancer",
        date: "Tomorrow",
        img: "/ds-img/cancern.webp",
        text: `Personal: Try to see things from another point of view before lashing out or starting an unnecessary argument with a lover. Things might have got lost in translation. Travel: You might discover some interesting local areas that you hadn’t noticed before. Money: You can achieve anything you want. Career: Make sure...`,
      },
      {
        sign: "Cancer",
        date: "Tomorrow",
        img: "/ds-img/LEO.webp",
        text: `Personal: Try to see things from another point of view before lashing out or starting an unnecessary argument with a lover. Things might have got lost in translation. Travel: You might discover some interesting local areas that you hadn’t noticed before. Money: You can achieve anything you want. Career: Make sure...`,
      },
      {
        sign: "Cancer",
        date: "Tomorrow",
        img: "/ds-img/virgon.webp",
        text: `Personal: Try to see things from another point of view before lashing out or starting an unnecessary argument with a lover. Things might have got lost in translation. Travel: You might discover some interesting local areas that you hadn’t noticed before. Money: You can achieve anything you want. Career: Make sure...`,
      },
      {
        sign: "Cancer",
        date: "Tomorrow",
        img: "/ds-img/LIBRAn.webp",
        text: `Personal: Try to see things from another point of view before lashing out or starting an unnecessary argument with a lover. Things might have got lost in translation. Travel: You might discover some interesting local areas that you hadn’t noticed before. Money: You can achieve anything you want. Career: Make sure...`,
      },
      {
        sign: "Cancer",
        date: "Tomorrow",
        img: "/ds-img/Scorpio.webp",
        text: `Personal: Try to see things from another point of view before lashing out or starting an unnecessary argument with a lover. Things might have got lost in translation. Travel: You might discover some interesting local areas that you hadn’t noticed before. Money: You can achieve anything you want. Career: Make sure...`,
      },
      {
        sign: "Cancer",
        date: "Tomorrow",
        img: "/ds-img/SAGITTARIUSn.webp",
        text: `Personal: Try to see things from another point of view before lashing out or starting an unnecessary argument with a lover. Things might have got lost in translation. Travel: You might discover some interesting local areas that you hadn’t noticed before. Money: You can achieve anything you want. Career: Make sure...`,
      },
      {
        sign: "Cancer",
        date: "Tomorrow",
        img: "/ds-img/CAPRICORNn.webp",
        text: `Personal: Try to see things from another point of view before lashing out or starting an unnecessary argument with a lover. Things might have got lost in translation. Travel: You might discover some interesting local areas that you hadn’t noticed before. Money: You can achieve anything you want. Career: Make sure...`,
      },
      {
        sign: "Cancer",
        date: "Tomorrow",
        img: "/ds-img/Aquariusn.webp",
        text: `Personal: Try to see things from another point of view before lashing out or starting an unnecessary argument with a lover. Things might have got lost in translation. Travel: You might discover some interesting local areas that you hadn’t noticed before. Money: You can achieve anything you want. Career: Make sure...`,
      },
      {
        sign: "Cancer",
        date: "Tomorrow",
        img: "/ds-img/PISCESn.webp",
        text: `Personal: Try to see things from another point of view before lashing out or starting an unnecessary argument with a lover. Things might have got lost in translation. Travel: You might discover some interesting local areas that you hadn’t noticed before. Money: You can achieve anything you want. Career: Make sure...`,
      },
    ],
};
    return(
        <Horocommon {...tomroData} />
    )
}