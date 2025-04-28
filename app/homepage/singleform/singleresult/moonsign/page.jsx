"use client";

const lunararr = [
    {
        "month": "10-5-1990",
        "within_perigee_range": false,
        "distance": "--",
        "within_apogee_range": true,
        "apogee_distance": 406431,
        "moon_sign": "Scorpio",
        "moon_phase": "Full Moon",
        "moon_age_in_days": 15.470096481335087,
        "moon_day": 16,
        "moon_illumination": 99
    },

];
const moonarr = [
    {
        "considered_date": "2-10-2017",
        "moon_phase": "Balsamic Moon",
        "significance": "The Moon now is waning and is located halfway between Last Quarter and New Moon. The seeds are moving towards maturation, while rest of the plant withers away. The energy of the plant concentrates into the seed which is preparing itself for the next cycle. In the seasonal progression, this phase represents Halloween, midway between the Fall Equinox and the Winter Solstice. The wall that separates the dead from the living, thins and ghosts walk on the plant of the living.",
        "report": "This is a time to rest, recreate and reflect on yourself and try to reconnect with inner powerhouses of strength. It is currently not a good time to start something afresh. It is a phase where all you should do is reflect your life objectively and increase awareness of what is important to you. At this point, make your bucket list and realise your dreams and aspirations. What are the larger goals that you can you aspire to and will bring vitality and excitement into your life and make your life a little more interesting and offbeat$1651 Just think and reflect on those aspects. Do not jump on the implementation of the listed goals."
    }
]



export default function Moonsign() {
    return (


        <section className="kundli-inter-page w-full flex flex-col items-center justify-center md:p-2 p-2">

            <div className="kundli-items-box-side flex flex-col md:grid grid-cols-4 md:px-0 gap-5 py-1">

                <div className="basic-kundli-charts col-span-4 flex flex-col gap-2 items-center">

                    <section className="basic-details-main w-full">
                        <div className="flex  gap-5 flex-col w-full">
                        <h5 className="text-base text-center md:text-xl text-[#000] font-semibold">
            <span className="text-red-500">"Moon Sign: </span>{" "}
            Everything You Should Know"
          </h5>
                            <div className="natal-cusps-rep flex flex-col md:p-5 shadow-lg rounded-lg w-full bg-purple-200">
                                <h5 className="text-base font-semibold text-[#000] text-center">Dear User</h5>
                                <div className="mob-dsp-none py-2 flex flex-col gap-3  justify-between">
                                    {lunararr.map((lunar, index) => (

                                        <div className="flex flex-col gap-2">
                                            <div className="flex flex-col items-center justify-center gap-3">
                                                <h5 className="text-purple-500 italic text-xl font-semibold">Your Moon Sign is :</h5>
                                                <div className=""> <span className="text-xl text-black font-bold">{lunar.moon_sign}</span></div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="natal-cusps-rep flex flex-col md:p-5 shadow-lg rounded-lg w-full">
                                <h5 className="text-xl font-semibold text-[#000] text-center">Moon Sign Characteristics: </h5>
                                <div className="mob-dsp-none py-3 flex flex-col gap-3  justify-between">
                                    {moonarr.map((moon, index) => (
                                        <div key={index} className="zod-det-mob-card text-[#000] border flex flex-col gap-3 border-purple-300 bg-purple-100 rounded-lg p-5">
                                            <span className="flex items-center text-sm md:text-sm gap-3"><h5 className=" font-semibold">Moon Phase : </h5> <span>{moon.moon_phase}</span></span>
                                            <span className="flex items-center text-sm md:text-sm gap-3"><h5 className=" font-semibold">Moon Pahse Date : </h5> <span>{moon.considered_date}</span></span>

                                            <span className="flex flex-col text-sm md:text-sm "><h5 className=" font-semibold">Significance : </h5> <p className="">{moon.significance}</p></span>
                                            <span className="flex flex-col text-sm md:text-sm "><h5 className=" font-semibold">Report : </h5> <p className=""> {moon.report}</p></span>

                                        </div>
                                    ))}
                                </div>


                            </div>


                            <div className="flex flex-col gap-2 text-black border border-purple-100 rounded-lg p-2 px-4 shadow-lg">
                                <h5 className="text-xl font-bold text-center">Know more about MoonSign:</h5>
                                <div className="flex flex-col gap-">
                                    <h5 className=" font-semibold">What is a Moon Sign Calculator?</h5>
                                    <span className="text-sm md:text-base">The Moon Sign Calculator helps you discover your moon sign by
                                        analysing the position of the moon at the exact time of your birth. Unlike your sun sign, which represents your outward
                                        personality, your moon sign reveals your inner emotional world, desires, and instincts. By understanding your moon sign,
                                        you can gain deeper insights into your emotional nature, reactions, and relationships.</span>
                                </div>
                                <div className="flex flex-col gap-">
                                    <h5 className=" font-semibold">Why is Your Moon Sign Important?</h5>
                                    <span className="text-sm md:text-base">Your moon sign is a vital component of your astrological profile,
                                        offering a window into your subconscious mind, feelings, and inner needs. While your sun sign governs how you express
                                        yourself to the world, your moon sign governs how you feel inside and react emotionally. Understanding your moon sign can
                                        help you make sense of your moods, emotional triggers, and how you nurture yourself and others.</span>
                                </div>
                                <div className="flex flex-col gap-">
                                    <h5 className=" font-semibold">How is the Moon Sign Different from the Sun Sign?</h5>
                                    <span className="text-sm md:text-base">The sun sign represents your core identity, ego, and how you present
                                        yourself to the world. The moon sign, on the other hand, governs your emotions, intuition, and inner feelings.
                                        While your sun sign shows how you pursue goals and express yourself, your moon sign reveals how you process emotions
                                        and seek comfort. This section helps users understand the key differences and why knowing both signs is essential
                                        for a full understanding of their astrological profile.</span>
                                </div>
                            </div>

                        </div>
                    </section>

                </div>



            </div>


        </section>


    );
}
