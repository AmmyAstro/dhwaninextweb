'use client';
import { useState } from 'react';
import Image from 'next/image';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import { IoCall, IoVideocam } from "react-icons/io5";
import Sumout from './Sumout';
import Astrolo from '../Consultations/Concompo/Astrolog';
import Forminp from '../Consultations/Concompo/Forminp';
import CustomButton from '@/components/Custom/CustomButton';

export default function Healthcon() {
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
    const [showConsultPage, setShowConsultPage] = useState(true); // New state for consult page
    const [showAstroPage, setShowAstroPage] = useState(false);
    const [showSumoutPage, setShowSumoutPage] = useState(false); // Fixed typo in state name
    const [selectedMuhurta, setSelectedMuhurta] = useState('');

    const router = useRouter();

    const handleContinue = () => {
        setShowPopup(false);
    };

    const handleNextClick = () => {

        setShowConsultPage(false);
        setShowAstroPage(true);
        setShowSumoutPage(false);
    };

    const handleNextToSummary = () => {
        setShowConsultPage(false);
        setShowAstroPage(false);
        setShowSumoutPage(true);
    };

    const handleGoBack = () => {
        setShowConsultPage(true);
        setShowAstroPage(false);
        setShowSumoutPage(false);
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
                        <button aria-label="Continue to Health Consultation"
                            onClick={handleContinue}
                            className="mt-4 bg-green-600 hover:bg-green-700 text-white font-semibold px-3 text-sm md:px-6 py-2 rounded-lg shadow"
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
                    {showConsultPage && (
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
                                        <CustomButton aria-label="Book your Audio consultation"
                                            onClick={handleNextClick}
                                            className=" flex items-center gap-2  next-cont mt-4  place-self-center
                                             bg-green-500 hover:bg-green-700 text-white font-semibold px-6 py-2 rounded-lg shadow"
                                        >
                                            <IoCall className="text-2xl" />
                                            <span className="text-xs md:text-sm">
                                                Book your Audio <br /> consultation
                                            </span>
                                        </CustomButton>
                                        <CustomButton aria-label="Book your Video consultation"
                                            onClick={handleNextClick}
                                            className="flex items-center gap-2 next-cont mt-4  place-self-center bg-green-500
                                             hover:bg-green-700 text-white font-semibold px-6 py-2 rounded-lg shadow"
                                        >
                                            <IoVideocam className="text-2xl" />
                                            <span className="text-xs md:text-sm">
                                                Book your Video <br /> consultation
                                            </span>
                                        </CustomButton>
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
                                            Physical Health Concerns :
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
                        <div className="astro-page w-full flex  items-center justify-center place-self-center text-black">
                            <div className="flex flex-col gap-5 w-[80%] items-center justify-center place-self-center py-5">
                                <Astrolo />

                                <Forminp />

                                <div className="flex justify-between items-center pt-4 border-t text-sm md:text-sm place-self-end gap-10">
                                    <CustomButton aria-label="Go Back" variant={"red"} onClick={handleGoBack} className="text-blue-800 font-semibold flex items-center gap-1 hover:underline">
                                        ← Go Back
                                    </CustomButton>
                                    <CustomButton aria-label="Next to Summary" variant={"green"} onClick={handleNextToSummary} className="px-2 py-2 text-xl">
                                        Next: <span className="font-bold">Summary</span> →
                                    </CustomButton>

                                </div>
                            </div>

                        </div>
                    )}
                    {showSumoutPage && (
                        <Sumout />
                    )}
                </div>
            </div>
        </div>
    );
}
