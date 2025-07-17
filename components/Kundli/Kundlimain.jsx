"use client";
import Image from "next/image";
import { useState } from "react";
import Bestsell from "../Smcompo/Bestsell";
import FAQue from "../FAQue";
import Kundlioth from "../Smcompo/Kundlioth";
import Sidebanner from "../Smcompo/Sidebanner";
import Kunservice from "../Smcompo/Kunservice";
import Callchatsec from "../Smcompo/Callchatsec";
import Recastro from "../Smcompo/Recastro";
import Freereport from "../Smcompo/Freereport";
import CustomButton from "../Custom/CustomButton";
import UserDetFD from "../Smcompo/UserDetFD";
import { useRouter } from "next/navigation";
import { useSelector, useDispatch } from "react-redux";
import { submitFormRequest } from "../../app/redux/reducer/astrology-api/kundliSlice";

export default function Kundlimain() {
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

    const dispatch = useDispatch();

    const handleSubmit = () => {
        dispatch(submitFormRequest({ formData }));
    };

    const goToKun = () => {
        router.push("/inKundli/getKundlipage");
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
        <section className="kundli-main-page py-5">
            <div className="kundli-page md:max-w-7xl  justify-self-center flex flex-col gap-5 items-center justify-center p-2">
                <div className="head-wrap kundloi-top flex flex-col bg-gradient-to-r from-pink-100 to-yellow-100 shadow-lg rounded-lg p-5">
                    <h4 className="py-2 md:py-5 text-xl md:text-2xl  text-[#000] text-center font-semibold">
                        KUNDLI FREE ONLINE
                    </h4>
                    <div className="kundli-img-txt flex items-start justify-between gap-10">
                        <Image
                            alt="ganesh ji image"
                            className="kundli-imgs hidden md:block w-80 h-50 rounded-lg"
                            loading="lazy"
                            width={100}
                            height={100}
                            src="/ds-img/ganeshji-img.jpg"
                        />
                        <div className="kundli-para flex flex-col text-[#000] text-sm md:text-sm">
                            <p className="">
                                Kundli is an astrological chart that shows the exact positions
                                of heavenly bodies and planets at a specific time, which is
                                constructed by Vedic astrologers based on an individual's exact
                                birthday, birthplace, and birth time. Kundli has the ability to
                                disclose what you are genuinely meant to do. It's all about the
                                positions of planets or celestial bodies at the very beginning
                                of time in simple terms.
                            </p>
                            <p className="hidden md:block">

                                One's 'Kundli,' according to Vedic Astrology, is a blueprint
                                that contains information on major life milestones as well as
                                the time range in which they will occur. Kundli also believes
                                that everything happens for a reason and that everything in the
                                cosmos operates according to cosmic rules. One's 'Kundli,'
                                according to Vedic Astrology, is a blueprint that contains
                                information on major life milestones as well as the time range
                                in which they will occur. Kundli also believes that everything
                                happens for a reason and that everything in the cosmos operates
                                according to cosmic rules.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="kundli-sec-side-item w-full ">
                    <div className="kundli-side flex flex-col md:grid grid-cols-4 gap-5">

                        <div className="kundli-section col-span-3 flex flex-col gap-5">
                            <div className="flex flex-col gap-5 w-full p-5 shadow-lg rounded-lg">
                                <div className="head-wrap flex items-center justify-center gap-4">
                                    <UserDetFD
                                        title="Get Your Janam Kundli"
                                        formData={formData}
                                        handleChange={handleChange}
                                        handleSubmit={handleSubmit}
                                        days={days}
                                        months={months}
                                        years={years}
                                        hours={hours}
                                        minutesAndSeconds={minutesAndSeconds}
                                        className="w-[100%]"
                                    />

                                </div>

                                <CustomButton
                                    title="Check Compatibility"
                                    onClick={handleSubmit}
                                    className="mt-4 w-[30%] place-self-center"
                                    variant={"purple"}>
                                    Get Kundli</CustomButton>

                            </div>

                            <div className="head-wrap kundli-cont flex flex-col gap-2 text-[#000] p-5 shadow-lg rounded-lg">
                                <h5 className="md:text-xl text-base font-semibold text-center">Know more about : </h5>
                                <div className="kun-con ">
                                    <h5 className="md:text-base text-[14px] font-semibold">1. What is Janam Kundli?</h5>
                                    <p className="md:text-sm text-[12px]">
                                        Janam Kundli is called birth chart in English. It is a map
                                        of the sky as seen at the time of birth. It is the basis of
                                        predicting future in astrology.
                                    </p>
                                </div>
                                <div className="kun-con">
                                    <h5 className="md:text-base text-[14px] font-semibold">2. Can astrology predict future accurately?</h5>
                                    <p className="md:text-sm text-[12px]">
                                        Astrology is Vedanga and considered eye of the Vedas. Like
                                        Ayurveda & Yoga, astrology and its branches like Hora,
                                        Muhurat & Samhita, it is backbone of Vedas.
                                    </p>
                                </div>
                                <div className="kun-con">
                                    <h5 className="md:text-base text-[14px] font-semibold">3. Which is the most accurate Kundli software?</h5>
                                    <p className="md:text-sm text-[12px]">
                                        Most of the software use NASA algorithm for planetary
                                        position calculations. For remaining calculations like
                                        Namvamsa, Shodashvarga and Ashtakvarga, you can use free
                                        Dhwani Astro software which is the most used Vedic astrology
                                        software on Internet.
                                    </p>
                                </div>
                                <div className="kun-con">
                                    <h5 className="md:text-base text-[14px] font-semibold">4. What is Navamsa chart?</h5>
                                    <p className="md:text-sm text-[12px]">
                                        This is a division or varga. When a Rasi, i.e. zodiac sign,
                                        is subdivided in nine parts in a particular order, it is
                                        called Navamsa. It is sometimes considered as important as
                                        Rasi itself.
                                    </p>
                                </div>
                                <div className="kun-con">
                                    <h5 className="md:text-base text-[14px] font-semibold">5. What is Lagna chart?</h5>
                                    <p className="md:text-sm text-[12px]">
                                        Lagna chart, also called Rasi chart, is the most important
                                        chart in Vedic astrology. It shows Ascendant and planet's
                                        position in various signs. This chart along with other
                                        calculations like Vimshottari Dasa & Gochar are used to
                                        predict future.
                                    </p>
                                </div>
                            </div>

                            <Kundlioth />
                        </div>

                        <div className="side-sec">
                            <div className="k-side-top w-full border-0 rounded-lg flex flex-col gap-5">
                                <Bestsell />
                                <Kunservice />
                                <Sidebanner />
                            </div>
                        </div>

                    </div>

                    <Freereport />

                    <Recastro />
                </div>
            </div>

            <FAQue />
            <Callchatsec />

        </section>
    );
}
