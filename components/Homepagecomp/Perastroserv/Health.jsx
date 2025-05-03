"use client";
import { useState } from "react";
import Image from "next/image";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { IoCall, IoVideocam } from "react-icons/io5";
import Link from "next/link";

export default function Health() {
    const planets = [
        {
            icon: "🌞",
            name: "Sun",
            diseases: ["Fever", "high body temperature", "heart failure"],
        },
        {
            icon: "🌙",
            name: "Moon",
            diseases: ["Insomnia", "disturbed sleep", "cough/cold", "jaundice"],
        },
        {
            icon: "🔥",
            name: "Mars",
            diseases: ["Accidents", "ulcers", "bone marrow deficiency"],
        },
        {
            icon: "🌿",
            name: "Mercury",
            diseases: ["Nervous breakdown", "throat cancer", "infertility"],
        },
        {
            icon: "🥭",
            name: "Jupiter",
            diseases: ["Gall bladder issues", "kidney disorders", "obesity"],
        },
        {
            icon: "💖",
            name: "Venus",
            diseases: ["Urinary disorders", "diabetes", "erectile dysfunction"],
        },
        {
            icon: "🧬",
            name: "Saturn",
            diseases: ["Joint pains", "fatigue", "paralysis"],
        },
        {
            icon: "🪲",
            name: "Rahu & Ketu",
            diseases: ["Psychological issues", "mystery illnesses"],
        },
    ];
    const zodiacHealthIssues = [
        { sign: "Aries", issue: "Head, brain disorders" },
        { sign: "Taurus", issue: "Neck, throat, teeth problems" },
        { sign: "Gemini", issue: "Ears, arms, airways" },
        { sign: "Cancer", issue: "Heart & blood-related issues" },
        { sign: "Leo", issue: "Stomach ailments" },
        { sign: "Virgo", issue: "Digestive issues" },
        { sign: "Libra", issue: "Diabetes, urinary disorders" },
        { sign: "Scorpio", issue: "Sexual disorders" },
        { sign: "Sagittarius", issue: "Blood infections" },
        { sign: "Capricorn", issue: "Psychological disorders" },
        { sign: "Pisces", issue: "Skin diseases, allergies" },
    ];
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
                                src="/ds-img/Medical.jpg"
                                alt="Shubh Muhurat Consultation"
                                width={100}
                                height={100}
                                unoptimized
                                className="w-[8rem] rounded-lg h-[8rem]"
                            />
                            <div className="flex flex-col gap-2 text-black text-sm items-start">
                                <span className="flex flex-col md:flex-row justify-between items-start w-full">
                                    <h5 className="text-sm md:text-base font-semibold">
                                        Health Consultation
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
                                    Gain insights into your health through astrological analysis
                                    of your birth chart. Understand potential health challenges
                                    and receive personalized remedies rooted in Vedic principles.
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
                                        src="/ds-img/Medical.jpg"
                                        alt="Shubh Muhurat Consultation"
                                        width={100}
                                        height={100}
                                        unoptimized
                                        className="w-[25rem] rounded-lg md:h-[25rem] h-[16rem]"
                                    />
                                </div>

                                <div className="md:w-1/2 w-full md:h-screen overflow-y-scroll p-4 md:p-6 right-det">
                                    <h1 className="md:text-2xl text-xl font-bold text-gray-800 mb-2">
                                        Health Consultation
                                    </h1>
                                    <p className="md:text-xl text-base font-semibold text-gray-700 mb-2">
                                        ₹2,511.00 – ₹4,111.00
                                    </p>
                                    <div className="text-gray-700 md:mb-6 mb-3 text-xs md:text-sm bg-yellow-50 px-3 py-2 rounded-lg shadow-lg">
                                        <strong>
                                            We provide remedies and solutions for health related
                                            issues through astrology.
                                        </strong>
                                        <p>
                                            A qualified Medical practitioner, with a deep knowledge of
                                            Astrology can practice Medical Astrology to benefit
                                            humanity with Vedic and Medical Science.
                                        </p>
                                    </div>

                                    <div className="bg-yellow-50 shadow-lg py-4 px-4 rounded-lg text-gray-800 space-y-2">
                                        <h2 className="text-sm md:text-base font-semibold flex items-center gap-2">
                                            Why you need Medical astrology consultation:
                                        </h2>
                                        <ul className="list-disc list-inside space-y-2 text-xs md:text-sm">
                                            <li>
                                                You have multiple diseases all troubling you at the same
                                                time.
                                            </li>
                                            <li>
                                                You have been to multiple specialists and still, your
                                                disease cannot be diagnosed.
                                            </li>
                                            <li>
                                                You suffer from a lack of mental or emotional strength.
                                            </li>
                                            <li>You are susceptible to catching diseases quickly.</li>
                                            <li>
                                                You frequently fall sick and want to improve your
                                                immunity.
                                            </li>
                                            <li>
                                                You have limited resources and need to choose the most
                                                optimal option to cure the disease.
                                            </li>
                                        </ul>
                                    </div>

                                    <div className="grid grid-cols-2 gap-5">
                                        <button
                                            onClick={handleNextClick}
                                            className=" flex items-center gap-2  next-cont mt-4  place-self-center
                                             bg-green-500 hover:bg-green-700 text-white font-semibold px-6 py-2 rounded-lg shadow"
                                        >
                                            <IoCall className="text-2xl" />
                                            <span className="text-xs md:text-sm">
                                                Book your Audio <br /> consultation
                                            </span>
                                        </button>
                                        <button
                                            onClick={handleNextClick}
                                            className="flex items-center gap-2 next-cont mt-4  place-self-center bg-green-500
                                             hover:bg-green-700 text-white font-semibold px-6 py-2 rounded-lg shadow"
                                        >
                                            <IoVideocam className="text-2xl" />
                                            <span className="text-xs md:text-sm">
                                                Book your Video <br /> consultation
                                            </span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                            <div className="p-4 bg-white text-black text-sm w-[90%] place-self-center shadow-lg ">
                                <h2 className="md:text-2xl text-base font-semibold mb-2">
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
                                    A qualified Medical practitioner, with a deep knowledge of
                                    Astrology can practice Medical Astrology to benefit humanity
                                    with Vedic and Medical Science.
                                </p>
                            </div>

                            <div className="grid md:grid-cols-2 justify-between">
                                <div className="max-w-3xl mx-auto p-2 text-black text-sm">
                                    <h2 className="md:text-xl text-base font-bold mb-2">
                                        Planets And Their Related Diseases
                                    </h2>
                                    <div className="space-y-3">
                                        {planets.map((planet) => (
                                            <div
                                                key={planet.name}
                                                className="flex justify-between items-start"
                                            >
                                                <h3 className="text-sm font-bold flex items-center">
                                                    <span className="text-xl ">{planet.icon}</span>
                                                    {planet.name}
                                                </h3>
                                                <ul className=" list-inside ml-2 mt-1 text-gray-700  items-center s">
                                                    {planet.diseases.map((disease, index) => (
                                                        <li
                                                            key={index}
                                                            className="ul-li text-sm font-semibold text-end"
                                                        >
                                                            {disease}
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div className="max-w-2xl mx-auto p-2 text-black text-sm">
                                    <h2 className="md:text-xl text-base  font-bold text-center  m-2">
                                        ASTROLOGICAL SIGNS & THEIR ASSOCIATED HEALTH ISSUES
                                    </h2>
                                    <ul className="list-disc list-inside space-y-2 text-gray-800">
                                        {zodiacHealthIssues.map(({ sign, issue }) => (
                                            <li key={sign}>
                                                <span className="font-bold">{sign}</span> – {issue}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                            <div className="max-w-5xl mx-auto px-4 md:py-10 py-5 text-gray-800 text-sm">
                                <h1 className="md:text-xl text-base font-semibold mb-4">
                                    Astrology is often considered by some individuals as a means
                                    of gaining insights into various aspects of life, including
                                    health.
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
                                            Physical Health Concerns :{" "}
                                        </span>
                                        Individuals seeking astrological insights about their
                                        physical health often consult astrologers to understand
                                        their astrological chart’s indications related to overall
                                        health and potential vulnerabilities. This might include
                                        insights into possible areas of the body that could be more
                                        susceptible to health issues.
                                    </li>
                                    <li>
                                        <span className="font-bold">Chronic Illness : </span>People
                                        dealing with chronic health conditions might turn to
                                        astrology to gain insights into the potential long-term
                                        impact of their health challenges. Astrologers may analyze
                                        the positions of planets in the birth chart to offer
                                        perspectives on the course of the illness, management
                                        strategies, and potential periods of relief.
                                    </li>
                                    <li>
                                        <span className="font-bold">Mental Health Issues :</span>
                                        Astrology enthusiasts might consult astrologers to explore
                                        potential correlations between planetary placements and
                                        mental health tendencies. While astrology is not a
                                        substitute for professional mental health support, some
                                        individuals believe that understanding astrological
                                        influences could provide additional insights into their
                                        emotional well-being.
                                    </li>
                                    <li>
                                        <span className="font-bold">Stress and Anxiety :</span>
                                        Those experiencing stress and anxiety might seek
                                        astrological insights to understand periods when they might
                                        be more susceptible to these issues. Astrologers could
                                        suggest favorable times for relaxation, stress management
                                        practices, and self-care routines based on planetary
                                        transits.
                                    </li>
                                    <li>
                                        <span className="font-bold">Depression :</span>
                                        Astrology could be consulted to gain insights into potential
                                        triggers for depressive episodes. Astrologers might analyze
                                        the positions of specific planets, such as Saturn, which can
                                        have a reputation for influencing mood and emotional states.
                                    </li>
                                    <li>
                                        <span className="font-bold">Digestive Disorders :</span>
                                        Astrology enthusiasts might seek astrological insights into
                                        potential digestive issues based on their birth chart’s
                                        indications. Astrologers could offer advice on dietary
                                        choices, timing of meals, and remedies to support digestive
                                        health.
                                    </li>
                                    <li>
                                        <span className="font-bold">Immune System Health : </span>
                                        Individuals interested in understanding their immune
                                        system’s strength might consult astrologers for insights
                                        into planetary influences on their immune function.
                                        Astrologers might provide suggestions for maintaining a
                                        balanced lifestyle that supports overall immunity.
                                    </li>
                                    <li>
                                        <span className="font-bold">Hormonal Imbalances :</span>
                                        Some individuals might turn to astrology to gain insights
                                        into potential hormonal imbalances based on their birth
                                        chart. Astrologers could provide suggestions for lifestyle
                                        adjustments and remedies to support hormonal harmony.
                                    </li>
                                    <li>
                                        <span className="font-bold">
                                            Vitamin and Mineral Deficiencies :
                                        </span>
                                        Astrology enthusiasts might inquire about astrological
                                        remedies for addressing potential vitamin and mineral
                                        deficiencies. Astrologers might consider planetary positions
                                        to suggest dietary adjustments and supplements.
                                    </li>
                                    <li>
                                        <span className="font-bold">Alternative Healing :</span>
                                        Astrology could provide insights into suitable alternative
                                        healing modalities based on an individual’s astrological
                                        chart. Astrologers might consider planetary influences to
                                        suggest complementary therapies aligned with the
                                        individual’s energy.
                                    </li>
                                    <li>
                                        <span className="font-bold">Respiratory Health :</span>
                                        Astrology could be consulted for insights into respiratory
                                        health issues, such as asthma or allergies. By considering
                                        astrological factors, individuals might gain insights into
                                        periods when their respiratory system might be more
                                        vulnerable.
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
                                                Native Place Of Birth{" "}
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
                                                Native Current City{" "}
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
                                                Your Detailed Concern{" "}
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
