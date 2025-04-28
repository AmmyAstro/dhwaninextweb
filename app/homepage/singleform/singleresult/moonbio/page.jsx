import Image from "next/image";

const moonbio = [{
    birth_pakshi: "Peacock",
    bird_id: 4,
    birth_pakshi_details: {
        name_letter: ["EA", "EAA"],
        day_ruling_days: ["Monday", "Saturday"],
        night_ruling_days: ["Friday"],
        color: "Green",
        direction: "West",
        enemy: ["Owl", "Crow"],
        friend: ["Vulture", "Cock"]
    },
    activity_cycle: {
        day: [
            { start_time: "06:03:02", end_time: "08:28:33", activity: "Sleep", activity_meaning: "Relax" },
            { start_time: "08:28:33", end_time: "10:54:04", activity: "Die", activity_meaning: "Caution" },
            { start_time: "10:54:04", end_time: "13:19:34", activity: "Eat", activity_meaning: "Energize" },
            { start_time: "13:19:34", end_time: "15:45:05", activity: "Walk", activity_meaning: "Action" },
            { start_time: "15:45:05", end_time: "18:10:36", activity: "Rule", activity_meaning: "Succeed" }
        ],
        night: [
            { start_time: "18:10:36", end_time: "20:36:19", activity: "Sleep", activity_meaning: "Relax" },
            { start_time: "20:36:19", end_time: "23:02:02", activity: "Eat", activity_meaning: "Energize" },
            { start_time: "23:02:02", end_time: "01:27:45", activity: "Rule", activity_meaning: "Succeed" },
            { start_time: "01:27:45", end_time: "03:53:28", activity: "Die", activity_meaning: "Caution" },
            { start_time: "03:53:28", end_time: "06:19:12", activity: "Walk", activity_meaning: "Action" }
        ]
    },
    considered_date: "20-3-2024"
}];

export default function Moonbio() {
    const data = moonbio[0];
    const details = data.birth_pakshi_details;
    const activityDay = data.activity_cycle.day;
    const activityNight = data.activity_cycle.night;

    return (
        <section className="kundli-inter-page w-full flex flex-col items-center justify-center md:p-2 ">


            <div className=" md:max-w-7xl kundli-items-box-side w-full flex md:flex-row flex-col md:grid md:grid-cols-4  md:px-0 gap-5 py-1">
                <div className="basic-kundli-charts pt-3  flex flex-col gap-2 md:col-span-4 items-center">
                    <div className="h-f-par flex flex-col gap-2 items-center justify-center place-self-center w-[95%] md:w-[80%]">
                        <h5 className="text-base md:text-xl text-[#000] font-semibold"><span className="text-red-500">Moon Biorhythm </span> - Prediction Calculator
                        </h5>
                        <span className="text-[#000] md:text-base text-sm">The response information about an individual's birth pakshi and its details, along with the recommended activities to perform during the day and night based on the moon's position.</span>
                    </div>
                    {/* <div className="mt-3 shadow-lg place-self-center relative rounded-lg overflow-hidden object-cover flex items-center justify-center w-full h-35"
                        href={"/homepage/tarotmain/tarotpred"}><Image alt="Image 1" loading="lazy" unoptimized width={35} height={35} decoding="async" data-nimg="1" className=" blur-[2px] prblm-image bg-center bg-cover"
                            src={"/prblm/compati.jpeg"} />
                    </div> */}


                    <div className="md:w-[70%] w-[95%] place-self-center mt-1 md:mt-3  p-4 bg-white rounded-2xl shadow space-y-2 text-black">
                        <h2 className="md:text-2xl text-xl font-bold text-purple-600">🌙 Moon Bio</h2>

                        <div className="text-sm">
                            <p><strong>Birth Pakshi:</strong> {data.birth_pakshi}</p>
                            <p><strong>Considered Date:</strong> {data.considered_date}</p>
                            <p><strong>Color:</strong> {details.color}</p>
                            <p><strong>Direction:</strong> {details.direction}</p>

                        </div>


                        <div className="grid grid-cols-2 md:grid-cols-3 text-sm md:text-base gap-4">

                            <div className="border border-purple-200 bg-purple-200 rounded-lg shadow p-3">
                                <h3 className=" font-semibold ">📝 Name Letters</h3>
                                <ul className="list-disc ml-5">
                                    {details.name_letter.map((letter, idx) => (
                                        <li key={idx}>{letter}</li>
                                    ))}
                                </ul>
                            </div>
                            <div className="border border-purple-200 bg-purple-200 rounded-lg shadow p-3">      <h3 className=" font-semibold ">⚔️ Enemies</h3>
                                <ul className="list-disc ml-5">
                                    {details.enemy.map((enemy, idx) => (
                                        <li key={idx}>{enemy}</li>
                                    ))}
                                </ul></div>

                            <div className="border border-purple-200 bg-purple-200 rounded-lg shadow p-3">  <h3 className=" font-semibold ">🤝 Friends</h3>
                                <ul className="list-disc ml-5">
                                    {details.friend.map((friend, idx) => (
                                        <li key={idx}>{friend}</li>
                                    ))}
                                </ul></div>
                            <div className="border border-purple-200 bg-purple-200 rounded-lg shadow p-3">
                                <h3 className=" font-semibold ">🌞 Day Ruling Days</h3>
                                <ul className="list-disc ml-5">
                                    {details.day_ruling_days.map((dayrul, idx) => (
                                        <li key={idx}>{dayrul}</li>
                                    ))}
                                </ul></div>
                            <div className="border border-purple-200 bg-purple-200 rounded-lg shadow p-3">
                                <h3 className=" font-semibold ">🌜 Night Ruling Days</h3>
                                <ul className="list-disc ml-5">
                                    {details.night_ruling_days.map((ntrul, idx) => (
                                        <li key={idx}>{ntrul}</li>
                                    ))}
                                </ul></div>
                        </div>

                        <div>
                            <h3 className="text-xl font-semibold mt-4 py-2">🌞 Day Activities</h3>
                            <div className="text-sm md:text-base grid grid-cols-2 md:gap-8 gap-3">
                                {activityDay.map((act, idx) => (
                                    <div key={idx} className="p-3  border rounded-lg border-purple-200 bg-purple-200">
                                        <p><strong>Time:</strong> {act.start_time} - {act.end_time}</p>
                                        <p><strong>Activity:</strong> {act.activity} ({act.activity_meaning})</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div>
                            <h3 className="text-xl font-semibold mt-4 py-2">🌜 Night Activities</h3>
                            <div className="text-sm md:text-base grid grid-cols-2 md:gap-8 gap-3">
                                {activityNight.map((act, idx) => (
                                    <div key={idx} className="p-3  border rounded-lg border-purple-200 bg-purple-200">
                                        <p><strong>Time:</strong> {act.start_time} - {act.end_time}</p>
                                        <p><strong>Activity:</strong> {act.activity} ({act.activity_meaning})</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>


            </div>

        </section>

    );
}
