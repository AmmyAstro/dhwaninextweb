"use client";
import { useGetKPplanetsMutation, useGetKPhouseMutation, useGetKPplanetSigMutation } from "@/app/redux/services/astrologyAPI";
import { useAPIFetchMHook } from "@/Hooks/useAPIFetchMHook";

function roundUp(num, decimalPlaces) {
    const factor = Math.pow(10, decimalPlaces);
    return Math.ceil(num * factor) / factor;
}

export default function Kpcard() {
    // ✅ main + extra APIs
    const { mainData: kp, extraData, loading } = useAPIFetchMHook(
        useGetKPplanetsMutation,
        null,
        true,
        "",
        [useGetKPhouseMutation, useGetKPplanetSigMutation]
    );

    const [houseData, planetSigData] = extraData;

    if (loading || !kp || !houseData || !planetSigData) {
        return (
            <div className="flex flex-col items-center justify-center h-40 gap-2">
                <span className="loader-all"></span>
                <span className="text-purple-600 font-medium">
                    Loading KP Card...
                </span>
            </div>
        );
    }

    return (
        <section className="kundli-inter-page w-full flex flex-col items-center justify-center md:p-2 p-2">
            <div className="result-compat text-[#000] flex flex-col gap-5 mt-5">
                <h5 className="text-xl text-center text-red-500 font-semibold">Krishnamurti Paddhati</h5>

                <div className="basic-det w-full border rounded-lg shadow-lg p-2 border-purple-100">
                    <h5 className="md:p-5 p-2 text-center md:text-2xl text-xl text-[#000]">KP Planets</h5>
                    <div className="overflow-x-auto w-[21rem] md:w-full text-[#000] text-xs md:text-sm">
                        <div className="basic-box flex flex-col gap-1 w-[50rem] md:w-full">
                            <div className="pl-ul grid grid-cols-11 bg-purple-400 rounded-lg px-5 py-2">
                                {[
                                    'Planet ID', 'Name', 'Degree', 'Retro(R)', 'House', 'Sign',
                                    'Sign Lord', 'Nakshatra', 'Nakshatra Lord', 'Charan', 'Sub Lord'
                                ].map((head, i) => (
                                    <h5 key={i} className="text-sm font-semibold">{head}</h5>
                                ))}
                            </div>

                            {Array.isArray(kp) && kp.map((kpa, index) => (
                                <div key={index} className="basic-card grid grid-cols-11 gap-4 bg-purple-200 rounded-lg px-5 py-2">
                                    <span className="text-sm">{kpa.planet_id}</span>
                                    <span className="text-sm">{kpa.planet_name}</span>
                                    <span className="text-sm">{roundUp(kpa.degree, 2)}</span>
                                    <span className="text-sm">{kpa.is_retro ? "Yes" : "No"}</span>
                                    <span className="text-sm">{kpa.house}</span>
                                    <span className="text-sm">{kpa.sign}</span>
                                    <span className="text-sm">{kpa.sign_lord}</span>
                                    <span className="text-sm">{kpa.nakshatra}</span>
                                    <span className="text-sm">{kpa.nakshatra_lord}</span>
                                    <span className="text-sm">{kpa.charan}</span>
                                    <span className="text-sm">{kpa.sub_lord}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>


                <div className="basic-det w-full border rounded-lg shadow-lg md:p-2 p-0 border-purple-100">
                    <h5 className="md:p-2 p-2 text-center justify-self-center md:text-2xl text-xl text-[#000]">Kp House Significator</h5>
                    <div className="overflow-x-auto w-[22rem] md:w-full text-[#000] text-xs md:text-sm">
                        <div className="md:p-6 px-3  grid grid-cols-2 gap-4 max-w-3xl mx-auto">
                            {Array.isArray(houseData) && houseData.map((house) => (
                                <div
                                    key={house.house_id}
                                    className="border border-purple-300  p-4 rounded-lg shadow bg-white"
                                >
                                    <h3 className="text-lg font-semibold mb-2">
                                        House {house.house_id}
                                    </h3>
                                    <p className="text-gray-700">
                                        Significators: {house.significators.join(', ')}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="basic-det w-full border rounded-lg shadow-lg md:p-2 p-0 border-purple-100">
                    <h5 className="md:p-2 p-2 text-center justify-self-center md:text-2xl text-xl text-[#000]">Kp House Significator</h5>
                    <div className="overflow-x-auto w-[22rem] md:w-full text-[#000] text-xs md:text-sm">
                        <div className="md:p-6 px-3  grid grid-cols-2 gap-4 max-w-3xl mx-auto">
                            {Array.isArray(planetSigData) && planetSigData.map((planet) => (
                                <div
                                    key={planet.planet_id}
                                    className="border border-purple-300  p-4 rounded-lg shadow bg-white"
                                >
                                    <h3 className="text-lg font-semibold mb-2">
                                        House : {planet.planet_id}
                                    </h3>
                                    <h3 className="text-lg font-semibold mb-2">
                                        Planet :  {planet.planet_name}
                                    </h3>
                                    <p className="text-gray-700">
                                        Significators: {planet.significators.join(', ')}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}
