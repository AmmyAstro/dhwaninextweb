import Personal from "@/components/Smcompo/Personal";
import Image from "next/image";

const friend = [{
    "friendship_report": [
        "At first this can manifest as criticism of their efforts...",
        "You naturally take a practical view of life...",
        "It's up to you which of those possibilities comes true.",
        "There is a very real and deep sense of support...",
        "Your highly energetic interactions will be fast-paced...",
        "You'll bring out each other's best qualities...",
        "The two of you will be able to join forces...",
        "There will be a serious mismatch in your energies..."
    ]
}];

export default function Friend() {
    return (
        <section className="kundli-inter-page w-full flex flex-col items-center justify-center md:p-2 p-2">


            <div className=" md:max-w-7xl kundli-items-box-side w-full flex md:flex-row flex-col md:grid md:grid-cols-4  md:px-0 lg:px-20 gap-2 lg:gap-5 py-1">
                <div className="basic-kundli-charts   flex flex-col gap-2 md:col-span-4 items-center">
                    <div className="h-f-par flex flex-col gap-2 md:gap-4 items-center justify-center place-self-center w-[100%] bg-gradient-to-r from-pink-100 to-yellow-100 shadow-lg rounded-lg p-5">
                        <h5 className="text-xl md:text-xl text-[#000] font-semibold"><span className="text-red-500">Friendship Calculator</span> 
                        </h5>
                        <span className="text-[#000] md:text-base text-sm">Generate a brief report on the dynamics of a friendship between two individuals. It offers insights and advice on their personalities, communication styles, potential challenges, and ways to overcome them.</span>
                    </div>
                    <div className="mt-3 shadow-lg place-self-center relative rounded-lg overflow-hidden object-cover flex items-center justify-center w-full h-22 md:h-35"
                        href={"/homepage/tarotmain/tarotpred"}><Image alt="Image 1" loading="lazy" unoptimized width={35} height={35} decoding="async" data-nimg="1" className="prblm-image bg-center bg-cover"
                            src={"/prblm/friend.jpeg"} />
                    </div>


                    <section className="basic-details-main w-full flex flex-col text-[#000]">
                 <div className="flex flex-col">
                    <h5 className="text-base md:text-xl font-semibold">Report on the dynamics of your friendship :</h5>
                 <div className="p-4 space-y-2 text-sm md:text-base">
                            {friend[0].friendship_report.map((item, index) => (
                                <p key={index}>
                                    {index + 1}. {item}
                                </p>
                            ))}
                        </div>
                 </div>

                        <div className="result-compat border border-gray-400 rounded-lg p-5  text-[#000] flex flex-col gap-5 mt-5">

                            <div className="flex flex-col gap-2">
                                <h5 className="text-[#000] text-base text-center"><span className="text-red-400 font-semibold">What Is </span> Friendship Calculator?</h5>
                                <span className="text-sm md:text-sm text-[#000]">
                                    <p>The friendship calculator by date of birth tests your friendship's potential, helping you determine whether you and your friend are meant to be together for a long time. Though there are no fixed parameters to judge a friendship, this calculator is a fun yet insightful way to check the compatibility percentage between you two.</p>
                                    <p>Moreover, the best friend calculator can help you decide if you should be as invested in your friendship as you are. It provides approximate results based on certain astrological concepts that take into consideration names, birth details and zodiac signs. These details are used to analyse trust, loyalty, and love levels between two friends.</p>
                                </span>
                            </div>



                            <Personal />

                        </div>

                    </section>
                </div>


            </div>

        </section>

    );
}
