'use client';
import { useState, useEffect } from "react";
import { useSearchParams } from 'next/navigation';
import Image from "next/image";
import { useGetSunSignPredTodayMutation } from "@/app/redux/services/astrologyAPI"; 

const defaultCategories = [
  { id: 0, name: "Personal Life", icon: "/ds-img/user2.png", key: "personal_life" },
  { id: 1, name: "Professional Life", icon: "/ds-img/handshake.png", key: "profession" },
  { id: 2, name: "Health", icon: "/ds-img/healthcare.png", key: "health" },
  { id: 3, name: "Travel", icon: "/ds-img/airplane.png", key: "travel" },
  { id: 4, name: "Luck", icon: "/ds-img/fingers.png", key: "luck" },
  { id: 5, name: "Emotions", icon: "/ds-img/emotional.png", key: "emotions" },
];

export default function Today() {
  const searchParams = useSearchParams();
  const zodiac = searchParams.get("zodiac");

  const [activeCategory, setActiveCategory] = useState(0);
  const [categories, setCategories] = useState(defaultCategories);

  const [getPrediction, { data, isLoading, isError }] = useGetSunSignPredTodayMutation();

  useEffect(() => {
    if (zodiac) {
      getPrediction({
        zodiacName: zodiac,
        body: { timezone: "Asia/Kolkata" }
      });
    }
  }, [zodiac]);

  useEffect(() => {
    if (data) {
      const updatedCategories = defaultCategories.map((cat) => ({
        ...cat,
        content: data[cat.key]
      }));
      setCategories(updatedCategories);
    }
  }, [data]);

  return (
    <div className="zod-life-det">
      <div className="mob-dsp-none py-3 flex flex-wrap gap-3 items-center justify-between">
        {categories.map((category) => (
          <div key={category.id} className="zod-det-mob-card">
            <p
              onClick={() => setActiveCategory(category.id)}
              className={`bg-gradient-to-r from-[#8d5c9c8b] to-[#5a35b3aa] flex items-center justify-center md:w-48 w-38  py-2 rounded-lg gap-2 cursor-pointer transition-all ${
                activeCategory === category.id
                  ? "border border-white shadow-lg"
                  : ""
              }`}
            >
              <Image
                alt={category.name}
                className="zodiac-imgs"
                loading="lazy"
                width={25}
                height={25}
                src={category.icon}
              />
              <span className="text-xs sm:text-sm">{category.name}</span>
            </p>
          </div>
        ))}
      </div>

      <div className="car-swn-zod-det position-relative mt-4">
        <div className="horoscope_single_box rounded-lg border-2 border-violet-300 p-3">
          <div className="horoscope_single_heading flex items-center gap-4">
            <div className="horoscope_single_image">
              <Image
                alt={categories[activeCategory].name}
                width={30}
                height={30}
                loading="lazy"
                src={categories[activeCategory].icon}
                className="w-7 h-7"
              />
            </div>
            <div className="horoscope_single_title">
              <h3 className="text-[#000] md:text-base text-xs">
                {categories[activeCategory].name}
              </h3>
            </div>
          </div>
          <div className="text-[#000] md:text-base text-xs mt-2">
            {isLoading ? "Loading..." : categories[activeCategory]?.content || "No content available."}
          </div>
        </div>
      </div>
    </div>
  );
}
