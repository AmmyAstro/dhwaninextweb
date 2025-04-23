"use client"; // Required for interactive UI in Next.js 13+

const doshaarr = [
    {
        id: 0,
        name: "Mangal Dosha",
        img: "/ds-img/mars.gif",
        href: "#",
        clr: "#e9d4ff",
        pre: "No",
        is_mars_manglik_cancelled: "false",
        manglik_status: "INEFFECTIVE",
        percentage_manglik_present: 8.25,
        percentage_manglik_after_cancellation: 8.25,
        is_present: "false",
        manglik_report:
            "The effectiveness of manglik dosha present in your horoscope is very minor which makes it ineffective. Therefore, you are not manglik.",
        based_on_house: [
            "Planet Ketu is situated in Fourth house in your birth chart.",
            "Planet Saturn is in Eighth house in your horoscope.",
        ],
    },
];
const malemang = [
    {
        percentage_manglik_present: 23.5,
        manglik_status: "LESS_EFFECTIVE",
        percentage_manglik_after_cancellation: 18.5,
        manglik_report:
            "The manglik dosha is present in your horoscope, however it is less effective. With some remedies related to mangalik dosha this can be reduced further.",
        manglik_cancel_rule:
            "Mars mangalik dosha is get cancelled because Mars is situated in Eighth house with Pisces",
        based_on_aspect: [
            "Fourth house of your birth chart is aspected by KETU",
            "Twelfth house of your birth chart is aspected by KETU.",
            "RAHU is aspecting eighth house of your birth chart.",
            "MARS is aspecting second house of your birth chart.",
            "KETU is aspecting second house of your birth chart.",
            "Your first house in birth chart is aspected by planet SUN.",
            "Your first house in birth chart is aspected by planet SATURN.",
        ],
        based_on_house: [
            "Planet Rahu is situated in SECOND house in your birth chart.",
            "Planet Saturn is in FOURTH house in your horoscope.",
            "Planet Sun is situated in SEVENTH house in your birth chart.",
            "EIGHTH house is occupied by planet Mars in your birth chart.",
            "Planet Ketu is situated in EIGHTH house in your birth chart.",
        ],
    },
];

export default function Manglik() {
    return (
        <section className="kundli-inter-page w-full flex flex-col items-center justify-center md:p-2 p-2">
            <div className="kundli-items-box-side flex flex-col md:grid grid-cols-4 md:px-0 gap-5 py-1">
                <div className="basic-kundli-charts col-span-4 flex flex-col gap-2 items-center">
                    <div className="container">
                        <h1 className="relative text-[#2f1254] text-md sm:text-2xl py-1  sm:py-5 text-center font-semibold">
                            • <strong>Mangalik Dosha In Kundli</strong> •
                        </h1>

                        <div className="love-product-new flex flex-wrap justify-center gap-4">
                            <div className=" position-relative flex flex-col mt-4 gap-4">
                                <div className="horoscope_single_box rounded-lg border-2 border-violet-300 p-3">
                                    {doshaarr.map((mang, index) => (
                                        <div className="flex flex-col items-start gap-1">
                                            <div className="text-[#000] md:text-sm text-sm mt-2 flex items-center gap-3">
                                                <span className=" font-semibold">
                                                    Effectiveness of Manglik Dosha
                                                </span>
                                                : <span>{mang.manglik_status}</span>
                                            </div>
                                            <div className="text-[#000] md:text-sm text-sm mt-2 flex items-center gap-3">
                                                <span className=" font-semibold">
                                                    Percentage of Manglik Dosha
                                                </span>
                                                :<span>{mang.percentage_manglik_present}%</span>
                                            </div>
                                            <div className="text-[#000] md:text-sm text-sm mt-2 flex items-center gap-3">
                                                <span className=" font-semibold">
                                                    Percentage Manglik after cancellation
                                                </span>
                                                :<span>{mang.percentage_manglik_present}%</span>
                                            </div>
                                            <div className="text-[#000] md:text-sm text-sm mt-2 flex flex-col items-start gap-1">
                                                <span className=" font-semibold">Manglik Report :</span>{" "}
                                                <span> {mang.manglik_report}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className="male-based text-[#000] flex flex-col gap-4 text-sm">
                                    {/* {malemang?.map((malemang, index) => ( */}
                                        <div>
                                            <div className="bg-gray-100 flex flex-col gap-1 rounded-lg p-4">
                                                <div className="flex flex-col items-start text-sm">
                                                    <span className="font-semibold">
                                                        Manglik Report :
                                                    </span>
                                                    <span>{malemang[0].manglik_report}</span>
                                                </div>
                                                <div className="flex flex-col items-start text-sm">
                                                    <span className="font-semibold">
                                                        Manglik Cancel Rule :
                                                    </span>
                                                    <span>{malemang[0].manglik_cancel_rule}</span>
                                                </div>
                                            </div>

                                            <div className="bg-gray-100 flex flex-col gap-1 rounded-lg p-4">
                                                <div className="mb-4">
                                                    <span className="font-semibold">
                                                        Based On Aspects:
                                                    </span>
                                                    <ul className="list-disc list-inside ml-4 mt-1">
                                                        {malemang[0].based_on_aspect.map(
                                                            (aspect, index) => (
                                                                <li key={index}><span>{aspect}</span></li>
                                                            )
                                                        )}
                                                    </ul>
                                                </div>

                                                {/* Based on House */}
                                                <div>
                                                    <span className="font-semibold">
                                                        Based On Houses:
                                                    </span>
                                                    <ul className="list-disc list-inside ml-4 mt-1">
                                                        {malemang[0].based_on_house.map((house, index) => (
                                                            <li key={index}><span>{house}</span></li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                    {/* ))} */}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
