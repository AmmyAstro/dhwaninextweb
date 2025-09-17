'use client';

import { useRouter } from 'next/navigation';
import { useSelector, shallowEqual } from 'react-redux';
import Image from 'next/image';
import Personal from '@/components/Smcompo/Personal';
import useScrollZoom from '@/app/Hooks/scrollZoom';

export default function Kuninter() {
  useScrollZoom(".head-wrap");
  const router = useRouter();
  const formData = useSelector((state) => state.daUserForm, shallowEqual) || {};

  const kundlicards = [
    {
      name: "Birth Chart/ Kundli",
      img: "/ds-img/k1.png",
      named: "Planet positions & various charts",
      href: "/inKundli/getKundlipage/kundliBasic1",
    },
    {
      name: "General Life Prediction",
      img: "/ds-img/fnn.jpg",
      named: "Get to know about your nature",
      href: "/inKundli/getKundlipage/generalPred",
    },
    // {
    //   name: "Western Horoscope",
    //   img: "/ds-img/ology.webp",
    //   named: "Positions of celestial bodies ",
    //   href: "/inKundli/getKundlipage/westernPage",
    // },
    {
      name: "Dosha in Kundli",
      img: "/ds-img/k3.png",
      named: "Do you have any Kundli Dosh?",
      href: "/inKundli/getKundlipage/doshakundli",
    },
    {
      name: "Match Horoscope",
      img: "/ds-img/mh.webp",
      named: "Kundli Milan (Guna Milan)",
      href: "/inKundli/getKundlipage/matchkundli",
    },
    {
      name: "Numerology",
      img: "/ds-img/num.webp",
      named: "Your Lucky number is...",
      href: `/inKundli/getKundlipage/numerokundli?name=${formData.name}&day=${formData.day}&month=${formData.month}&year=${formData.year}`,
    },
    {
      name: "My Day Today",
      img: "/ds-img/k5.webp",
      named: "Get predictions about the day",
      href: "/inKundli/getKundlipage/mydaytoday",
    },
    // {
    //   name: "Year Analysis",
    //   img: "/ds-img/k6.png",
    //   named: "How will this year for you?",
    //   href: "/inKundli/getKundlipage/varshaphal",
    // },
    {
      name: "Nakshatra",
      img: "/ds-img/nak.jpg",
      named: "Get to know about your Nakshatra",
      href: "/inKundli/getKundlipage/nakshatra",
    },
    {
      name: "Lal Kitab Horoscope",
      img: "/ds-img/klf.png",
      named: "Get your Life Report as pdf",
      href: "/inKundli/getKundlipage/lalkitab",
    },
    {
      name: "Sade Sati",
      img: "/ds-img/k11a.png",
      named: "How Sade Sati effect you?",
      href: "/inKundli/getKundlipage/sadhesati",
    },
    {
      name: "Suggestions And Remedies",
      img: "/ds-img/Remedy.webp",
      named: "Free Remedies Suggestion Report",
      href: "/inKundli/getKundlipage/suggestion",
    },
    {
      name: "Ascendant Report",
      img: "/ds-img/k5.png",
      named: "Get your Life Report as pdf",
      href: "/inKundli/getKundlipage/ascendant",
    },
    // {
    //   name: "GocharPhal (Transit)",
    //   img: "/ds-img/transit.png",
    //   named: "Position of Planets",
    //   href: "/inKundli/getKundlipage/gocharphal",
    // },
    {
      name: "Char / Yogini Dasha",
      img: "/ds-img/k11.png",
      named: "Timing events based on planets",
      href: "/inKundli/getKundlipage/charyogini",
    },
  ];

  const handleCardClick = (href) => {
    const requiredFields = ['day', 'month', 'year', 'hour', 'min', 'lat', 'lon', 'tzone', "birthplace"];

    const missingFields = requiredFields.filter(
      (field) => formData?.[field] === undefined || formData?.[field] === null
    );

    if (missingFields.length > 0) {
      console.warn('Missing Fields:', missingFields);
      alert('Please fill all required form inputs in Kundalimain form first!');
      return;
    }
 window.scrollTo({ top: 0, behavior: "smooth" });
    router.push(href);
  };

  return (
    <section className="w-full flex flex-col items-center justify-center md:p-5 p-2 gap-8">
      <div className="w-full grid md:grid-cols-4 sm:grid-cols-3 grid-cols-2 gap-4">
        <button
          onClick={() => {
            localStorage.removeItem('persist:root');
            window.location.reload(); 
          }}
          className="p-2 kundli-cards text-white rounded"
        >
          Clear Redux Persist Cache
        </button>
        {kundlicards.map((kunca, index) => (

          <button key={index} onClick={() => handleCardClick(kunca.href)} className="cursor-pointer head-wrap kundli-cards text-[#000] shadow-lg rounded-lg gap-2 md:p-3 p-2 flex flex-col items-center justify-center">
            <h5 className="text-xs md:text-xs text-center font-normal">{kunca.name}</h5>
            <Image src={kunca.img} alt={kunca.name} width={50} height={50} className="w-10 h-10 md:w-15 md:h-15 rounded-full" />
            <span className="text-center md:text-xs  text-[10px]">{kunca.named}</span>
          </button>
        ))}
      </div>
      <Personal />
    </section>
  );
}
