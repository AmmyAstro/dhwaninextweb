"use client";
import { useSelector } from "react-redux";

export default function Lalkitab() {
    const formData = useSelector((state) => state.lalkitab.formData);
    const responseData = useSelector((state) => state.lalkitab.responseData);

    if (!formData || !responseData) {
        return <p className="text-center text-gray-500">Loading or invalid access...</p>;
    }

   const lalarr = responseData.lal_kitab_horoscope || [];
    const debtarr = responseData.lal_kitab_debt || [];
    const lalremarr = responseData.lal_kitab_planet_remedies || [];
    const houses = responseData.lal_kitab_house_report || [];
    const planetsData = responseData.lal_kitab_planets || [];

    return (

        <div className="basic-kundli-charts  flex flex-col gap-2 md:col-span-4 items-center">
            <h5 className="text-sm md:text-xl text-[#000] font-semibold">
                <span className="text-red-500 text-xl">"Lal Kitab : </span>
                Predictions"
            </h5>
            <h2>Hello, {formData.name}</h2>
            <p>Your birth date is: {formData.day}-{formData.month}-{formData.year}</p>
            <p>Your birthplace: {formData.birthplace}</p>
            <section className="basic-details-main w-full flex flex-col gap-5">

                <div className="basic-det w-full border rounded-lg shadow-lg p-2 border-purple-100">
                    <h5 className="md:p-5 p-2 text-center justify-self-center md:text-xl text-xl text-[#000]">Lal Kitab Horoscope</h5>
                    <div className="overflow-x-auto w-[22rem] md:w-full text-[#000] text-xs md:text-sm">
                        <div className="basic-box flex flex-col gap-1 w-[40rem] md:w-full">
                            <div className="pl-ul grid grid-cols-5 bg-purple-400 rounded-lg px-4 py-2">
                                <h5 className="text-sm font-semibold">Sign</h5>
                                <h5 className="text-sm font-semibold">Sign Name</h5>
                                <h5 className="text-sm font-semibold">Planet </h5>
                                <h5 className="text-sm font-semibold">Planet Small</h5>
                                <h5 className="text-sm font-semibold">Planet Degree</h5>



                            </div>

                            {lalarr.map((lal, index) => (
                                <div key={index} className="basic-card grid grid-cols-5  bg-purple-200 rounded-lg px-5 py-2">
                                    <span className="text-sm">{lal.sign}</span>
                                    <span className="text-sm">{lal.sign_name}</span>
                                    <span className="text-sm">{lal.planet}</span>
                                    <span className="text-sm">{lal.planet_small}</span>
                                    <span className="text-sm">{lal.planet_degree}</span>

                                </div>
                            ))}
                        </div>
                    </div>
                </div>



                <div className="basic-det w-full border rounded-lg shadow-lg p-2 border-purple-100">
                    <h5 className="md:p-5 p-2 text-center justify-self-center md:text-2xl text-xl text-[#000]">Lal Kitab Debt</h5>
                    <div className=" md:w-full text-[#000] text-sm md:text-sm flex flex-col gap-2">
                        {debtarr.map((kitab, index) => (
                            <div key={index} className="basic-box flex flex-col gap-1  md:w-full">
                                <h5 className="text-base font-semibold text-center bg-purple-200 rounded-lg py-1">{kitab.debt_name}</h5>
                                <div className="flex  flex-col">   <span className="font-semibold">Indications :</span> <span>{kitab.indications}</span></div>
                                <div className="flex flex-col ">
                                    <span className="font-semibold">Events :</span>  <span>{kitab.events}</span>
                                </div>


                            </div>
                        ))}
                    </div>
                </div>

                <div className="basic-det w-full border rounded-lg shadow-lg p-2 border-purple-100">
                    <h5 className="md:p-5 p-2 text-center justify-self-center md:text-2xl text-xl text-[#000]">Lal Kitab Planet Remedies</h5>
                    <div className=" md:w-full text-[#000] text-sm flex flex-col gap-2 px-3">
                        {lalremarr.map((item, index) => (
                            <div key={index} className="flex flex-col gap-2 ">
                                <div className="flex items-center text-xl font-semifold gap-5"><h3>Planet: {item.planet}</h3>
                                    <h4>House: {item.house}</h4></div>

                                <div className="flex flex-col p">
                                    <h5 className="font-semibold">Lal Kitab Description:</h5>
                                    <ul className="list-disc list-inside text-gray-700 space-y-1">
                                        {item.lal_kitab_desc.map((desc, i) => (
                                            <li key={i}>{desc}</li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="flex flex-col">
                                    <h5 className="font-semibold">Remedies:</h5>
                                    <ul className="list-disc list-inside text-gray-700 space-y-1">
                                        {item.lal_kitab_remedies.map((remedy, j) => (
                                            <li key={j}>{remedy}</li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>


                <div className="basic-det w-full border rounded-lg shadow-lg p-2 border-purple-100 flex flex-col justify-center items-center">
                    <h5 className="md:p-5 p-2 text-center justify-self-center md:text-2xl text-xl text-[#000]">Lal Kitab Houses</h5>
                    <div className="grid md:grid-cols-4 grid-cols-2 md:grid-rows-3 grid-rows-4 gap-1 md:w-[80%] w-[100%] rounded-lg  p-2 bg-white">
                        {Array.from({ length: 12 }, (_, i) => {
                            const house = houses.find(h => h.khana_number === i + 1);
                            return (
                                <div key={i} className="border rounded-lg border-black md:p-2 p-1 h-30 relative flex flex-col justify-between">
                                    <span className="absolute top-1 right-2 text-sm font-semibold text-gray-600">
                                        {i + 1}
                                    </span>
                                    <div className="text-xs text-gray-700">
                                        <strong className="text-purple-700">Maalik:</strong> {house?.maalik || '-'}
                                    </div>
                                    <div className="text-xs text-gray-700">
                                        <strong className="text-purple-700">Pakka Ghar:</strong> {house?.pakka_ghar || '-'}
                                    </div>
                                    <div className="text-xs text-gray-700">
                                        <strong className="text-purple-700">Kismat:</strong> {house?.kismat || '-'}
                                    </div>
                                    <div className="text-xs text-gray-700">
                                        <strong className="text-purple-700">Soya:</strong> {house?.soya ? 'Yes' : 'No'}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                <div className="basic-det w-full text-[#000] border rounded-lg shadow-lg p-2 border-purple-100 flex flex-col justify-center items-center">
                    <h5 className="md:p-5 p-2 text-center justify-self-center md:text-2xl text-xl text-[#000]">Lal Kitab Planets</h5>
                    <div className="grid md:grid-cols-5  grid-cols-2 gap-2 md:gap-4 w-full">
                        {planetsData.map((planet, idx) => (
                            <div key={idx} className="border p-2 rounded-md shadow-sm flex flex-col gap-1">
                                <h2 className="font-bold text-purple-700">{planet.planet}</h2>
                                <p className="text-xs">Rashi: {planet.rashi}</p>
                                <p className="text-xs">Soya: {planet.soya ? "Yes" : "No"}</p>
                                <p className="text-xs">Position: {planet.position}</p>
                                <p className="text-xs">Nature: {planet.nature}</p>
                            </div>
                        ))}
                    </div>
                </div>

                
            </section>
        </div>

    );
}
