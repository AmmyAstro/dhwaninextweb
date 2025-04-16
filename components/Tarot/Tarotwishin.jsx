import Image from "next/image";
import Link from "next/link";
import Freereport from "../Smcompo/Freereport";
import Recastro from "../Smcompo/Recastro";
import FAQue from "../FAQue";
import Callchatsec from "../CallChatsec/Callchatsec";


const twishinarray = [
    {
        "name": "The Magician",
        "value": "Yes",
        "description": "It's time to manifest your intentions and put them into action. This card signifies the meeting of the material and spiritual realms. So if you're thinking to put your ideas into action, now is the time. The Magician is associated with planet Mercury. Mercury is the winged messenger and travels between the gods and humanity. So if you have a message to drop, be sure that heavens are listening and you shall be answered! This card is all about manifestations, spiritual rebirth and tapping into your infinite potential. So gather your ideas and see them come to reality."
    }
]
export default function Tarotwishin() {

    return (
        <section className="kundli-inter-page w-full flex flex-col items-center justify-center md:p-2 p-0">
            <div className="kundli-items-box-side w-full flex md:flex-row flex-col md:grid md:grid-cols-4  md:px-0 gap-5 py-1">
                <div className="basic-kundli-charts  flex flex-col gap-2 md:col-span-4 items-center">

                    <section
                        className="kundli-page w-full md:max-w-7xl  justify-self-center flex flex-col gap-5 items-center justify-center"
                    >
                        <div className="flex flex-col gap-2">
                            <div className="kundloi-top flex flex-col px-3">
                                <h5 className="text-sm text-center md:text-xl text-[#000] font-semibold">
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

                                        <div className="kundli-para flex flex-col text-[#000] text-sm md:text-base gap-2">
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


                                <div className="mt-3 shadow-lg place-self-center relative rounded-lg overflow-hidden object-cover flex items-center justify-center sm:w-255 sm:h-35 xl:min-w-100 xl:h-35 md:min-w-40 min-w-80 sm:min-w-55 md:h-40 h-28"
                                    href={"/homepage/tarotmain/tarotpred"}><Image alt="Image 1" loading="lazy" unoptimized width={35} height={35} decoding="async" data-nimg="1" className="prblm-image bg-center bg-cover"
                                        src={"/prblm/tarotbg.jpeg"} />
                                    <div className="flex items-center justify-center absolute md:bottom-10 bottom-8 w-[100%] left-0">
                                        <h3 className=" md:w-[50%] w-[100%] text-[#fff] text-center font-serif justify-self-center self-center place-self-center md:text-5xl text-2xl px-0 py-2 bg-[#00000048] rounded-xl ">Make a Wish Tarot Reading</h3>
                                    </div></div>


                                <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-start py-5 md:py-12 md:px-4 px-1">

                                    <div className="bg-white shadow-md rounded-lg flex flex-col md:flex-row max-w-3xl w-full p-3 md:p-6">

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
                                            {twishinarray.map((tiny, index) => (


                                                <div>
                                                    <div className="flex flex-col md:flex-row md:items-center items-start gap-1 md:gap-5"><h4 className="font-semibold">You have selected card : </h4> <span className="font-semibold text-xl">Card Name</span></div>
                                                    <div className="flex flex-col gap-2">
                                                        <h5>Make a Wish Tarot Reading :</h5>
                                                        <div className="flex flex-col gap-3 text-sm">
                                                            <div className="flex flex-col gap-1">
                                                                <span>{tiny.description}</span>
                                                            </div>

                                                        </div>
                                                    </div>

                                                </div>
                                            ))}


                                            <div className="mt-6">
                                                <Link href={"/homepage/tarotmain/tarotpred"} className="flex items-center justify-center">
                                                    <button className="bg-purple-700 text-sm md:text-base text-white px-5 py-2 rounded hover:bg-purple-800 transition">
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
