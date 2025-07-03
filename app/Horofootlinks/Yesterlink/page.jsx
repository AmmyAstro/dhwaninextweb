'use client'
import Horocommon from "@/components/navbarcomp/Horoscope/Foothorolink/Horocommon"

export default function Yesterlink() {
  const yesterData = {
    heading: "Yesterday Horoscope",
    subheading: "See what stars revealed yesterday",
    paragraphs: [
      `Looking back can help you understand how the stars shaped your day. 
     Your yesterday's horoscope allows you to reflect on the events, emotions, and outcomes that may have been influenced by planetary positions.`,
      `Astrologers prepare your yesterday's horoscope using actual planetary alignments and their effects on your zodiac. 
     It gives clarity on what might have worked or gone wrong in terms of decisions, relationships, or career.`,
      `Take a moment to review the insights your zodiac offered yesterday. Learn from the highs and lows 
     so you can realign your energy with positivity and clarity.`
    ],

    horoscopes: [
      {
        sign: "Aries",
        date: "Yesterday",
        img: "/ds-img/ARIESn.webp",
        text: `Personal: As the Sun enters your seventh house of relationships, harmony will be restored. Any issues or worries will be left in the past. Travel: You won’t need to go far to find what you are looking for today. Money: A positive outlook will bring you far more luck than anything else. Career: A trying time in t...`,
      },
      {
        sign: "Taurus",
        date: "Yesterday",
        img: "/ds-img/Taurusn.webp",
        text: `Personal: Love yourself, and the right person will see the real you. Don’t let bad relationships knock your confidence. Travel: Let others lead you to exciting new places. Money: Believe in your greatness. Career: Lean on a friend if you need some career advice. Other people’s opinions might be exactly what you ...`,
      },
      {
        sign: "Gemini",
        date: "Yesterday",
        img: "/ds-img/GEMINIn.webp",
        text: `Personal: Unfortunately feelings are hard to shake. Don’t let the good times with an ex overrule the bad times. You broke up for a reason, remember? Travel: A misunderstanding may cause some travel confusion. Make sure you double-check your bookings. Money: Your vision of your life is possible. Career: Kind gestu...`,
      },
      {
        sign: "Cancer",
        date: "Yesterday",
        img: "/ds-img/cancern.webp",
        text: `Personal: Try to see things from another point of view before lashing out or starting an unnecessary argument with a lover. Things might have got lost in translation. Travel: You might discover some interesting local areas that you hadn’t noticed before. Money: You can achieve anything you want. Career: Make sure...`,
      },
      {
        sign: "Cancer",
        date: "Yesterday",
        img: "/ds-img/LEO.webp",
        text: `Personal: Try to see things from another point of view before lashing out or starting an unnecessary argument with a lover. Things might have got lost in translation. Travel: You might discover some interesting local areas that you hadn’t noticed before. Money: You can achieve anything you want. Career: Make sure...`,
      },
      {
        sign: "Cancer",
        date: "Yesterday",
        img: "/ds-img/virgon.webp",
        text: `Personal: Try to see things from another point of view before lashing out or starting an unnecessary argument with a lover. Things might have got lost in translation. Travel: You might discover some interesting local areas that you hadn’t noticed before. Money: You can achieve anything you want. Career: Make sure...`,
      },
      {
        sign: "Cancer",
        date: "Yesterday",
        img: "/ds-img/LIBRAn.webp",
        text: `Personal: Try to see things from another point of view before lashing out or starting an unnecessary argument with a lover. Things might have got lost in translation. Travel: You might discover some interesting local areas that you hadn’t noticed before. Money: You can achieve anything you want. Career: Make sure...`,
      },
      {
        sign: "Cancer",
        date: "Yesterday",
        img: "/ds-img/Scorpio.webp",
        text: `Personal: Try to see things from another point of view before lashing out or starting an unnecessary argument with a lover. Things might have got lost in translation. Travel: You might discover some interesting local areas that you hadn’t noticed before. Money: You can achieve anything you want. Career: Make sure...`,
      },
      {
        sign: "Cancer",
        date: "Yesterday",
        img: "/ds-img/SAGITTARIUSn.webp",
        text: `Personal: Try to see things from another point of view before lashing out or starting an unnecessary argument with a lover. Things might have got lost in translation. Travel: You might discover some interesting local areas that you hadn’t noticed before. Money: You can achieve anything you want. Career: Make sure...`,
      },
      {
        sign: "Cancer",
        date: "Yesterday",
        img: "/ds-img/CAPRICORNn.webp",
        text: `Personal: Try to see things from another point of view before lashing out or starting an unnecessary argument with a lover. Things might have got lost in translation. Travel: You might discover some interesting local areas that you hadn’t noticed before. Money: You can achieve anything you want. Career: Make sure...`,
      },
      {
        sign: "Cancer",
        date: "Yesterday",
        img: "/ds-img/Aquariusn.webp",
        text: `Personal: Try to see things from another point of view before lashing out or starting an unnecessary argument with a lover. Things might have got lost in translation. Travel: You might discover some interesting local areas that you hadn’t noticed before. Money: You can achieve anything you want. Career: Make sure...`,
      },
      {
        sign: "Cancer",
        date: "Yesterday",
        img: "/ds-img/PISCESn.webp",
        text: `Personal: Try to see things from another point of view before lashing out or starting an unnecessary argument with a lover. Things might have got lost in translation. Travel: You might discover some interesting local areas that you hadn’t noticed before. Money: You can achieve anything you want. Career: Make sure...`,
      },
    ],
  };
  return (
    <Horocommon {...yesterData} />
  )
}