"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { useRouter } from "next/navigation";

import {
  FaStarHalfAlt,
  FaUserPlus,
  FaMoneyBillAlt,
  FaGrinStars,
  FaLanguage,
} from "react-icons/fa";
import { MdOutlineGroups } from "react-icons/md";

import { Navigation, Pagination, Autoplay } from "swiper/modules";
import CustomButton from "./Custom/CustomButton";
import { useDispatch, useSelector } from "react-redux";
import { fetchAstrologers } from "../app/redux/reducer/astrologer/astrlogerSlice";

import { useEffect, useState, useContext } from "react";

import { AlertLoading, AstrologerPrice } from "@/app/common";
import SocketContext from "@/app/context/socketContext";
import { useLanguage } from "../app/context/LangContext";
import useScrollZoom from "@/Hooks/scrollZoom";

export default function Astronewcard() {
  const { messages: t } = useLanguage();

  useScrollZoom(".setup-wrap");
  // useEffect(() => {
  //   const blogWrappers = document.querySelectorAll(".setup-wrap");
  //   const observer = new IntersectionObserver(
  //     (entries) => {
  //       entries.forEach((entry) => {
  //         if (entry.isIntersecting) {
  //           entry.target.classList.add("in-view");
  //         } else {
  //           entry.target.classList.remove("in-view");
  //         }
  //       });
  //     },
  //     { threshold: 0.5 }
  //   );

  //   blogWrappers.forEach((wrapper) => {
  //     observer.observe(wrapper);
  //   });

  //   return () => {
  //     blogWrappers.forEach((wrapper) => {
  //       observer.unobserve(wrapper);
  //     });
  //   };
  // }, []);

  const dispatch = useDispatch();
  const router = useRouter();
  const [alert, setAlert] = useState(false);
  const { data = [], loading } = useSelector(
    (state) => state.astrologerReducer
  );

  const socket = useContext(SocketContext);

  const [astroId, setAstroId] = useState(0);
  const [busyAstros, setBusyAstros] = useState([]);

  const astrologerlist = Array.isArray(data?.sortedAstrologers)
    ? data?.sortedAstrologers.filter((item) => item.availability === 1)
    : Array.isArray(data?.astrologers)
      ? data.astrologers.filter((item) => item.availability === 1)
      : [];







  const chatredirect = (astroid) => {
    setAlert(true);
    setTimeout(() => {
      setAlert(false);
      router.push(`/chatrequest/${astroid}`);
    }, 1000);
  };

  const callredirect = (astroid) => {
    setAlert(true);
    setTimeout(() => {
      setAlert(false);
      router.push(`/callrequest/${astroid}`);
    }, 1000);
  };

  useEffect(() => {
    dispatch(fetchAstrologers({ page: 1, limit: 6 }));
  }, [dispatch]);

  useEffect(() => {
    if (!socket) {
      console.log("socket not available");
      return;
    }

    socket.on("astrologer_request_busy", (data) => {
      setBusyAstros((prev) => {
        const id = parseInt(data.astro_id);
        if (!prev.includes(id)) {
          return [...prev, id];
        }
        return prev;
      });
    });

    const handleFree = (data) => {
      const id = parseInt(data.astro_id);
      setBusyAstros((prev) => {
        if (!prev.includes(id)) {
          return prev;
        }
        return prev.filter((astroId) => astroId !== id);
      });
    };

    socket.on("astrologerfree", handleFree);

    return () => {
      socket.off("astrologer_request_busy");
      socket.off("astrologerfree", handleFree);
    };
  }, [socket]);

  const astrologeroffline = () => {
    toast.error(
      "Astrologer selected by you is offline now so please choose another astrologer."
    );
  };

  return (
    <section className="flex-col items-center self-center w-full sm:max-w-7xl">
      <div className="flex flex-col items-center justify-center rounded-full px-4 sm:py-4 py-0 sm:max-w-7xl">
        <h1 className=" text-[#2f1254] text-md sm:text-xl lg:text-2xl  py-3 text-center font-semibold">
          <span dangerouslySetInnerHTML={{ __html: t?.consult?.heading || "Consult with our Top Premium Astrologers" }} />
        </h1>
        <div className="setup-wrap w-full">
          <div className="relative rounded-xl md:rounded-full z-10 grid items-start justify-center w-full grid-cols-4 gap-1 py-2 mt-3 shadow-lg user-sign-up sm:grid-cols-4 lg:grid-cols-4 sm:gap-6">
            <div className="flex flex-col items-center justify-center gap-2 p-1 text-center service-card-sign rounded-xl sm:p-3">
              <FaUserPlus className="icreact bg-violet-400 " />
              <h3 className="text-[10px] sm:text-xs text-[#2f1254] sm:font-semibold">
                <span dangerouslySetInnerHTML={{ __html: t?.consult?.tag1 || "Sign Up with <br /> <strong>Dhwani Astro</strong>" }} />
              </h3>
            </div>

            <div className="flex flex-col items-center justify-center gap-2 p-1 text-center service-card-sign rounded-xl sm:p-3">
              <FaMoneyBillAlt className="icreact bg-purple-300 text-[#000" />
              <h3 className="text-[10px] sm:text-xs text-[#2f1254] sm:font-semibold">
                <span dangerouslySetInnerHTML={{ __html: t?.consult?.tag2 || "Put Money in <br /> <strong>Dhwani Astro Wallet</strong>" }} />
              </h3>
            </div>

            <div className="flex flex-col items-center justify-center gap-2 p-1 text-center service-card-sign rounded-xl sm:p-3">
              <MdOutlineGroups className="icreact bg-fuchsia-300" />
              <h3 className="text-[10px] sm:text-xs text-[#2f1254] sm:font-semibold">
                <span dangerouslySetInnerHTML={{ __html: t?.consult?.tag3 || "Consult with our Top Premium Astrologers" }} />

              </h3>
            </div>

            <div className="flex flex-col items-center justify-center gap-2 p-1 text-center service-card-sign rounded-xl sm:p-3">
              <FaGrinStars className="icreact bg-violet-400" />
              <h3 className="text-[10px] sm:text-xs text-[#2f1254] sm:font-semibold">
                <span dangerouslySetInnerHTML={{ __html: t?.consult?.tag4 || "Consult with our Top Premium Astrologers" }} />

              </h3>
            </div>
          </div>
        </div>
      </div>

      <div className="relative p-4 astrocard-swipe sm:max-w-7xl">
        {/* Custom Navigation Buttons */}
        <div className="absolute top-1/2 left-0 sm:-left-1px lg:left-[-50px] transform -translate-y-1/2 z-10">
          <button aria-label="Previous Astrologer" className="swiper-button-prev-astro">‹</button>
        </div>
        <div className="absolute top-1/2 right-0  sm:-right-1px lg:right-[-50px] transform -translate-y-1/2 z-10">
          <button aria-label="Next Astrologer" className="swiper-button-next-astro">›</button>
        </div>
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={20}
          slidesPerView={2}
          navigation={{
            nextEl: ".swiper-button-next-astro",
            prevEl: ".swiper-button-prev-astro",
          }}
          // pagination={{ clickable: true }}
          autoplay={false}
          loop={true}
          className="mySwiperhoro"
          style={{
            "--swiper-navigation-color": "#fff",
            "--swiper-navigation-size": "25px",
          }}
          breakpoints={{
            320: {
              slidesPerView: 2,
              spaceBetween: 10,
            },
            480: {
              slidesPerView: 2,
              spaceBetween: 15,
            },
            768: {
              slidesPerView: 3,
              spaceBetween: 15,
            },
            1024: {
              slidesPerView: 4,
              spaceBetween: 20,
            },
            1280: {
              slidesPerView: 4,
              spaceBetween: 20,
            },
          }}
        >
          {astrologerlist?.map((astro, index) => (
            <SwiperSlide key={index}>
              <div >
                <div
                  className="relative w-full p-1 overflow-hidden bg-center bg-cover rounded-lg shadow-lg md:h-77 h-68 lg:h-80 sm:h-88 sm:p-1 back-astro-image"
                  style={{ backgroundImage: "url('/ds-img/mnew.jpg')" }}
                >
                  <div className="absolute inset-0 bg-[#00000030] bg-opacity-0"></div>

                  <div className="relative h-full p-2 flex rounded-lg flex-col backdrop-blur-none  items-center text-white bg-linear-to-r  from-[#f4eaffc9] via-[#e1e7fda8] to-[#f3e8ffb8]">
                    <div className="flex flex-col items-start justify-start gap-2 astro-image-price-box ">
                      <div className="flex items-center justify-between gap-1 astro-image-name sm:flex-row place-self-center sm:gap-2">
                        <Image
                          src={`/ds-img/${astro.profile_image}`}
                          className="object-cover w-16 h-16 border-4 border-yellow-400 rounded-full shadow-md sm:w-22 sm:h-22"
                          width={50}
                          height={50}
                          loading="lazy"
                          alt={astro.full_name}
                          onClick={() =>
                            router.push(
                              `/astrologerprofile/${astro?.id}`
                            )
                          }
                        />
                      </div>

                      <div className="flex flex-col items-center justify-center p-1 rounded-lg astrologer-price-skill md:p-2 bg-linear-to-r from-violet-200 to-purple-200">
                        <div className="flex flex-col items-center gap-1 astro-name-exp">
                          <h2 className="text-sm font-bold text-black  sm:text-base" onClick={() =>
                            router.push(
                              `/astrologerprofile/${astro?.id}`
                            )
                          }>
                            {astro?.full_name}
                          </h2>

                          <p className="text-[10px] md:text-xs text-black whitespace-nowrap overflow-hidden text-ellipsis">
                            {astro?.specialisation}
                          </p>
                          <div className="flex items-center gap-2 lang-bar">
                            <FaLanguage className="text-black text-xl" />
                            <p className="text-[10px] md:text-xs text-black  whitespace-nowrap overflow-hidden text-ellipsis">
                              {astro?.languages}
                            </p>
                          </div>

                          <span className="flex flex-wrap items-center justify-center gap-1">
                            <p className="text-[10px] md:text-xs text-yellow-300 bg-[#00000880] rounded-lg py-1 px-2 w-fit">
                              Exp: {astro?.experience} Yrs
                            </p>
                            <p className="text-[10px] md:text-xs bg-[#00000880] text-yellow-300 rounded-lg py-1 px-2 w-fit flex items-center gap-2">
                              {astro?.rating}
                              <FaStarHalfAlt className="text-xs text-yellow-300" />
                            </p>
                            {/* <span className="text-[10px] md:text-xs text-yellow-300 flex gap-1 bg-[#00000880] p-1 rounded-lg">
                                                            {ascard.ordr} <h6>Orders</h6>
                                                        </span> */}

                          </span>
                        </div>

                        <div className="flex items-center justify-center w-full  astrologer-price-box">
                          <div className="mt-2 text-[10px] sm:text-xs  font-semibold flex gap-1 items-center justify-center">
                            {/* <span className="text-black">
                              Price : ₹ {astro?.disc_chat_charge}/min
                            </span>
                            <span className="text-red-400 text-[10px]  sm:text-xs line-through">
                              ₹ {astro?.astro_chat_charges}/min
                            </span> */}
                            <AstrologerPrice mode="chat" astro={astro} />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex justify-around w-full mt-1 space-x-4 md:mt-1">
                      {busyAstros.includes(astro?.id) ? (
                        <CustomButton
                          variant="yellow" onClick={""} aria-label="Astrologer Busy">
                          <h5 className="text-white">Busy</h5>
                        </CustomButton>
                      ) : (
                        astro?.availability === 1 && (
                          <CustomButton
                            aria-label="Call Astrologer"
                            variant="gcircle"
                            className=""
                            onClick={() => callredirect(astro?.id)}
                          >
                            {/* <IoCall className="text-xl" /> */}

                            <svg width="20px" height="20px" viewBox="0 0 16 16" version="1.1" className="si-glyph si-glyph-call">

                     
                              <g stroke="none" strokeWidth="1" fill="none" fillRule="evenodd">
                                <path d="M14.031,11.852 C13.603,11.313 12.908,10.532 12.313,10.458 C11.951,10.413 11.535,10.713 11.125,10.996 C11.045,11.036 10.427,11.404 10.352,11.426 C9.956,11.539 9.111,11.572 8.6,11.106 C8.108,10.656 7.33,9.823 6.702,9.06 C6.102,8.274 5.473,7.329 5.151,6.749 C4.815,6.148 5.057,5.353 5.265,5.003 C5.303,4.94 5.763,4.467 5.866,4.357 L5.881,4.375 C6.262,4.055 6.661,3.73 6.706,3.378 C6.78,2.792 6.181,1.939 5.753,1.399 C5.325,0.858 4.662,-0.089 3.759,0.045 C3.419,0.095 3.126,0.214 2.837,0.385 L2.829,0.376 C2.823,0.38 2.795,0.402 2.781,0.413 C2.772,0.418 2.764,0.421 2.756,0.426 L2.759,0.43 C2.593,0.558 2.119,0.912 2.065,0.96 C1.479,1.481 0.597,2.708 1.279,4.915 C1.785,6.555 2.864,8.481 4.334,10.429 L4.326,10.436 C4.398,10.53 4.472,10.615 4.547,10.706 C4.617,10.799 4.686,10.891 4.758,10.983 L4.768,10.976 C6.328,12.855 7.964,14.357 9.457,15.243 C11.467,16.435 12.896,15.898 13.556,15.471 C13.618,15.43 14.09,15.063 14.25,14.942 L14.254,14.946 C14.26,14.94 14.264,14.932 14.272,14.926 C14.284,14.917 14.31,14.897 14.315,14.893 L14.309,14.885 C14.551,14.651 14.745,14.401 14.879,14.086 C15.23,13.257 14.459,12.393 14.031,11.852 L14.031,11.852 Z" fill="#fff" className="si-glyph-fill">

                                </path>
                              </g>
                            </svg>
                          </CustomButton>
                        )
                      )}

                      <CustomButton
                        aria-label="Chat with Astrologer"
                        variant={"gcircle"}
                        className=""
                        onClick={() => chatredirect(astro?.id)}
                      >
                        {/* <IoIosChatbubbles className="text-xl" /> */}
                        <svg width="20px" height="20px" viewBox="0 0 16 16" version="1.1" >
<path fill="#fff" d="M14 14.2c0 0 0 0 0 0 0-0.6 2-1.8 2-3.1 0-1.5-1.4-2.7-3.1-3.2 0.7-0.8 1.1-1.7 1.1-2.8 0-2.8-2.9-5.1-6.6-5.1-3.5 0-7.4 2.1-7.4 5.1 0 2.1 1.6 3.6 2.3 4.2-0.1 1.2-0.6 1.7-0.6 1.7l-1.2 1h1.5c1.6 0 2.9-0.5 3.7-1.1 0 0.1 0 0.1 0 0.2 0 2 2.2 3.6 5 3.6 0.2 0 0.4 0 0.6 0 0.4 0.5 1.7 1.4 3.4 1.4 0.1-0.1-0.7-0.5-0.7-1.9zM7.4 1c3.1 0 5.6 1.9 5.6 4.1s-2.6 4.1-5.8 4.1c-0.2 0-0.6 0-0.8 0h-0.3l-0.1 0.2c-0.3 0.4-1.5 1.2-3.1 1.5 0.1-0.4 0.1-1 0.1-1.8v-0.3c-1-0.8-2.1-2.2-2.1-3.6 0-2.2 3.2-4.2 6.5-4.2z"></path>
</svg>
                      </CustomButton>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
      <AlertLoading show={alert} title="Please Wait.." />
    </section>
  );
}
