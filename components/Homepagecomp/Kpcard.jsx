"use client"; // Required for interactive UI in Next.js 13+


const kparray = 
    [
        {
            "planet_id": 0,
            "planet_name": "Sun",
            "degree": 72.1895,
            "formatted_degree": "72:11:22",
            "is_retro": "false",
            "norm_degree": 12.1895,
            "formatted_norm_degree": "12:11:22",
            "house": 8,
            "sign": "Gemini",
            "sign_lord": "Mercury",
            "nakshatra": "Ardra",
            "nakshatra_lord": "Rahu",
            "charan": 2,
            "sub_lord": "Saturn",
            "sub_sub_lord": "Rahu"
        },
        {
            "planet_id": 1,
            "planet_name": "Moon",
            "degree": 11.7235,
            "formatted_degree": "11:43:24",
            "is_retro": "false",
            "norm_degree": 11.7235,
            "formatted_norm_degree": "11:43:24",
            "house": 6,
            "sign": "Aries",
            "sign_lord": "Mars",
            "nakshatra": "Ashwini",
            "nakshatra_lord": "Ketu",
            "charan": 4,
            "sub_lord": "Mercury",
            "sub_sub_lord": "Ketu"
        },
        {
            "planet_id": 2,
            "planet_name": "Mars",
            "degree": 73.4199,
            "formatted_degree": "73:25:11",
            "is_retro": "false",
            "norm_degree": 13.4199,
            "formatted_norm_degree": "13:25:11",
            "house": 8,
            "sign": "Gemini",
            "sign_lord": "Mercury",
            "nakshatra": "Ardra",
            "nakshatra_lord": "Rahu",
            "charan": 3,
            "sub_lord": "Mercury",
            "sub_sub_lord": "Moon"
        },
        {
            "planet_id": 3,
            "planet_name": "Mercury",
            "degree": 85.4917,
            "formatted_degree": "85:29:30",
            "is_retro": "true",
            "norm_degree": 25.4917,
            "formatted_norm_degree": "25:29:30",
            "house": 8,
            "sign": "Gemini",
            "sign_lord": "Mercury",
            "nakshatra": "Punarvasu",
            "nakshatra_lord": "Jupiter",
            "charan": 2,
            "sub_lord": "Mercury",
            "sub_sub_lord": "Saturn"
        },
        {
            "planet_id": 4,
            "planet_name": "Jupiter",
            "degree": 35.5301,
            "formatted_degree": "35:31:48",
            "is_retro": "false",
            "norm_degree": 5.5301,
            "formatted_norm_degree": "05:31:48",
            "house": 7,
            "sign": "Taurus",
            "sign_lord": "Venus",
            "nakshatra": "Krittika",
            "nakshatra_lord": "Sun",
            "charan": 3,
            "sub_lord": "Mercury",
            "sub_sub_lord": "Venus"
        },
        {
            "planet_id": 5,
            "planet_name": "Venus",
            "degree": 76.5718,
            "formatted_degree": "76:34:18",
            "is_retro": "false",
            "norm_degree": 16.5718,
            "formatted_norm_degree": "16:34:18",
            "house": 8,
            "sign": "Gemini",
            "sign_lord": "Mercury",
            "nakshatra": "Ardra",
            "nakshatra_lord": "Rahu",
            "charan": 3,
            "sub_lord": "Venus",
            "sub_sub_lord": "Jupiter"
        },
        {
            "planet_id": 6,
            "planet_name": "Saturn",
            "degree": 32.3971,
            "formatted_degree": "32:23:49",
            "is_retro": "false",
            "norm_degree": 2.3971,
            "formatted_norm_degree": "02:23:49",
            "house": 7,
            "sign": "Taurus",
            "sign_lord": "Venus",
            "nakshatra": "Krittika",
            "nakshatra_lord": "Sun",
            "charan": 2,
            "sub_lord": "Jupiter",
            "sub_sub_lord": "Sun"
        },
        {
            "planet_id": 7,
            "planet_name": "Rahu",
            "degree": 91.7593,
            "formatted_degree": "91:45:33",
            "is_retro": "true",
            "norm_degree": 1.7593,
            "formatted_norm_degree": "01:45:33",
            "house": 9,
            "sign": "Cancer",
            "sign_lord": "Moon",
            "nakshatra": "Punarvasu",
            "nakshatra_lord": "Jupiter",
            "charan": 4,
            "sub_lord": "Rahu",
            "sub_sub_lord": "Jupiter"
        },
        {
            "planet_id": 8,
            "planet_name": "Ketu",
            "degree": 271.7593,
            "formatted_degree": "271:45:33",
            "is_retro": "true",
            "norm_degree": 1.7593,
            "formatted_norm_degree": "01:45:33",
            "house": 3,
            "sign": "Capricorn",
            "sign_lord": "Saturn",
            "nakshatra": "Uttra Shadha",
            "nakshatra_lord": "Sun",
            "charan": 2,
            "sub_lord": "Jupiter",
            "sub_sub_lord": "Mercury"
        },
        {
            "planet_name": "Ascendant",
            "planet_id": 9,
            "is_retro": "false",
            "degree": 207.92868587120444,
            "formatted_degree": "207:55:43",
            "norm_degree": 27.9287,
            "formatted_norm_degree": "27:55:43",
            "house": 1,
            "sign": "Libra",
            "sign_lord": "Venus",
            "nakshatra": "Vishakha",
            "nakshatra_lord": "Jupiter",
            "charan": 3,
            "sub_lord": "Venus",
            "sub_sub_lord": "Jupiter"
        }
    ]

