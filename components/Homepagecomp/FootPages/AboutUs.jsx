"use client";
import Image from "next/image";
export default function AboutP() {

    return (
        <div className="w-full flex flex-col items-center">
            <section className="horo-icons-zod relative w-full mx-auto py-5 mt-[6px] h-[9rem] sm:py-5 px-4 rounded-b-xl  overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                    <div
                        className="w-3/3 h-full bg-cover  bg-center"
                        style={{ backgroundImage: "url('/ds-img/mnew.jpg')" }}
                    ></div>
                </div>

                <div className="relative service-horocope flex flex-col justify-center">
                    <div className=" flex flex-col  justify-center  bg-[#000000c0] px-15 py-5 w-[50%] place-self-center rounded-xl">
                        <span className="text-2xl text-white font-bold place-self-center">About Us</span>
                        <h1 className="text-[#efd335] text-base sm:text-xl  text-center font-semibold">
                            • Unlock Your Destiny With Dhwani Astro •
                        </h1>
                    </div>
                </div>

            </section>
          
            <div className="max-w-7xl place-self-center text-black py-5">
                <div className="flex flex-col items-center  gap-5">
                    <div className="abp">
                        <p className="text-base text-center">Dhwani Astro is India's most renowned astrology consultancy company. We're an online marketplace for
                            astrology and related counselling services. As an increasing number of millennials turn to psychic and spiritual
                            answers to fulfil their mental health issues, we've expanded our focus on providing them with industry experience
                            with legitimate service providers. In the meantime, our teams are working on different modalities in Reiki Healing,
                            Vedic Practices, Meditation. We have created our own site for you to communicate with an online astrologer, Dhwani
                            Astro, in order to address any of the questions that the seeker may have. Numerology, Palmistry, Tarot Reading,
                            Chinese Astrology, Horary, Reiki Healing, Vastu, Vedic Astrology, KP System, and Feng Shui are among the disciplines
                            represented on our panel of experts. You can contact our astrologers for online readings for any reading in the given
                            fields of astrology. Our goal is for you to be able to communicate with the astrologer both live and online.
                            To receive a quick astrology consultation, simply log in, recharge your wallet, and connect with live astrologers.
                            It includes a list of the best astrologers in India who specialise in various aspects of astrology. This is the
                            place to go if you want to learn about astrology or see an authentic and professional online astrologer.</p>
                    </div>

                    <div className="max-w-6xl mx-auto p-4 md:p-4">
                        <div className="backdrop-blur-md bg-white/30 border border-white/20 shadow-lg rounded-xl flex flex-col md:flex-row items-center gap-6 p-6 md:p-10 neumorphism-card">
                            <div className="flex-shrink-0">
                                <div className="w-60 h-60 rounded-full overflow-hidden shadow-xl border-4 border-white bg-white">
                                    <Image
                                        src="/prblm/gajanand.jpeg"
                                        alt="Pandit Gajanand Dixit"
                                        width={208}
                                        height={208}
                                        className="object-cover w-full h-full"
                                    />
                                </div>
                            </div>


                            <div className="text-center md:text-left text-gray-800">
                                <h2 className="text-2xl md:text-3xl font-semibold text-purple-900  capitalize">
                                    DAIVAGYA SHIROMANI PANDIT GAJANAND DIXIT
                                </h2>
                                <h3 className="font-semibold text-lg text-gray-700 italic mt-1">Mentor</h3>
                                <p className="mt-4 text-sm md:text-sm leading-relaxed text-gray-700">
                                    A renowned Vedic Astrologer, Scholar & Life Coach having experience of more than 35+ years in the Field of Vedic Astrology.
                                    <br />
                                    He opted the path of Vedic Culture and Sciences to enshrine the roots of wisdom, spirituality, dharma, self awareness and Devotion. He does In-depth evaluation of Horoscopes concerning to extensive Influential & Acclaimed Personalities all across the globe including Royal Families, Celebrities, Sportspersons, Industrialists, Highest Ranking Government (Bureaucrats) & Military Officials, Top Notch Businessmen, and Politicians.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="max-w-6xl mx-auto p-4 md:p-4">
                        <div className="backdrop-blur-md bg-white/30 border border-white/20 shadow-lg rounded-xl flex flex-col md:flex-row items-center gap-6 p-4 md:p-6 neumorphism-card">
                            <div className="flex-shrink-0">
                                <div className="w-60 h-auto rounded-lg overflow-hidden shadow-xl border-4 border-white bg-white">
                                    <Image
                                        src="/prblm/dhwani-jain.jpg"
                                        alt="         Dhwani Jain"
                                        width={208}
                                        height={208}
                                        className=" bg-center object-cover w-full h-full "
                                    />
                                </div>
                            </div>


                            <div className="text-center md:text-left text-gray-800">
                                <h2 className="text-2xl md:text-3xl font-semibold text-purple-900  capitalize">
                                    Dhwani Jain
                                </h2>
                                <h3 className="font-semibold text-lg text-gray-700 italic mt-1">Founder</h3>
                                <p className="mt-4 text-sm md:text-sm leading-relaxed text-gray-700">
                                    A Legal consultant by profession, Mrs Dhwani found her path into spirituality 12 years ago, when she met her guru. And it was under his guidance and blessings, she discovered the real meaning of life.
                                    <br />
                                    Her journey started with meditation, but little did she know that it would lead her to a new world of spirituality and cosmic healing. Breaking the boundaries of border, she started consulting vastu, astrology, tarot reading, and healing online. Her strong desire to reach as many as she could, lead to the start of our digital platform Dhwani Astro.
                                    <br />
                                    Passionate to provide skilled and holistic guidance to everyone in need, Dhwani jain along with the team of expert are here to guide you.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}  