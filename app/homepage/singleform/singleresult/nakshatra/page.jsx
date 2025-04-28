"use client"; 

const myday = [
    {
        "birth_moon_sign": "Virgo",
        "birth_moon_nakshatra": "Uttra Phalguni",
        "prediction": {
            "health": "A friend shall inspire you to adopt a higher level of physical fitness today. Make sure the food is nutritious and natural. Don’t indulge in overeating. Keep away from unhealthy habits.",
            "emotions": "You shall be in a friendly and cheerful mood today. You shall be in a mood to celebrate with your friends and family. You sense of happiness will be heightened.",
            "profession": "You will be full of enthusiasm and able to handle work efficiently. You can get new responsibilities which will prove to be beneficial for you. Monetary gains are indicated through your efforts.  Use your professional power to improve your career prospects.",
            "luck": "You will be successful in whatever you do. Today you shall get some good news about someone close to you.",
            "personal_life": "Family atmosphere will be cordial. Love relationships are strengthened. This is a good time to relax at home. Avoid all confrontations. There is a possibility of purchase of some household items.  ",
            "travel": "Travel will help you in overcoming your boredom for a short period. You’ll remain enthusiastic during traveling."
        },
        "prediction_date": "7 July 2017"
    }
]
export default function Nakscalc() {
    return (
        <section className="kundli-inter-page w-full flex flex-col items-center justify-center md:p-0 p-2">         

        <div className="kundli-items-box-side w-full flex md:flex-row flex-col md:grid md:grid-cols-4  md:px-0 gap-5 py-1">
            <div className="basic-kundli-charts  flex flex-col gap-2 md:col-span-4 items-center">         
                <section className="basic-details-main w-full flex flex-col gap-5">      

                    <div>
                        {myday.map((mday, index) => (
                            <div key={index} className="flex flex-col gap-5 text-[#000] border border-purple-200 rounded-lg shadow-lg px-5 py-3">
                                <div className="flex flex-col gap-2">
                                    <span className="text-center text-base md:text-xl font-semibold ">"Unveil Your Nakshatra: Explore the Hidden Wisdom of Your Celestial Design" </span>
                                    <div className="grid grid-cols-1 md:grid-cols-1 px-0 md:px-20 gap-5 md:gap-10 text-sm">
                                        <div className="flex items-center bg-purple-300 justify-around  text-base   shadow-lg rounded-lg px-5 py-4"><span className="font-semibold">Your Nakshatra : </span> <span>{mday.birth_moon_nakshatra}</span></div>
                                    </div>
                                    <div className="pred-day flex flex-col gap-2 text-[#000] text-sm">
                                        <div className="flex flex-col gap-0"><span className="font-semibold">Health : </span><span>{mday.prediction.health}</span></div>
                                        <div className="flex flex-col gap-0"><span className="font-semibold">Emotions : </span><span>{mday.prediction.emotions}</span></div>
                                        <div className="flex flex-col gap-0"><span className="font-semibold">Profession : </span><span>{mday.prediction.profession}</span></div>
                                        <div className="flex flex-col gap-0"><span className="font-semibold">Luck : </span><span>{mday.prediction.luck}</span></div>
                                        <div className="flex flex-col gap-0"><span className="font-semibold">Personal Life : </span><span>{mday.prediction.personal_life}</span></div>
                                        <div className="flex flex-col gap-0"><span className="font-semibold">Travel : </span><span>{mday.prediction.travel}</span></div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
      
        </div>
     
    </section>
    );
}
