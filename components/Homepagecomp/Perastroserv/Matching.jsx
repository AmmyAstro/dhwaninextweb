"use client";
import { useState } from "react";
import Image from "next/image";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { IoCall, IoVideocam } from "react-icons/io5";
import Link from "next/link";

export default function Matching() {
    const [showPopup, setShowPopup] = useState(true);
    const [showAstroPage, setShowAstroPage] = useState(false);
    const [selectedMuhurta, setSelectedMuhurta] = useState("");

    const router = useRouter();

    const [formData, setFormData] = useState({
        namee: "",
        dob: "",
        tob: "",
        pob: "",
        mail: "",
        num: "",
        gender: "",
        npb: "",
        cc: "",
        txt: "",
        muhurta: selectedMuhurta,
    });

    const handleNextToSummary = () => {
        const query = new URLSearchParams(formData).toString();
        router.push(`/homepage/summary?${query}`);
    };

    const handleContinue = () => {
        setShowPopup(false);
    };

    const handleNextClick = () => {
        if (!selectedMuhurta) {
            toast.error("Please select a required Muhurat option!");
            return;
        }
        setShowAstroPage(true);
    };

    const handleGoBack = () => {
        setShowAstroPage(false);
    };

    return (
        <div className="relative w-full">
            {showPopup && (
                <div className="fixed inset-0 z-50 bg-[#00000062] bg-opacity-15 flex items-center justify-center">
                    <div className="bg-white border-2 border-purple-300 rounded-lg shadow-lg p-3 md:p-6 w-[90%] md:w-[50%] text-center">
                        <div className="flex flex-col md:flex-row items-center gap-5">
                            <Image
                                src="/ds-img/match-mak.png"
                                alt="Match Consultation"
                                width={100}
                                height={100}
                                unoptimized
                                className="w-[8rem] rounded-lg h-[8rem]"
                            />
                            <div className="flex flex-col gap-2 text-black text-sm items-start">
                                <span className="flex flex-col md:flex-row justify-between items-start w-full">
                                    <h5 className="text-sm md:text-base font-semibold">
                                        Match Making Consultation
                                    </h5>
                                    <span className="text-sm md:text-base font-semibold">
                                        Duration : 20min
                                    </span>
                                </span>
                                <span className="flex items-center gap-3 text-sm md:text-base font-semibold">
                                    <h4>Fee :</h4>
                                    <h5>[RS 200 / min]</h5>
                                </span>
                                <p className="text-start">
                                    Match-making consultations by astrologers typically involve
                                    analyzing the birth charts (horoscopes) of individuals to
                                    assess their compatibility for marriage or partnership.
                                </p>
                            </div>
                        </div>
                        <button
                            onClick={handleContinue}
                            className="mt-4 bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-2 rounded-lg shadow"
                        >
                            Continue
                        </button>
                    </div>
                </div>
            )}

            <div
                className={`bg-yellow-50 min-h-screen flex items-start justify-center  p-4 md:p-6 w-full ${showPopup ? "blur-sm pointer-events-none" : ""
                    }`}
            >
                <div className="bg-white shadow-lg rounded-lg flex flex-col w-full max-w-6xl overflow-hidden">
                    {!showAstroPage && (
                        <div className="flex flex-col gap-4">
                            <div className="consult-page relative flex flex-col md:flex-row w-full md:h-screen md:overflow-hidden">

                                <div className="md:w-1/2 w-full p-4 md:p-6 flex items-start justify-center sticky top-0 left-0 md:h-screen bg-white z-10">
                                    <Image
                                        src="/ds-img/match-mak.png"
                                        alt="Marriage Consultation"
                                        width={100}
                                        height={100}
                                        unoptimized
                                        className="w-[25rem] rounded-lg md:h-[25rem] h-[16rem]"
                                    />
                                </div>

                                <div className="md:w-1/2 w-full md:h-screen overflow-y-scroll p-4 md:p-6 right-det">
                                    <h1 className="md:text-2xl text-xl font-bold text-gray-800 mb-2">
                                        Match Making Consultation
                                    </h1>
                                    <p className="md:text-xl text-base font-semibold text-gray-700 mb-2">
                                        ₹2,511.00 – ₹4,111.00
                                    </p>
                                    <div className="text-gray-700 md:mb-6 mb-3 text-xs md:text-sm bg-yellow-50 px-3 py-2 rounded-lg shadow-lg">
                                        <strong>
                                            In India, people care about how well their marriages work.
                                            Many things affect how well a marriage works, such as
                                            personality, closeness, love, unity, understanding,
                                            health, peace, children, gains, and growth.
                                        </strong>
                                        <p>
                                            How to Find Your Best Match with Pandit Ji on Call Online
                                            Horoscope Matching Services.: Online Horoscope Matching
                                            Services What is Horoscope Matching? When two people get
                                            married, their lives and the lives of their families
                                            change. This beautiful friendship will connect two souls
                                            forever. Everyone has been waiting for this new start
                                            since they reached an age where they felt ready to commit.
                                            Before a Hindu wedding, there are often many different
                                            traditions that happen. Some practices are done from a
                                            very young age. Before deciding to get their kids married,
                                            many families look at their complete birth charts for
                                            Match Making to see if their stars suit them.
                                        </p>
                                    </div>

                                    <div className="mb-4 flex flex-col items-center justify-between">
                                        <label className="block  text-sm md:text-base text-gray-700 font-semibold mb-2">
                                            Select Your Required Yearly Prediction
                                        </label>
                                        <div className="grid grid-cols-3 text-black gap-2 w-full">
                                            {[
                                                {
                                                    label: "Individual",
                                                    value: "individual",
                                                    srcc: "/ds-img/newmatchboy.png",
                                                },
                                                {
                                                    label: "Couple",
                                                    value: "couple",
                                                    srcc: "/ds-img/wedding-couple.png",
                                                },
                                            ].map(({ label, value, srcc }, index) => (
                                                <button
                                                    key={index}
                                                    type="button"
                                                    onClick={() => setSelectedMuhurta(value)}
                                                    className={`flex flex-col items-center gap-2 border p-2 rounded-lg ${selectedMuhurta === value
                                                        ? "border-amber-400 bg-yellow-100"
                                                        : "border-amber-200"
                                                        }`}
                                                >
                                                    <Image
                                                        src={srcc}
                                                        width={50}
                                                        height={70}
                                                        className="rounded-full w-10 h-10 object-fit"
                                                        alt="consultation option"
                                                        unoptimized
                                                    />
                                                    <h5 className="text-sm  text-center">{label}</h5>
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="bg-yellow-50 shadow-lg py-4 px-4 rounded-lg text-gray-800 space-y-2">
                                        <h2 className="md:text-base text-sm font-semibold flex items-center gap-2">
                                            Why Match Making Counselling is Essential :
                                        </h2>
                                        <ul className="list-disc list-inside space-y-2 text-xs md:text-sm">
                                            <li> Ease of access: Online Kundali Matching lets you compare horoscopes of possible partners without leaving your house.</li>
                                            <li>Correct reports: Our Free Match making services looks at a couple's birth charts to determine whether they are a good match.</li>
                                            <li>Insights into compatibility: Using the Online Horoscope Matching services report, it's possible to find out if two people are physically, emotionally, and intellectually compatible.
                                            </li>
                                            <li>
                                                If conflicts keep resurfacing without resolution, a
                                                counsellor can provide strategies for effective conflict
                                                management.
                                            </li>
                                            <li>
                                                Find problems with compatibility: Guna Milan can also raise problems that might arise in the future regarding how well two people get along.
                                            </li>
                                        </ul>
                                    </div>

                                    <div className="bg-yellow-50 shadow-lg py-4 px-4 rounded-lg text-gray-800 md:space-y-4 space-y-2">
                                        <h2 className="md:text-base text-sm font-semibold flex items-center gap-2">
                                            What You Will Receive:
                                        </h2>
                                        <ul className="list-disc list-inside space-y-2 text-xs md:text-sm">
                                            <li>
                                                Detailed Kundli (birth chart) analysis of both partners for compatibility
                                            </li>
                                            <li>
                                                Evaluation of Mangal Dosha, Nadi Dosha, and other critical factors
                                            </li>
                                            <li>
                                                Assessment of Guna Milan (Ashtakoota) score and its significance
                                            </li>
                                            <li>
                                                Insights into emotional, mental, and physical compatibility
                                            </li>
                                            <li>
                                                Personalized astrological remedies to enhance relationship harmony and marital success
                                            </li>
                                        </ul>
                                    </div>

                                    <div className="grid grid-cols-2 gap-5">
                                        <button
                                            onClick={handleNextClick}
                                            className=" flex items-center gap-2  next-cont mt-4  place-self-center bg-green-500 hover:bg-green-700 text-white font-semibold px-6 py-2 rounded-lg shadow"
                                        >    <IoCall className="text-2xl" />
                                            <span className="text-xs md:text-sm">
                                                Book your Audio <br /> consultation
                                            </span>

                                        </button>
                                        <button
                                            onClick={handleNextClick}
                                            className="flex items-center gap-2 next-cont mt-4  place-self-center bg-green-500 hover:bg-green-700 text-white font-semibold px-6 py-2 rounded-lg shadow"
                                        >   <IoVideocam className="text-2xl" />
                                            <span className="text-xs md:text-sm">
                                                Book your Video <br /> consultation
                                            </span>

                                        </button>
                                    </div>
                                </div>
                            </div>


                            <div className="p-4 bg-white text-black text-sm w-[90%] place-self-center shadow-lg ">
                                <h2 className="md:text-2xl text-base text-center font-semibold mb-2">
                                    Service Details
                                </h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-b text-sm md:text-sm pb-4 mb-4">
                                    <div className=" py-2 px-3 bg-yellow-50 rounded-lg">
                                        <div className="flex justify-between py-2 g">
                                            <span className="text-gray-600">Service Mode</span>
                                            <span className="font-semibold">Online</span>
                                        </div>
                                        <div className="flex justify-between py-2 ">
                                            <span className="text-gray-600">Service Location</span>
                                            <span className="font-semibold">Worldwide</span>
                                        </div>
                                    </div>
                                    <div className=" py-2 px-3 bg-yellow-50 rounded-lg">
                                        <div className="flex justify-between py-2 ">
                                            <span className="text-gray-600">Payment Mode</span>
                                            <span className="font-semibold">Online</span>
                                        </div>
                                        <div className="flex justify-between py-2 ">
                                            <span className="text-gray-600">Language</span>
                                            <span className="font-semibold">
                                                English, Hindi, Marathi
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <p className="text-gray-800 mb-1 md:text-base text-sm">
                                    We provide remedies and solutions for health related issues
                                    through astrology.
                                </p>
                                <p className="text-gray-800 mb-4 md:text-base text-sm">
                                    This can get complicated for those who have little or no knowledge of Vedic astrology. I will explain the rules
                                    to be observed for the best Kundli matching for various dosha like bhakoot milan in horoscope.
                                    Those not interested in astrological analogies may skip this section. However, explaining these points makes this site
                                    best marriage  site by date of birth.
                                </p>
                            </div>
                            <div className="max-w-5xl mx-auto px-4 py-10 text-gray-800 text-sm">
                                <h1 className="text-xl font-semibold mb-4">
                                    Astrological rules for the best Kundli matching :
                                </h1>
                                <p className="mb-4 text-gray-700">
                                    While astrology is not a substitute for medical advice or
                                    professional healthcare, some people believe that astrological
                                    insights can provide an additional layer of understanding and
                                    guidance. It’s important to note that the effectiveness of
                                    astrology in health matters is subjective and varies widely.
                                    Here we are discussing some of the health-related issues and
                                    problems where astrology is sometimes considered to offer
                                    insights.
                                </p>
                                <ul className="space-y-2 list-disc list-inside">
                                    <li>
                                        <span className="font-bold">
                                            Planetary compatibility in Horoscope matching:-
                                        </span>
                                        The planets are important to evaluate :

                                        1. The Ascendant lord and moon of both the horoscopes.

                                        2. 7th house Lord of both the horoscopes.

                                        3. Then to consider are Venus and Jupiter.

                                        4. We superimpose the horoscope of both marriage aspirants to evaluate the planets' position with respect to each other. Some positions, like 6/8 & 2/12, are not good planetary combinations for a marriage. In the same way, if there are intrinsically bad planets in any sensitive bhav, it is not considered good for horoscope matching.
                                    </li>
                                    <li>
                                        <span className="font-bold">
                                            Bhava compatibility in Horoscope matching :
                                        </span>
                                        Next is the Bhav Compatibility. For this, if Lagna of both the horoscopes is the same, it is considered good. If Lagna signs are trinal or Kendra to each other, it is considered a good match. Combinations other than these are not considered good for horoscope matching.
                                    </li>
                                    <li>
                                        <span className="font-bold">Navamsha compatibility in Horoscope matching for marriage :</span>
                                        The Navamsha compatibility check is a repetition of planetary & Bhav compatibility done in the Lagna, or ascendant chart explained above. Navamsha compatibility matching shows that the horoscopes have soul compatibility from the previous birth. This compatibility indicates horoscope matching for marriage as it shows the connection between both persons from the previous birth.
                                    </li>
                                    <li>
                                        <span className="font-bold">Mangal or Kuja compatibility in horoscope matching :</span>
                                        A check on the placement of planet Mars is important for getting marital bliss. It is recommended to get is checked by a competent astrologer as there are many misconceptions about Mangal Dosha. Under free horoscope matching check on the Mars-Dosha for yourself.
                                    </li>
                                    <li>
                                        <span className="font-bold"> Affliction to 2nd house :</span>
                                        2nd house is the Kutumb Sthana. It shows prosperity & parental lineage. Any affliction to 2nd house in either of the charts is not good for a happy married life. Therefore, an astrologer must not overlook this factor.
                                    </li>
                                    <li>
                                        <span className="font-bold">Affliction to 4th house :</span>
                                        4th house is the Sukh Sthana, i.e., the chances of suffering after marriage. An afflicted 4th house spoils happiness in marriage. Therefore, astrologers must ensure that there are no afflictions to the 4th house in either of the birth charts being matched for marriage.
                                    </li>
                                    <li>
                                        <span className="font-bold">Kalatra Bhav in marriage matching : </span>
                                        Kalantra bhav is the 7th house in the birth chart. The astrologer must check that there are no afflictions in the 7th house of either of the charts being matched for marriage.
                                    </li>
                                    <li>
                                        <span className="font-bold">Shaiya Sukh Sthana :</span>
                                        The 12th house in the horoscope examines a person's sexual pleasures. In the present times, with extended social exposures and compulsions, it is essential to check the legitimacy of sexual desires a person will have post-marital.
                                    </li>
                                    <li>
                                        <span className="font-bold">Trishamsa check-in charts matching for marriage :</span>
                                        This is the final step towards an online matching horoscope for marriage: a deep examination of D-30 called a Trishamsa check. This shows the female character and can reveal a few points like extramarital flings, Widow Yoga, Adultery, and the reputation of the female family with the marriages.
                                    </li>

                                </ul>
                            </div>
                        </div>
                    )}

                    {showAstroPage && (
                        <div className="astro-page w-full flex items-center justify-center place-self-center text-black">
                            <div className="flex flex-col gap-5 w-[80%] items-center justify-center place-self-center py-5">
                                <div className="flex flex-col w-full ">
                                    <h5 className="text-xl font-semibold py-2">
                                        Basic Details :
                                    </h5>
                                    <form className="space-y-4 grid grid-cols-2 ">
                                        <div className="flex flex-col items-start justify-between">
                                            <label className="block text-gray-700 font-semibold text-sm md:text-sm mb-1">
                                                Your Name <span className="text-red-500">*</span>
                                            </label>
                                            <input
                                                value={formData.namee}
                                                onChange={(e) =>
                                                    setFormData({ ...formData, namee: e.target.value })
                                                }
                                                type="text"
                                                placeholder="Write your good name"
                                                className="w-[70%] border border-gray-300 rounded-lg p-1 placeholder:text-gray-400 placeholder:text-sm"
                                                required
                                            />
                                        </div>

                                        <div className="flex flex-col items-start justify-between">
                                            <label className="block text-gray-700 font-semibold text-sm md:text-sm mb-1">
                                                Date of Birth <span className="text-red-500">*</span>
                                            </label>
                                            <input
                                                value={formData.dob}
                                                onChange={(e) =>
                                                    setFormData({ ...formData, dob: e.target.value })
                                                }
                                                type="date"
                                                className="text-sm text-black w-[70%] border border-gray-300 rounded-lg p-1"
                                                required
                                            />
                                        </div>

                                        <div className="flex flex-col items-start justify-between">
                                            <label className="block text-gray-700 font-semibold text-sm md:text-sm mb-1">
                                                Time of Birth <span className="text-red-500">*</span>
                                            </label>
                                            <input
                                                value={formData.tob}
                                                onChange={(e) =>
                                                    setFormData({ ...formData, tob: e.target.value })
                                                }
                                                type="time"
                                                className="w-[70%] border border-gray-300 rounded-lg p-1"
                                                required
                                            />
                                        </div>

                                        <div className="flex flex-col items-start ">
                                            <label className="block text-gray-700 font-semibold text-sm md:text-sm mb-1">
                                                Place of Birth <span className="text-red-500">*</span>
                                            </label>
                                            <input
                                                value={formData.pob}
                                                onChange={(e) =>
                                                    setFormData({ ...formData, pob: e.target.value })
                                                }
                                                type="text"
                                                placeholder="Write City/Town, State, Country of Birth"
                                                className="w-[70%] border border-gray-300 rounded-lg p-1 placeholder:text-gray-400 placeholder:text-sm"
                                                required
                                            />
                                        </div>

                                        <div className="flex flex-col  items-start ">
                                            <label className="block text-gray-700 font-semibold text-sm md:text-sm mb-1">
                                                Email Address <span className="text-red-500">*</span>
                                            </label>
                                            <input
                                                value={formData.mail}
                                                onChange={(e) =>
                                                    setFormData({ ...formData, mail: e.target.value })
                                                }
                                                type="email"
                                                placeholder="Enter your email address"
                                                className="placeholder:text-sm w-[70%] border border-gray-300  rounded-md p-1"
                                                required
                                            />
                                        </div>
                                        <div className="flex flex-col">
                                            <label className="block text-gray-700 font-semibold text-sm md:text-sm mb-1">
                                                Phone Number <span className="text-red-500">*</span>
                                            </label>
                                            <div className="flex">
                                                <select className="border border-gray-300  rounded-l-md p-1 text-sm bg-white">
                                                    <option value="+91">🇮🇳</option>
                                                </select>
                                                <input
                                                    value={formData.num}
                                                    onChange={(e) =>
                                                        setFormData({ ...formData, num: e.target.value })
                                                    }
                                                    type="text"
                                                    placeholder="081234 56789"
                                                    className=" placeholder:text-sm w-[70%] border border-gray-300  border-l-0 rounded-r-md p-1"
                                                    required
                                                />
                                            </div>
                                        </div>

                                        <div className="space-y-2 text-sm md:text-sm">
                                            <label className="block text-gray-700 font-semibold text-sm md:text-sm mb-1">
                                                Native Gender <span className="text-red-500">*</span>
                                            </label>
                                            <div className="flex flex-col gap-2">
                                                {["Male", "Female", "Others"].map((gender) => (
                                                    <label
                                                        key={gender}
                                                        className="flex items-center gap-2"
                                                    >
                                                        <input
                                                            value={formData.gender}
                                                            onChange={(e) =>
                                                                setFormData({
                                                                    ...formData,
                                                                    gender: e.target.value,
                                                                })
                                                            }
                                                            type="radio"
                                                            className="border  border-gray-300 form-checkbox  rounded"
                                                            required
                                                        />
                                                        {gender}
                                                    </label>
                                                ))}
                                            </div>
                                        </div>

                                        <div className="flex flex-col">
                                            <label className="block text-gray-700 font-semibold text-sm md:text-sm mb-1">
                                                Native Place Of Birth
                                                <span className="text-red-500">*</span>
                                            </label>
                                            <input
                                                value={formData.npb}
                                                onChange={(e) =>
                                                    setFormData({ ...formData, npb: e.target.value })
                                                }
                                                type="text"
                                                placeholder="Please fill your place of Birth"
                                                className="placeholder:text-sm w-[70%] border border-gray-300  rounded-md p-1"
                                                required
                                            />
                                        </div>
                                        <div className="flex flex-col">
                                            <label className="block text-gray-700 font-semibold text-sm md:text-sm mb-1">
                                                Native Current City
                                                <span className="text-red-500">*</span>
                                            </label>
                                            <input
                                                value={formData.ncc}
                                                onChange={(e) =>
                                                    setFormData({ ...formData, ncc: e.target.value })
                                                }
                                                type="text"
                                                placeholder="please fill current city"
                                                className="placeholder:text-sm w-[70%] border border-gray-300  rounded-md p-1"
                                                required
                                            />
                                        </div>

                                        <div className="flex flex-col text-sm md:text-sm">
                                            <label className="block text-gray-700 font-semibold text-sm md:text-sm mb-1">
                                                Your Detailed Concern
                                                <span className="text-red-500">*</span>
                                            </label>
                                            <textarea
                                                value={formData.txt}
                                                onChange={(e) =>
                                                    setFormData({ ...formData, txt: e.target.value })
                                                }
                                                rows="4"
                                                className=" placeholder:text-sm border border-gray-300  rounded-md p-1"
                                                placeholder="Enter your text here....."
                                            ></textarea>
                                        </div>
                                    </form>
                                </div>
                                <div className="flex flex-col">
                                    <h5 className="text-xl text-black py-3 text-center font-semibold">
                                        Select Best Astrologers for Muhurata Consultation
                                    </h5>
                                    <div className="grid grid-cols-4 gap-3">
                                        {[1, 2, 3, 4].map((_, i) => (
                                            <div
                                                key={i}
                                                className="border border-purple-200 flex items-center gap-3 py-2 px-4 rounded-lg"
                                            >
                                                <Image
                                                    src="/ds-img/anvi.svg"
                                                    width={80}
                                                    height={80}
                                                    unoptimized
                                                    alt="astrologer image"
                                                    className="rounded-full"
                                                />
                                                <div className="astro-name-exp flex flex-col items-center gap-1">
                                                    <h2 className="sm:mt-1 text-sm sm:text-base font-bold text-black">
                                                        Tarot Anvi
                                                    </h2>
                                                    <span className="flex flex-wrap justify-center items-center gap-1">
                                                        <p className="text-[10px] md:text-xs text-yellow-300 bg-[#0000087d] rounded-lg py-1 px-2 w-fit">
                                                            Exp: 10+ Yrs
                                                        </p>
                                                        <span className="text-[10px] md:text-xs text-yellow-300 flex gap-1 bg-[#0000088e] p-1 rounded-lg">
                                                            1000 <h6>Orders</h6>
                                                        </span>
                                                    </span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="flex justify-between items-center pt-4 border-t text-sm md:text-sm place-self-end gap-10">
                                    <button
                                        onClick={handleGoBack}
                                        className="text-blue-800 font-semibold flex items-center gap-1 hover:underline"
                                    >
                                        ← Go Back
                                    </button>
                                    <button
                                        onClick={handleNextToSummary}
                                        className="bg-green-600 text-white px-6 py-2 rounded-md font-semibold hover:bg-green-900 flex items-center gap-1"
                                    >
                                        Next: <span className="font-bold">Summary</span> →
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
