import Personal from "@/components/Smcompo/Personal";
import Image from "next/image";

const pday = [{
    "personal_day_number": 11,
    "considered_date": 11,
    "report": [
        "The way to universal love is self love! Be compassionate toward yourself and others. It's a single key, perpetually unlocking innumerable hearts. Forgiveness comes naturally to those who practice compassion. It's an artist's best color, the best music, the best poem! Forgiving others will enable you to deal with your situations and problems more gracefully. Expect the unexpected, but simultaneously also be aware of deceptions. Sudden events out of the blue with a tinge of some unexpected news may surprise you! Good or bad, always make a sincere attempt at taking things in your stride. A tight rope walker knows no better way! Legal matters and computer foul ups might pull you down further, but again, only psychic balance shall help you sail through. Happiness does not need a concrete door! It's a fluid taking the shape of the vessel. Hence, be the vessel wherein, it would want to flow in naturally. Insights would make their way to you this day. They are the language of heart. They depict good amount of awareness and perception. Thus, listen to them, they might be singing the tune you like!"
    ]
}];

const pmon = [
    {
        "personal_month_number": 9,
        "considered_month": 11,
        "report": [
            "This is a time for PURGING yourself from the past, enabling the future to bring new experiences. The past comes alive through memories of both good and bad times. If you were married during the 8 year, cycle or month, then the 9 year, cycle or month can be considered the \"getting to know you\" syndrome, where all of your programming from your single days can be changed very quickly into \"we\" and how we operate as a unit, instead of \"me\" as a single entity. Old habits and thoughts die hard and the mighty 9 sees to it that thoughts and attitudes that need to be changed so that you can function as a unit, die or are modified. This may very well prove to be a very \"Frustrating\" time for you as we hold on to the old and try to reject the new. The 9 also gives us the ability to put others before ourselves, to help your new partner feel comfortable in a different environment, especially if they are moving into your home and they may feel somewhat uncomfortable in your space.",
            "This is an auspicious time to gain favors from the government or people in authority. You can wind up in some sort of disagreements or experience harsh words with someone, so be careful in your speech. Competition with others will work out well now and some honors can come to you. You may be fortunate in unexpected financial gains, in lotteries or other source. Because of your very sensitive emotional state, you can be very easily hurt by the words or explosive deeds of others, whether they are your friends, family or spouse. The mighty 9 will force some kind of changes in the structure of your relationships and new love relationships can easily suffer a setback, changing the way you look at it, for better or worse, probably both at the same time. Perhaps the key here is that you were giving too much of yourself to another and the pain and hurt feelings is forcing you to \"step back\" and become more impersonal with it if you are to \"survive\" or coexist within it.",
            "Achievement and success will come to those who help others. Self seeking motives will have its reward in ruin. This is the essence of the 9 month.",
            "This is an excellent time to clear out the \"old\" garbage from your life that is not working anymore and make changes, whether it is insurance companies who don't have your best interests at heart or people that provide a service to you that you can no longer tolerate. Any conditions or situations that don't work any more should be reevaluated or replaced at this time.",
            "This is a time of transition and letting go of unnecessary things in our lives. Should we be foolish enough to try to hang on to them, the universe and its wisdom will find ways for us to have them part from us. Changes in career, profession or job can occur along with changes in residence, choosing to relocate. Charitable and humanitarian deeds are stressed bringing fulfillment with it. Try to work WITH others for a common goal that will benefit the masses of people. Sympathy, understanding of the plights of others, compassion and love should be extended to all people that you come in contact with now. Friendships from your past take on a greater meaning and wonderful new relationships can develop. Try to complete all of the goals and projects that you have been working on at this time."
        ]
    }
];

const pyear = [
    {
        "personal_year_number": 11,
        "considered_year": 2019,
        "report": [
            "The 11 year is ruled by Uranus, ruler of Aquarius. You can expect sudden bursts of energy, sudden events and circumstances and intuitive flashes to occur at any time and without warning. Revelations, Spiritual Awakenings, a deeper sense of mission or purpose, inspiration, ideas, hunches, compassion, forgiveness, spiritual love, spiritual relationships, attending religious and metaphysical events are all part of the 11/2 year which in itself is very rare. Relationships this year can begin in April, June, September and November. Health disorders include focusing of the eyes, blood pressure, heart, lungs or stomach problems. February, April, July and November are months to watch this year for health.",
            "As far as career matters, fame and fortune can find you, working as a team and the months of March, April, June, August and December are the best for advancement.",
            "The 11 Year is a time of sudden events and legalities, or make some very important decisions that are immediate in nature. Legal matters will test your sense of balance, court decisions or legal advice will be sought. There can be legacies, dealings with wills, claims for accidents and agreements made for contracts and sales. Because the 11 is so spiritual, there can be some wonderful insights that come for artistic pursuits. People may begin to take notice of who you are and reward you for your good work or recognition can come for previous work that is long forgotten and never expected anyone to take notice of. Expect activities of this time period to be very quick in nature, very exciting and entirely unexpected.",
            "Partnerships whether love or business is favorable IF you use your good senses and perception, because dishonesty is around you and you may be taken in by it. With the 11/2, this year becomes much more powerful. Initiative and leadership aptitude manifest through the 11.",
            "One danger of the 11 energy is using your own special talents and power for your own gains. You may attain what you want, but feel very unhappy and dissatisfied in the end. Accomplishments may be many although you never feel you have unlocked your true potential. Nervous tension accompanies a spiritual intuitive ability that may be very confusing if you don't understand how to use it correctly. Your expectations will be very IMPRACTICAL as you try to blend the fantasy world with the real one. You will have some great dreams of what you can do, but difficulty putting them into realistic accomplishments. LEARN to trust and develop your intuition! This is a very opportune time to continue or begin your psychic, occult or metaphysical studies."
        ]
    }
]

