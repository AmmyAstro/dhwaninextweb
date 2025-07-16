"use client"; // Required for interactive UI in Next.js 13+

import { useState } from "react";
import { useRouter } from "next/navigation";
import Personal from "@/components/Smcompo/Personal";
import CustomButton from "@/components/Custom/CustomButton";
import UserDetFD from "@/components/Smcompo/UserDetFD";
import useScrollZoom from "@/app/Hooks/scrollZoom";




export default function Matchkundli() {
    useScrollZoom(".head-wrap");
    const [formData, setFormData] = useState({
        name: "",
        dobDay: "",
        dobMonth: "",
        dobYear: "",
        birthHour: "",
        birthMinute: "",
        birthSecond: "",
        birthPlace: "",
    });
    const router = useRouter();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };
    const handleSubmit = (formData) => {
        console.log("Submitted data:", formData);
    };
    const goToMatch = () => {
        router.push("/inKundli/getKundlipage/matchHoro/matchKundli");
    };


    const months = [
        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December",
    ];
    const days = Array.from({ length: 31 }, (_, i) => i + 1);
    const years = Array.from({ length: 100 }, (_, i) => 1950 + i);
    const hours = Array.from({ length: 24 }, (_, i) => i + 1);
    const minutesAndSeconds = Array.from({ length: 60 }, (_, i) => i);

    return (
        <div className="basic-kundli-charts  flex flex-col gap-2 md:col-span-4 items-center">
            <h5 className="text-sm md:text-xl text-[#000] font-semibold"><span className="text-red-500">Free Match Making - Kundli Milan</span> - Find your right one, through matchmaking
            </h5>
            <section className="basic-details-main w-full">


                <div className="flex flex-col gap-5 w-full p-5 shadow-lg rounded-lg">
                    <div className="flex head-wrap items-center justify-center gap-4">
                        <UserDetFD
                            title="Your Details"
                            formData={formData}
                            handleChange={handleChange}
                            handleSubmit={handleSubmit}
                            days={days}
                            months={months}
                            years={years}
                            hours={hours}
                            minutesAndSeconds={minutesAndSeconds}
                        />
                        <UserDetFD
                            title="Your Partner's Details"
                            formData={formData}
                            handleChange={handleChange}
                            handleSubmit={handleSubmit}
                            days={days}
                            months={months}
                            years={years}
                            hours={hours}
                            minutesAndSeconds={minutesAndSeconds}
                        />
                    </div>

                    <CustomButton
                        title="Check Compatibility"
                        onClick={goToMatch}
                        className="mt-4 w-[30%] place-self-center head-wrap"
                        variant={"purple"}>
                        Check Compatibility</CustomButton>

                </div>

                <div className="result-compat border border-gray-400 rounded-lg p-5  text-[#000] flex flex-col gap-5 mt-5">

                    <div className="flex flex-col gap-2 head-wrap">
                        <h5 className="text-[#000] text-base text-center"><span className="text-red-400 font-semibold">Kundli Milan & Gun Milan</span> to Check Possibilities of Marriage</h5>
                        <span className="text-xs md:text-sm text-[#000]">
                            <p>Kundli milan or kundali matching is an important consideration to make when you decide to get married. Kundli matching, also called Gun matching or Horoscope matching is the first step towards marriage when the parents decide to match the kundlis of the girl and the boy to ensure the couple is compatible. The gun milan exercise has been a part of India's culture for 1000s of years now and continues to be so.</p>
                            <p>So, if you too are the lucky one who is planning to get married, and hence looking for a horoscope matching with someone you have started liking, then Astrotalk can help you. The Kundali milan online software on Astrotalk has been prepared by the top astrologers of Astrotalk. The software caters to the free Kundli milan needs of the individuals and gives you insights; such as the number of guns matching for the girl and the boy, what they are compatible in, what their future would be like if they get married, and so much more. The online gun milan software can save you time and the hassle of going out to look for an astrologer to get the gun milan exercise done. Also, in case you have any doubts about the free kundali milan offered by Astrotalk, you can always connect with the astrologers on board and get those doubts sorted for yourself.</p>
                        </span>
                    </div>

                    <div className="flex flex-col gap-2">
                        <h5 className="text-[#000] text-base text-center">What happens during <span className="text-red-400 font-semibold">Kundli Milan & Gun Milan</span> </h5>
                        <span className="text-xs md:text-sm text-[#000]">
                            <p>The whole process of horoscope matching is called AshtaKoot Milan in Vedic astrology. Here, Ashta means 8 and Kootas are categories. These eight categories of parameters depict different aspects of life. These 8 parameters are considered for measuring one’s compatibility with the other person. Each of these parameters carry some points, which in total make 36 gunas. The more the gunas match, the more compatible you are with the other person in your life.</p>
                            <div className="flex head-wrap flex-col gap-1 py-2">
                                <span>The eight parameters or categories among which the points have been divided are:-</span>
                                <ul>
                                    <li><b>Varna</b> - it is the classification of people in four categories namely Brahmin, Kshatriya, Vaishya and Shudra.</li>
                                    <li><b>Vashya</b> - the Vashya denotes the power or dominance in Vedic astrology. Vahsya classifies a person into five types – Human, Wild Animals, Small animals, Waterborne animals and Insect.</li>
                                    <li><b>Tara</b> - it is used to denote the birth star compatibility of the person.</li>
                                    <li><b>Yoni</b> - is the sexual compatibility the two people would share with each other.</li>
                                    <li><b>Rasyadhipati</b> - This defines who is the Lord of the zodiac.</li>
                                    <li><b>Gana</b> - The three Ganas in Astrology are; Dev, Manav and Rakshasa.</li>
                                    <li><b>Rashi</b> - This category denotes love that the two people would share. The category takes into account the exact position of the Moon in the bride’s and groom’s horoscope.</li>
                                    <li><b>Nadi</b> - Nadi Koot is related to the health of the bride and the groom. The three Nadis in astrology are Vata (air), Pitta (bile) and Kappa (phlegm).</li>
                                </ul>

                                <div className="bg-purple-100 head-wrap rounded-lg shadow-lg flex flex-col gap-1 md:px-15 px-5 py-5">
                                    <span className="bg-purple-400 rounded-lg px-10 py-1 flex items-center justify-between "><h5 className="font-semibold">Koota</h5><span>Maximum Points</span></span>
                                    <span className="bg-purple-300 rounded-lg px-10 py-1 flex items-center justify-between"><h5 className="font-semibold">Varna</h5><span>1</span></span>
                                    <span className="bg-purple-300 rounded-lg px-10 py-1 flex items-center justify-between"><h5 className="font-semibold">Vasya/Vashya</h5><span>2</span></span>
                                    <span className="bg-purple-300 rounded-lg px-10 py-1 flex items-center justify-between"><h5 className="font-semibold">Tara/Dina </h5><span>3</span></span>
                                    <span className="bg-purple-300 rounded-lg px-10 py-1 flex items-center justify-between"><h5 className="font-semibold">Yoni</h5><span>4</span></span>
                                    <span className="bg-purple-300 rounded-lg px-10 py-1 flex items-center justify-between"><h5 className="font-semibold">Grah Maitri/Rasyadipati </h5><span>5</span></span>
                                    <span className="bg-purple-300 rounded-lg px-10 py-1 flex items-center justify-between"><h5 className="font-semibold">Gana</h5><span>6</span></span>
                                    <span className="bg-purple-300 rounded-lg px-10 py-1 flex items-center justify-between"><h5 className="font-semibold">Rashi or Bhakoota </h5><span>7</span></span>
                                    <span className="bg-purple-300 rounded-lg px-10 py-1 flex items-center justify-between"><h5 className="font-semibold">Nadi</h5><span>8</span></span>
                                    <span className="bg-purple-400 rounded-lg px-10 py-1 flex items-center justify-between"><h5 className="font-semibold">Total</h5><span>36</span></span>



                                </div>
                            </div>
                        </span>
                    </div>

                    <Personal />

                </div>

            </section>
        </div>

    );
}