const kparrsig = [
    { house_id: 1, significators: ["Jupiter", "Moon"] },
    { house_id: 2, significators: ["Sun"] },
    { house_id: 3, significators: ["Mercury"] },
    { house_id: 4, significators: ["Venus"] },
    { house_id: 5, significators: ["Sun", "Mars"] },
    { house_id: 6, significators: ["Mercury", "Venus", "Saturn", "Rahu", "Jupiter"] },
    { house_id: 7, significators: ["Saturn"] },
    { house_id: 8, significators: ["Moon", "Saturn"] },
    { house_id: 9, significators: ["Jupiter"] },
    { house_id: 10, significators: ["Mars"] },
    { house_id: 11, significators: ["Venus"] },
    { house_id: 12, significators: ["Ketu", "Mercury"] },
];



function roundUp(num, decimalPlaces) {
    const factor = Math.pow(10, decimalPlaces);
    return Math.ceil(num * factor) / factor;
}
export default function Kpcard() {
    return (
        <section className="kundli-inter-page w-full flex flex-col items-center justify-center md:p-2 p-2">



            <div className="result-compat text-[#000] flex flex-col gap-5 mt-5">
                <h5 className="text-xl text-center text-red-500  font-semibold">Krishnamurti Paddhati</h5>

                <div className="basic-det w-full border rounded-lg shadow-lg p-2 border-purple-100">
                    <h5 className="md:p-5 p-2 text-center justify-self-center md:text-2xl text-xl text-[#000]">KP Planets</h5>
                    <div className="overflow-x-auto w-[21rem] md:w-full text-[#000] text-xs md:text-sm">
                        <div className="basic-box flex flex-col gap-1 w-[50rem] md:w-full">
                            <div className="pl-ul grid grid-cols-11 bg-purple-400 rounded-lg px-5 py-2">
                                <h5 className="text-sm font-semibold">Planet ID</h5>
                                <h5 className="text-sm font-semibold">Name</h5>
                                <h5 className="text-sm font-semibold">Degree</h5>
                                <h5 className="text-sm font-semibold">Retro(R)</h5>
                                <h5 className="text-sm font-semibold">House</h5>
                                <h5 className="text-sm font-semibold">Sign </h5>
                                <h5 className="text-sm font-semibold">Sign Lord </h5>
                                <h5 className="text-sm font-semibold">Nakshatra</h5>
                                <h5 className="text-sm font-semibold">Nakshatra Lord</h5>
                                <h5 className="text-sm font-semibold">Charan</h5>
                                <h5 className="text-sm font-semibold">Sub Lord</h5>
                            </div>

                            {kparray.map((kpa, index) => (
                                <div key={index} className="basic-card grid grid-cols-11 gap-4 bg-purple-200 rounded-lg px-5 py-2">
                                    <span className="text-sm">{kpa.planet_id}</span>
                                    <span className="text-sm">{kpa.planet_name}</span>
                                    <span className="text-sm">{roundUp(kpa.degree, 3)}</span>
                                    <span className="text-sm">{kpa.is_retro}</span>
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
                            {kparrsig.map((house) => (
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

            </div>

        </section>
    );
}