export default function Personalnum() {
    return (
        <section className="kundli-inter-page w-full flex flex-col items-center justify-center md:p-2 p-2">


            <div className=" md:max-w-7xl kundli-items-box-side w-full flex md:flex-row flex-col md:grid md:grid-cols-4  md:px-0 gap-5 py-1">
                <div className="basic-kundli-charts pt-3  flex flex-col gap-2 md:col-span-4 items-center">
                    <div className="h-f-par flex flex-col gap-4 items-center justify-center place-self-center w-[100%]">
                        <h5 className="text-xl md:text-xl text-[#000] font-semibold"><span className="text-red-500">Personal Day / Month / Year </span> - Prediction Calculator
                        </h5>
                        <span className="text-[#000] md:text-base text-sm">Your personal day / month / year number and provides a daily report based on it. The report includes advice on self-compassion, forgiveness, and being prepared for unexpected events. It also emphasizes the importance of maintaining a balance in legal and computer matters.</span>
                    </div>
                    <div className="mt-3 shadow-lg place-self-center relative rounded-lg overflow-hidden object-cover flex items-center justify-center w-full h-22 md:h-35"
                        href={"/homepage/tarotmain/tarotpred"}><Image alt="Image 1" loading="lazy" unoptimized width={35} height={35} decoding="async" data-nimg="1" className="prblm-image bg-center bg-cover"
                            src={"/prblm/pnum.jpeg"} />
                    </div>


                    <section className="basic-details-main w-full flex flex-col text-[#000]">
                        <div className="flex flex-col">
                            <h5 className="text-base md:text-xl font-semibold">Report on the dynamics of your Personal Day :</h5>
                            <div className="px-2 py-2 space-y-2">
                                <h2 className="text-base font-semibold">Personal Day Number: {pday[0].personal_day_number}</h2>
                                <p className="text-sm font-semibold">Considered Date: {pday[0].considered_date}</p>
                                {pday[0].report.map((item, index) => (
                                    <p className="text-sm md:text-base" key={index}>{index + 1}. {item}</p>
                                ))}
                            </div>
                        </div>

                        <div className="flex flex-col">
                            <h5 className="text-base md:text-xl font-semibold">Personal Month :</h5>

                            <div className="px-2 py-2 space-y-2">
                                <h2 className="text-base font-semibold">Personal Month Number: {pmon[0].personal_month_number}</h2>
                                <p className="text-sm font-semibold">Considered Month: {pmon[0].considered_month}</p>
                                {pmon[0].report.map((item, index) => (
                                    <p className="text-sm md:text-base" key={index}>{index + 1}. {item}</p>
                                ))}
                            </div>
                        </div>

                        <div className="flex flex-col">
                            <h5 className="text-base md:text-xl font-semibold">Personal Year :</h5>
                            <div className="px-2 py-2 space-y-2">
                                <h2 className="text-base font-semibold">Personal Year Number: {pyear[0].personal_year_number}</h2>
                                <p className="text-sm font-semibold">Considered Year: {pyear[0].considered_year}</p>
                                {pyear[0].report.map((item, index) => (
                                    <p className="text-sm md:text-base" key={index}>{index + 1}. {item}</p>
                                ))}
                            </div>
                        </div>

                        <div className="result-compat border border-gray-400 rounded-lg p-5  text-[#000] flex flex-col gap-5 mt-5">
                            {/* <div className="flex flex-col gap-2">
                                <h5 className="text-[#000] text-base text-center"><span className="text-red-400 font-semibold">What Is </span> Friendship Calculator?</h5>
                                <span className="text-xs md:text-sm text-[#000]">
                                    <p>The friendship calculator by date of birth tests your friendship's potential, helping you determine whether you and your friend are meant to be together for a long time. Though there are no fixed parameters to judge a friendship, this calculator is a fun yet insightful way to check the compatibility percentage between you two.</p>
                                    <p>Moreover, the best friend calculator can help you decide if you should be as invested in your friendship as you are. It provides approximate results based on certain astrological concepts that take into consideration names, birth details and zodiac signs. These details are used to analyse trust, loyalty, and love levels between two friends.</p>
                                </span>
                            </div> */}



                            <Personal />

                        </div>

                    </section>
                </div>


            </div>

        </section>

    );
}
