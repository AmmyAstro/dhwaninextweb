"use client"; // Required for interactive UI in Next.js 13+



const doshaarr = [

    {
        id: 1,
        name: "Kalsharp Dosha",
        img: "/ds-img/k7.png",
        href: "#",
        clr: "#ddd6ff",
        pre: "Yes",
        type: "Full Ascending",
        namek: "Ghatak",
        house_id: 10,
        one_line:
            "You have ascending kalsarpa dosha direction, which is treated as powerful. The KalSarpa Dosha is having full effect in your horoscope.",
        report:
            "In your horoscope the Ghaatak Kaal Sarp Yog is present. Due to this reason the native lives away from his parents since birth. The native does not get the bliss of parents. The native suffers due to the separation from grandfather/grandmother (paternal or maternal). The married life is painful and disturbed. The children of the native may remain ill causing anxiety and loss to him. The family life remains disturbed; peace and happiness remain absent. His near relatives do not regard him in high esteem.",
    },

];
const pujaarr = [
    {
        "summary": "Following are the puja suggestions based on your horoscope and planetary combinations.",
        "suggestions": [
            {
                "status": "true",
           
                "title": "Kal Sarpa Dosha Shanti Pujan",
                "puja_id": "KAL_SARPA",
                "summary": "If all the 7 planets are situated between Rahu and Ketu then Kaal Sarp Yog is formed.According to the situation of Rahu in 12 houses of horoscope there are Kaal Sarp Yogas of 12 types. These are : 1. Anant, 2. Kulik, 3. Vasuki, 4. Shankhpal, 5. Padma, 6. Mahapadma, 7. Takshak, 8. Karkotak, 9. Shankhchud, 10. Ghaatak, 11. Vishdhar and 12. Sheshnag. The Kaal Sarp Yog is of two types- Ascending and Descending. If all the 7 planets are eaten away by Rahus mouth then it is Ascending Kaal Sarp Yog. If all planets are situated in back of Rahu then Descending Kaal Sarp Yog is formed.",
                "one_line": "You have ascending kalsarpa dosha direction, which is treated as powerful. The KalSarpa Dosha is having partial effect in your horoscope."
            },
        
        ]
    }
]

export default function Kalsharph() {

    return (
        <section className="kundli-inter-page w-full flex flex-col items-csmter justify-center md:p-2 p-2">
            <div className="kundli-items-box-side flex flex-col md:grid grid-cols-4 md:px-0 gap-5 py-1">
                <div className="basic-kundli-charts col-span-4 flex flex-col gap-2 items-center">
                    <div className="container">
                        <h1 className="relative text-[#2f1254] text-md sm:text-2xl py-1  sm:py-5 text-center font-semibold">
                            • <strong>Kalsharp Dosha  In Kundli</strong> •
                        </h1>

                        <div className="love-product-new flex flex-wrap justify-center gap-4">

                            <div className=" position-relative flex flex-col mt-4">
                                <div className="horoscope_single_box rounded-lg border-2 border-violet-300 p-3">
                                    {doshaarr.map((kal, index) => (

                                        <div key={index} className="flex flex-col items-start gap-1">
                                            <div className="text-[#000] md:text-sm text-sm mt-2 flex items-center gap-3">
                                                <span className=" font-semibold">
                                                    Type of Kalsharp Dosha
                                                </span>
                                                : <span>{kal.type}</span>
                                            </div>
                                            <div className="text-[#000] md:text-sm text-sm mt-2 flex items-center gap-3">
                                                <span className=" font-semibold">

                                                    Particular name of Kalsharp Dosha
                                                </span>
                                                : <span>{kal.namek}</span>
                                            </div>
                                            <div className="text-[#000] md:text-sm text-sm mt-2 flex items-center gap-3">
                                                <span className=" font-semibold"> House Effected</span>
                                                : <span>{kal.house_id}</span>
                                            </div>
                                            <div className="text-[#000] md:text-sm text-sm mt-2 flex flex-col items-start gap-1">
                                                <span className=" font-semibold">
                                                    Kaalsharp Report :
                                                </span>
                                                <span> {kal.one_line}</span>
                                            </div>
                                            <div className="text-[#000] md:text-sm text-sm mt-2 flex flex-col items-start gap-1">
                                                <span className="font-semibold">
                                                    Kaalsharp Main Report :
                                                </span>
                                                <span> {kal.report}</span>
                                            </div>
                                        </div>
                                    ))}


                                </div>

                                <div className="flex flex-col">
                                <h1 className="relative text-[#2f1254] text-md sm:text-2xl py-1  sm:py-5 text-center font-semibold">
                            • <strong>Kalsharp Dosha Remedies and Puja Suggestion</strong> •
                        </h1>
                                
                        {pujaarr?.[0]?.suggestions?.map((sug, sugIndex) => (
                                        <div
                                            key={sugIndex}
                                            className="flex flex-col gap-1 text-[#000] border text-sm border-purple-200 rounded-lg shadow-lg px-5 py-3">
                                            <div className="flex items-center gap-4">
                                                <h5 className="font-semibold text-xl">{sug.title}</h5>
                                            </div>
                                            <div className="flex items-center gap-4">
                                                <h5 className="font-semibold ">Present in your Kundli : </h5> <span>{sug.status}</span>
                                            </div>
                                            <div className="flex flex-col gap-1">
                                                <h5 className="font-semibold ">Desciption : </h5> <span>{sug.summary}</span>
                                            </div>
                                            <div className="flex flex-col gap-1">
                                                <h5 className="font-semibold ">One Line  : </h5> <span>{sug.one_line}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
