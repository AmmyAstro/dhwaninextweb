import Image from "next/image";
import Link from "next/link";
import Freereport from "../../Smcompo/Freereport";
import Recastro from "../../Smcompo/Recastro";
import FAQue from "../../FAQue";
import Callchatsec from "../../Smcompo/Callchatsec";


const tpredinarray = [
    {
        "love": "You are likely to experience some pleasurable moments in love and romance. Falling in love would be so easy and elevating. People of opposite sex will be drawn towards your magnetic persona. You will seek attention and get ample of it.  You shall be able to cause many hearts to flutter by your charismatic manners and captivating words. Friends or colleagues may introduce you to someone interesting. Love at first sight is possible. There exists also a possibility of a relationship with a boss or a colleague. The single and eligible are likely to be lured into a romantic relationship. A chance meeting may well be the beginning of a new and lasting relationship. A woman will have a captivating influence on you. Alternatively, if you are a woman, you shall be able to inspire and lure many by your witty and charming manners. Emotions shall be sparked and passions ignited. Your partner would be instrumental in bringing out the best in you. Some of you may plan to go for their second honeymoon. The married couples who have been thinking of starting a family can now put their plans to action. ",
        "career": "This is a very positive period as far as career is concerned.  This is the time to work as a team and move ahead in coordination with others. Combined efforts will result in achieving goals successfully and before the deadline. You may draw a strategy to make the optimum use of the available resources and the skills of your creative coworkers. Those who are looking for new openings will find a suitable job of their stature. Your talents shall be recognized and rewarded. Ambitions shall soar and you shall show excellent results. Do not forget to give due credit to those who helped you reach this mark.It would be prudent to remain calm and collected in business dealings. Do not rush into things. If you are thinking of starting a new venture, be sure that you have worked out your plans and tactics well. You have all the competence and skills required to be a successful entrepreneur.  Businessmen shall be able to overcome all challenges and beat all competitions in their profession. You may lay the foundation of an ambitious project. At this point of time, job satisfaction matters more to you than the economic returns. Partnerships shall be very successful.",
        "finance": "Financially, things are looking up. You are likely to get some encouraging news relating to money or livelihood. You may get an offer of a lucrative job. Those looking for a change in work will be able to find a more rewarding alternative. You can even try seeking employment in a different department of the same organization. The employed can expect an increment in salary or an unexpected perk. Do not hesitate to ask for what you think you rightfully deserve – you may actually get it – with full honors. Businessmen may venture into new territories with enthusiasm and confidence. Those in travels and tour or in overseas trading businesses shall benefit a lot. Monetary status will be steadily abundant. Incomes shall exceed the outgoings and you will have enough remaining to enjoy and have fun. Making choices could be a daunting task. You may have to choose between spending and saving; between buying some things of personal comfort and satisfaction and investing in a long term asset which promises good returns. You may have to decide as to where should you invest your additional cash. You may decide to opt only for secured investments. Profits may take some time to materialize. "
    }
]
export default function Tarotpredin() {

    return (
        <section className="kundli-inter-page w-full flex flex-col items-center justify-center md:p-2 p-0">
            <div className="kundli-items-box-side w-full flex md:flex-row flex-col md:grid md:grid-cols-4  md:px-0 gap-5 py-1">
                <div className="basic-kundli-charts  flex flex-col gap-2 md:col-span-4 items-center">

                    <section
                        className="kundli-page w-full md:max-w-7xl  justify-self-center flex flex-col gap-5 items-center justify-center"
                    >
                        <div className="flex flex-col gap-2">
                            <div className="kundloi-top flex flex-col px-3">
                                <h5 className="text-base text-center md:text-xl text-[#000] font-semibold">
                                    <span className="text-red-500">"Tarot Reading " </span>
                                </h5>
                                <div className="kundli-img-txt flex flex-col items-start ">
                                    <div className="flex flex-col md:flex-row items-center justify-between gap-10">
                                        <Image
                                            alt="tarot image"
                                            className="kundli-imgs hidden md:block w-80 h-50 rounded-lg"
                                            loading="lazy"
                                            width={100}
                                            height={100}
                                            src="/ds-img/tarot-card-main.png" />

                                        <div className="kundli-para flex flex-col text-[#000] text-[13px] sm:text-[14px] lg:text-base gap-2">
                                            <p>"Uncover the answers to your most pressing questions through free Tarot readings—whether it's about love, career, or any lingering doubts.
                                                But in what ways can Tarot offer guidance and unveil hidden truths?"
                                                Want it to sound more mystical, casual, poetic, or anything else?</p>
                                            <p>Tarot cards and their symbolic meanings have intrigued people for centuries.
                                                What started as a game in the 15th century has evolved into a source for spiritual guidance,
                                                where life's hardest questions–such as "Is this the right job for me?" or "Am I ready for love?"–can be
                                                answered with a single shuffle (or click!) of the Tarot deck.</p>

                                        </div>
                                    </div>
                                </div>


                                   <div className="mt-3 shadow-lg place-self-center relative rounded-lg overflow-hidden object-cover flex items-center justify-center w-full  sm:h-32 sm:w-full xl:h-35   h-28"
                                                                 href={"/homepage/tarotmain/tarotpred"}><Image alt="Image 1" loading="lazy" unoptimized width={35} height={35} decoding="async" data-nimg="1" className="prblm-image bg-center bg-cover"
                                                                     src={"/prblm/tarotbg.jpeg"} />
                                                                 <div className="flex items-center justify-center absolute sm:bottom-10 bottom-8 w-[100%] left-0">
                                                                     <h3 className=" sm:w-[60%] w-[90%] text-[#fff] text-center font-serif justify-self-center self-center place-self-center sm:text-4xl text-2xl px-2 py-2 bg-[#00000048] rounded-xl ">Tarot Prediction</h3>
                                                                 </div>
                                                             </div>


                                <div className="min-h-screen w-full bg-gray-50 flex items-center justify-center py-5 md:py-12 md:px-4 px-1">

                                    <div className="bg-white shadow-md rounded-lg flex flex-col md:flex-row max-w-5xl w-full p-3 md:p-6">

                                        <div className="flex-shrink-0 mx-auto md:mx-0 mb-4 md:mb-0">
                                            <Image
                                                src={"/prblm/t-new.png"}
                                                alt="Temperance Tarot Card"
                                                width={160}
                                                height={300}
                                                className="shadow-lg md:w-45 md:h-50 w-35 h-40"
                                            />
                                        </div>


                                        <div className="md:ml-6 flex flex-col justify-between text-[#000]">
                                            {tpredinarray.map((tiny, index) => (


                                                <div>
                                                    <div className="flex flex-col md:flex-row md:items-center items-start md:gap-5 gap-1"><h4 className="font-semibold">You have selected card : </h4> <span className="font-semibold text-xl">Card Name</span></div>
                                                    <div className="flex flex-col gap-2 text-sm md:text-base">
                                                        <h5>Tarot Reading according to your selected card :</h5>
                                                        <div className="flex flex-col gap-3 text-sm">
                                                            <div className="flex flex-col gap-1">
                                                                <h5 className="font-semibold">Love : </h5>
                                                                <span>{tiny.love}</span>
                                                            </div>
                                                            <div className="flex flex-col gap-1">
                                                                <h5 className="font-semibold">Career : </h5>
                                                                <span>{tiny.career}</span>
                                                            </div>
                                                            <div className="flex flex-col gap-1">
                                                                <h5 className="font-semibold">Finance : </h5>
                                                                <span>{tiny.finance}</span>
                                                            </div>
                                                        </div>
                                                    </div>

                                                </div>
                                            ))}


                                            <div className="mt-6">
                                                <Link href={"/homepage/tarotmain/tarotpred"} className="flex items-center justify-center">
                                                    <button className="bg-purple-700 text-sm md:text-base text-white px-5 py-2 rounded hover:bg-purple-800 transition place-self-center">
                                                        Pick Another Card
                                                    </button>
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>


                            </div>
                        </div>
                    </section>

                    <Freereport />
                    <Recastro />

                </div>
            </div>
            <FAQue />
            <Callchatsec />
        </section>
    );
}
