"use client";

const chinesearr = [
    {
        "chinese_zodiac": "rabbit",
        "forecast_year": 2020,
        "forecast": [
            "You are industrious but also need to be cautious. While 2020 is bringing in new opportunities to meet your goals and ambitions, wait! Hang on! Don't get excited. Calculate is the advice we give you in a glaring sense. Avoid taking the plunge immediately. You gotta weigh the positives and negatives before you delve into unknown waters. You surely don't want to be a piece of meat for some waiting alligator down there. Don't be foolhardy; your 'golden chance' as you had felt could turn out to be a monster in hiding.",
            "Your piggy banks would be getting full. This year, the astrological indicators are so rightly placed to endow you with good luck and money. So there could be a meaty promotion waiting for you. So as 2020 is bringing you an appraisal, we see that you also have a spending problem. Great! It's like paying the baker more than your cake is worth. Just because your hands are getting full, don't simply get onto a shopping spree. More money means more responsibility. Wisely learn the art of money management. Smart bunny, we need not tell you how important it is to save money. You know it right!",
            "You are sensitive, romantic and considerate when it comes to love. You are about to bump into somebody whom you might just start liking. Your tenderness could be playing a key role in attracting the opposite sex. And if you wish to be your partner's munchkin for a longer time, then stop playing mysterious and better be serious right at the start.",
            "You bunnies are known to be overly sentimental. So you gotta keep away from those strong spirits. Don't drink like a fish and appear some dipsomaniac to make matters worse. You'll start having mental sickness if you do so. Your heart, gall and liver are delicate to keep up with the rush of 2020. So take good care of yourself, and exercise dear bunnies. You so much need it to glide through 2020!",
            "It's a year of rise and falls for you Rabbits out there. This year is kinda balanced in its good and bad, so you need not worry much.  Every good will neutralize your bad and every bad is kicking you to perform better. Dark is sexy, but you gotta avoid it. And some evening your sweetheart might ask you to accompany for a walk by the water. Avoid it too. And if you feel like taking the cake, the baker and the bakery with you, then let us warn you, that too on a serious note; don't be greedy!"
        ]
    }
];


export default function Chinese() {
        const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };
    scrollToTop()
    return (
    
                <div className="basic-kundli-charts col-span-4 flex flex-col gap-2 items-center">
                    <div className="container">
                        <h1 className="relative text-[#2f1254] text-md sm:text-2xl py-1  sm:py-4 text-center font-semibold">
                            •Chinese Astrology <strong>- Yearly Forecast</strong> •
                        </h1>

                        <div className="love-product-new flex flex-wrap justify-center gap-4">
                            <div className=" position-relative flex flex-col mt-4 gap-4">
                                <div className="text-black">
                                    {chinesearr.map((item, idx) => (
                                        <div key={idx} className="border border-purple-200 rounded-xl shadow-md p-4 bg-white text-gray-800">
                                            <h2 className="font-bold capitalize  text-xl">Chinese Zodiac: {item.chinese_zodiac}</h2>
                                            <h3 className="font-semibold"> Forecast Year: {item.forecast_year}</h3>
                                            <ul className="list-disc pl-5 mt-2 text-sm">
                                                {item.forecast.map((forecastText, fidx) => (
                                                    <li key={fidx} className="mb-2">{forecastText}</li>
                                                ))}
                                            </ul>
                                        </div>
                                    ))}
                                </div>


                            </div>
                        </div>
                    </div>
                </div>
    );
}
