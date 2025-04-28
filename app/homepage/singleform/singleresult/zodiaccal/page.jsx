import Personal from "@/components/Smcompo/Personal";
import Image from "next/image";

const zodarr = [{
    your_sign: "Aries",
    your_partner_sign: "Aries",
    compatibility_report: "Aries need independence , freedom and excitement. They will easily understand their partner’s similar needs. Their partnership can be extremely powerful if they resist the urge to compete with each other. Two Aries will have a fun filled relationship, they will appreciate each other's spontaneity and will never be bored.  Their relationship is a passionate one and indeed highly compatible.",
    compatibility_percentage: 75
}];

export default function Zodiaccal() {
    const data = zodarr[0];

    return (
        <section className="kundli-inter-page w-full flex flex-col items-center justify-center md:p-2 ">


            <div className=" md:max-w-7xl kundli-items-box-side w-full flex md:flex-row flex-col md:grid md:grid-cols-4  md:px-0 gap-5 py-1">
                <div className="basic-kundli-charts md:pt-3 pt-0  flex flex-col gap-2 md:col-span-4 items-center">
                    <div className="h-f-par flex flex-col gap-2 md:gap-4 items-center justify-center place-self-center w-[95%] md:w-[80%]">
                        <h5 className="text-base md:text-xl text-[#000] font-semibold"><span className="text-red-500">Zodiac Compatibility </span> - Prediction Calculator
                        </h5>
                        <span className="text-[#000] md:text-base text-sm">The response includes your zodiac sign, your partner's zodiac sign, a compatibility report describing the strengths and weaknesses of the relationship, and a compatibility percentage.</span>
                    </div>
                    <div className="mt-3 shadow-lg place-self-center relative rounded-lg overflow-hidden object-cover flex items-center justify-center w-full h-22 md:h-35"
                        href={"/homepage/tarotmain/tarotpred"}><Image alt="Image 1" loading="lazy" unoptimized width={35} height={35} decoding="async" data-nimg="1" className=" blur-[2px] prblm-image bg-center bg-cover"
                            src={"/prblm/compati.jpeg"} />
                    </div>


                    <div className="max-w-full mt-3 mx-auto p-4 bg-white rounded-2xl shadow md:space-y-2 space-y-2">
                        <h2 className="md:text-2xl text-xl font-bold text-pink-600">💫 Zodiac Compatibility</h2>
                     <div className="text-sm md:text-base flex flex-col gap-1 text-black">
                     <p><strong>Your Sign:</strong> {data.your_sign}</p>
                        <p><strong>Partner's Sign:</strong> {data.your_partner_sign}</p>
                        <p><strong>Compatibility:</strong> {data.compatibility_percentage}%</p>
                        <div className="mt-2">
                            <p className="text-gray-700 text-sm md:text-base">{data.compatibility_report}</p>
                        </div>
                     </div>
                    </div>
                </div>


            </div>

        </section>

    );
}
