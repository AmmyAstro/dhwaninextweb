import { useState, useEffect } from "react";
import Image from "next/image";
import { useGetSunSignPredPrevMutation } from "@/app/redux/services/astrologyAPI";
import { useZodiac } from "@/components/navbarcomp/Horoscope/Zodyester/Context/ZodiacContext";

const defaultCategories = [
  { id: 0, name: "Personal Life", icon: "/ds-img/user2.png", key: "personal_life" },
  { id: 1, name: "Professional Life", icon: "/ds-img/handshake.png", key: "profession" },
  { id: 2, name: "Health", icon: "/ds-img/healthcare.png", key: "health" },
  { id: 3, name: "Travel", icon: "/ds-img/airplane.png", key: "travel" },
  { id: 4, name: "Luck", icon: "/ds-img/fingers.png", key: "luck" },
  { id: 5, name: "Emotions", icon: "/ds-img/emotional.png", key: "emotions" },
];

export default function Yesterday() {
  const { zodiac } = useZodiac();
  const [activeCategory, setActiveCategory] = useState(0);
  const [categories, setCategories] = useState(defaultCategories);
  const [getPrediction] = useGetSunSignPredPrevMutation();
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const [apiResponse, setApiResponse] = useState(null);

  useEffect(() => {
    if (zodiac) {
      setIsLoading(true);
      setIsError(false);

      getPrediction({
        zodiacName: zodiac,
        body: {
          timezone: 5.5
        }
      })
        .unwrap()
        .then((res) => {
          setApiResponse(res);
          if (!res.status || !res.prediction) {
            setIsError(true);
            setCategories(defaultCategories.map(cat => ({ ...cat, content: "No content -- API error or no prediction." })));
            setIsLoading(false);
            return;
          }
          const updatedCategories = defaultCategories.map((cat) => ({
            ...cat,
            content: res.prediction[cat.key] || "No content -- not available."
          }));
          setCategories(updatedCategories);
          setIsLoading(false);
        })
        .catch((err) => {
          setApiResponse(err);
          setIsError(true);
          setCategories(defaultCategories.map(cat => ({ ...cat, content: "No content -- API error." })));
          setIsLoading(false);
        });
    }
  }, [zodiac]);

  return (
    <div className="zod-life-det">
      <div className="mob-dsp-none py-3 flex flex-wrap gap-3 items-center justify-between">
        {categories.map((category) => (
          <div key={category.id} className="zod-det-mob-card rounded-2xl overflow-hidden">
            <p
              onClick={() => setActiveCategory(category.id)}
              className={`bg-gradient-to-r from-[#8d5c9c8b] to-[#5a35b3aa] flex items-center justify-center md:w-48 w-38  py-2 rounded-2xl gap-2 cursor-pointer transition-all ${
                activeCategory === category.id
                  ? "border border-white shadow-lg bg-gradient-to-r from-[#8d5c9cec] to-[#5b35b3f9] "
                  : ""
              }`}>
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
            {isLoading
              ? "Loading..."
              : isError
                ? "No content -- API error or no prediction."
                : categories[activeCategory]?.content || "No content -- not available."}
          </div>
        </div>
      </div>
    </div>
  );
}
