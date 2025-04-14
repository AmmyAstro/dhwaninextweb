
export default function Tarotpred() {


    return (
        <section className="kundli-inter-page w-full flex flex-col items-center justify-center md:p-2 p-0">
            <div className="kundli-items-box-side w-full flex md:flex-row flex-col md:grid md:grid-cols-4  md:px-0 gap-5 py-1">
                <div className="basic-kundli-charts  flex flex-col gap-2 md:col-span-4 items-center">
            
                        <section                  
                            className="basic-details text-[#000] main w-full flex flex-col gap-2 border border-purple-100 rounded-lg px-2 md:px-4 py-2"
                        >
                            <div className="flex flex-col gap-2">
                                <h5 className="text-sm md:text-xl text-[#000] font-semibold text-center">
                                    <span className="text-red-500">"CHOGHADIYA CHART : </span>
                                    (AAJ KA CHOGHADIYA CHART)"
                                </h5>

                                <div className="flex flex-col md:flex-row gap-1 text-sm">
                                    <span>
                                        Chaughadiya Muhurat is a traditional Hindu system of
                                        dividing day and night into eight equal time periods, each
                                        ruled by a specific planetary energy. These periods are used
                                        to determine the auspiciousness of starting new activities.
                                        There are seven types of Chaughadiya—Amrit, Shubh, and Labh
                                        are considered auspicious, while Kaal, Rog, and Udveg are
                                        inauspicious. It is commonly used in daily panchang to plan
                                        journeys, business deals, and religious activities.
                                    </span>
                                </div>

                                <div className="tarot-card">
                                    <div className="bg-cream w-full h-100  flex flex-col items-center">
                                        <h1 className="text-2xl font-serif mb-6 text-[#000]">Pick a card</h1>
                                        <div className=" relative flex items-center top-20">
                                            <div
                                                className="w-50 h-50 bg-[url('/prblm/t-new.png')] bg-cover bg-center  rounded shadow-lg absolute left-0 z-10 transform transition-transform duration-300 hover:-translate-y-2"
                                                style={{ transform: 'translateX(0px)' }}
                                            />


                                            <div
                                                className="w-50 h-50 bg-[url('/prblm/t-new.png')] bg-cover bg-center  rounded shadow-lg absolute left-0 z-10 transform transition-transform duration-300 hover:-translate-y-2"
                                                style={{ transform: 'translateX(30px)' }}
                                            />

                                            <div
                                                className="w-50 h-50 bg-[url('/prblm/t-new.png')] bg-cover bg-center  rounded shadow-lg absolute left-0 z-10 transform transition-transform duration-300 hover:-translate-y-2"
                                                style={{ transform: 'translateX(60px)' }}
                                            />

                                            <div
                                                className="w-50 h-50 bg-[url('/prblm/t-new.png')] bg-cover bg-center  rounded shadow-lg absolute left-0 z-10 transform transition-transform duration-300 hover:-translate-y-2"
                                                style={{ transform: 'translateX(90px)' }}
                                            />


                                            <div
                                                className="w-50 h-50 bg-[url('/prblm/t-new.png')] bg-cover bg-center  rounded shadow-lg absolute left-0 z-10 transform transition-transform duration-300 hover:-translate-y-2"
                                                style={{ transform: 'translateX(120px)' }}
                                            />
                                        </div>
                                    </div>

                                </div>

                            </div>
                        </section>
            
                </div>
            </div>
        </section>
    );
}
