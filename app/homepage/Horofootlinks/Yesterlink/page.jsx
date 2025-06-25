'use client'
import Horocommon from "@/components/navbarcomp/Horoscope/Foothorolink/Horocommon"

export default function Yesterlink () {
    const yesterData = {
  heading: "Yesterday Horoscope",
  subheading: "See what stars revealed yesterday",
  icon: "/icons/sun.png", // Can use another icon if preferred
  paragraphs: [
    `Looking back can help you understand how the stars shaped your day. 
     Your yesterday's horoscope allows you to reflect on the events, emotions, and outcomes that may have been influenced by planetary positions.`,

    `Astrologers prepare your yesterday's horoscope using actual planetary alignments and their effects on your zodiac. 
     It gives clarity on what might have worked or gone wrong in terms of decisions, relationships, or career.`,

    `Take a moment to review the insights your zodiac offered yesterday. Learn from the highs and lows 
     so you can realign your energy with positivity and clarity.`
  ]
};
    return(
        <Horocommon {...yesterData} />
    )
}