"use client"; 

const doshaarr = [
    {
        id: 2,
        name: "Pitra Dosha",
        img: "/ds-img/horoscope.gif",
        href: "#",
        clr: "#e9d4ff",
        pre: "Yes",
        what_is_pitri_dosha:
            "Pitri Dosha is a Karmic Debt of the ancestors and reflected in the horoscope in the form of planetary combinations. It can also happen due to the neglect of ancestors and not providing them their proper due in the form of shraddh or charity or spiritual upliftments.",
        rules_matched:
            "Conjuction of Moon and Rahu and/or Rahu and Saturn causes Pitri Dosha.",
        conclusion:
            "Your horoscope is having Pitri Dosha as it is satisfying 1 rules laid down for Pitri Dosha. You should not worry as there are remedies for Pitri Dosha which you can perform and be relieved from this dosha.",
    },
];


export default function Pitradosh() {
    return (
        <section className="kundli-inter-page w-full flex flex-col items-center justify-center md:p-2 p-2">
            <div className="kundli-items-box-side flex flex-col md:grid grid-cols-4 md:px-0 gap-5 py-1">
                <div className="basic-kundli-charts col-span-4 flex flex-col gap-2 items-center">
                    <div className="container">
                        <h1 className="relative text-[#2f1254] text-md sm:text-2xl py-1  sm:py-5 text-center font-semibold">
                            • <strong>Pitra Dosha In Kundli</strong> •
                        </h1>

                        <div className="love-product-new flex flex-wrap justify-center gap-4">
                            <div className=" position-relative flex flex-col mt-4 gap-4">
                                <div className="horoscope_single_box rounded-lg border-2 border-violet-300 p-3">
                                    {doshaarr.map((pit, index) => (
                                         <div className="flex flex-col items-start gap-1">
                                         <div className="text-[#000] md:text-sm text-xs mt-2 flex flex-col items-start gap-1">
                                             <span className=" font-semibold">
                                                 What is Pitra Dosh :
                                             </span>
                                             <span>{pit.what_is_pitri_dosha}</span>
                                         </div>
                                         <div className="text-[#000] md:text-sm text-xs mt-2 flex flex-col items-start gap-1">
                                             <span className=" font-semibold">
                                                 
                                                 Pitra Dosha Causes :
                                             </span>
                                             <span>{pit.rules_matched}</span>
                                         </div>
                                         <div className="text-[#000] md:text-sm text-xs mt-2 flex flex-col items-start gap-1">
                                             <span className=" font-semibold"> Conclusion :</span>
                                             <span>{pit.conclusion}</span>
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
