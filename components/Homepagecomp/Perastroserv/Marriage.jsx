"use client";
import { useState } from "react";
import Image from "next/image";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { IoCall, IoVideocam } from "react-icons/io5";
import Link from "next/link";

export default function Marriage() {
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
                src="/ds-img/marriage.webp"
                alt="Marriage Consultation"
                width={100}
                height={100}
                unoptimized
                className="w-[8rem] rounded-lg h-[8rem]"
              />
              <div className="flex flex-col gap-2 text-black text-sm items-start">
                <span className="flex flex-col md:flex-row justify-between items-center w-full">
                  <h5 className="text-sm md:text-base font-semibold">
                    Marriage & Relationship Consultation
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
                  Get personalized guidance on your marriage and relationships
                  through Vedic astrology. Understand compatibility, resolve
                  conflicts, and find clarity for a harmonious partnership.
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
        className={`bg-yellow-50 min-h-screen flex items-start justify-center  p-4 md:p-6w-full ${showPopup ? "blur-sm pointer-events-none" : ""
          }`}
      >
        <div className="bg-white shadow-lg rounded-lg flex flex-col w-full max-w-6xl overflow-hidden">
          {!showAstroPage && (
            <div className="flex flex-col gap-4">
              <div className="consult-page relative flex flex-col md:flex-row w-full md:h-screen md:overflow-hidden">
                <div className="md:w-1/2 w-full p-4 md:p-6 flex items-start justify-center sticky top-0 left-0 md:h-screen bg-white z-10">
                  <Image
                    src="/ds-img/marriage.webp"
                    alt="Marriage Consultation"
                    width={100}
                    height={100}
                    unoptimized
                    className="w-[25rem] rounded-lg md:h-[25rem] h-[16rem]"
                  />
                </div>

                <div className="md:w-1/2 w-full md:h-screen overflow-y-scroll p-4 md:p-6 right-det">
                  <h1 className="md:text-2xl text-xl font-bold text-gray-800 mb-2">
                    Marriage & Relationship Consultation
                  </h1>
                  <p className="md:text-xl text-base font-semibold text-gray-700 mb-2">
                    ₹2,511.00 – ₹4,111.00
                  </p>
                  <div className="text-gray-700 md:mb-6 mb-3 text-xs md:text-sm bg-yellow-50 px-3 py-2 rounded-lg shadow-lg">
                    <strong>
                      Marriage counseling plays a crucial role in improving
                      relationship quality by tackling issues like communication
                      breakdowns, trust issues, and couple conflicts.
                    </strong>
                    <p>
                      Utilizing proven techniques and astrological tailored
                      methods, they assist couples in understanding each other's
                      viewpoints, building empathy, and reconnecting. Whether
                      addressing specific problems or seeking to enhance your
                      relationship, consulting a marriage counselor can be a
                      pivotal step toward a more joyful and satisfying
                      partnership.
                    </p>
                  </div>

                  <div className="mb-4 flex flex-col items-center justify-between">
                    <label className="block text-gray-700 font-semibold mb-2">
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
                    <h2 className="text-sm md:text-base font-semibold flex items-center gap-2">
                      Why Marriage Counselling is Essential :
                    </h2>
                    <ul className="list-disc list-inside space-y-2 text-xs md:text-sm">
                      <li> Enhanced Communicatio</li>
                      <li>Strengthening Emotional Bonds</li>
                      <li>
                        Rebuilding trust after infidelity is challenging but
                        possible with professional help.
                      </li>
                      <li>
                        If conflicts keep resurfacing without resolution, a
                        counsellor can provide strategies for effective conflict
                        management.
                      </li>
                      <li>
                        When emotional disconnection occurs, counselling can
                        help rebuild intimacy and understanding.
                      </li>
                    </ul>
                  </div>

                  <div className="bg-yellow-50 shadow-lg py-4 px-4 rounded-lg text-gray-800 md:space-y-4 space-y-2">
                    <h2 className="md:text-base text-sm font-semibold flex items-center gap-2">
                      What You Will Receive:
                    </h2>
                    <ul className="list-disc list-inside space-y-2 text-xs md:text-sm">
                      <li>
                        A detailed analysis done by me of your horoscope
                        oriented towards your marriage/relationship prospects,
                      </li>
                      <li>
                        A detailed report (i.e. your complete Kundali/horoscope)
                        containing all your charts, dashas and other basic
                        details.
                      </li>
                      <li>
                        Compatibility insights with your current or potential
                        partner
                      </li>
                      <li>
                        Predictions regarding timing of marriage or relationship
                        developments
                      </li>
                      <li>
                        Remedies and guidance to improve harmony and resolve
                        conflicts
                      </li>
                    </ul>
                  </div>

                  <div className="grid grid-cols-2 gap-5">
                    <button
                      onClick={handleNextClick}
                      className=" flex items-center gap-2  next-cont mt-4  place-self-center bg-green-500 hover:bg-green-700 text-white font-semibold px-6 py-2 rounded-lg shadow"
                    >   <IoCall className="text-2xl" />
                      <span className="text-xs md:text-sm">
                        Book your Audio <br /> consultation
                      </span>

                    </button>
                    <button
                      onClick={handleNextClick}
                      className="flex items-center gap-2 next-cont mt-4  place-self-center bg-green-500 hover:bg-green-700 text-white font-semibold px-6 py-2 rounded-lg shadow"
                    >     <IoVideocam className="text-2xl" />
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
                  A qualified Medical practitioner, with a deep knowledge of
                  Astrology can practice Medical Astrology to benefit humanity
                  with Vedic and Medical Science.
                </p>
              </div>
              <div className="max-w-5xl mx-auto px-4 py-10 text-gray-800 text-sm">
                <h1 className="text-xl font-semibold mb-4">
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
                    <span className="font-bold">
                      Coping with Separation and Divorce :
                    </span>
                    Astrology can reveal planetary influences behind separation
                    and guide you through emotional healing. Get clarity on
                    karmic patterns and future relationship prospects.
                  </li>
                  <li>
                    <span className="font-bold">Affairs & Betrayals :</span>
                    Understand the astrological triggers of infidelity and
                    betrayal. Discover the deeper lessons and planetary reasons
                    influencing trust issues in your chart.
                  </li>
                  <li>
                    <span className="font-bold">Infidelity :</span>
                    Analyze the alignment of Venus, Mars, and the 7th house to
                    explore tendencies toward infidelity. Receive remedies and
                    advice to restore trust and commitment.
                  </li>
                  <li>
                    <span className="font-bold">Compatibility issues :</span>
                    Astrology can assess the compatibility between two
                    individuals based on their birth charts. It can help
                    identify potential challenges and areas of harmony, offering
                    guidance on building a stronger foundation for the
                    relationship.
                  </li>
                  <li>
                    <span className="font-bold">Behavioural Issues :</span>
                    Discover how planetary positions affect temperament and
                    behavior in relationships. Get remedies to manage
                    impulsiveness, mood swings, or emotional imbalance.
                  </li>
                  <li>
                    <span className="font-bold">Parenting : </span>
                    Understand your parenting style and compatibility with your
                    child through your birth chart. Astrology offers guidance
                    for nurturing a healthier parent-child bond.
                  </li>
                  <li>
                    <span className="font-bold">Anger Management :</span>
                    Mars and other fiery influences can cause anger or
                    irritability. Learn to channel these energies constructively
                    and practice remedies for inner calm.
                  </li>
                  <li>
                    <span className="font-bold">Emotional Disturbance :</span>
                    Identify planetary causes behind emotional turbulence. Get
                    support through astrological counseling and recommended
                    practices for mental peace.
                  </li>
                  <li>
                    <span className="font-bold">
                      Intimacy and sexual compatibility :
                    </span>
                    Astrology can offer insights into the sexual and sensual
                    preferences of individuals, helping couples understand each
                    other’s desires and preferences. It can guide partners in
                    fostering a fulfilling and intimate connection.
                  </li>
                  <li>
                    <span className="font-bold">Peer Relationships :</span>
                    Analyze the 11th house and other placements to understand
                    your social life. Astrology can help you improve
                    communication and foster more meaningful friendships.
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
