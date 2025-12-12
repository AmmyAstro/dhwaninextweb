"use client";

import Image from "next/image";
import Link from "next/link";
// import styles from "./NavBar.module.css"
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { IoCall } from "react-icons/io5";
import { IoIosChatbubbles } from "react-icons/io";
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
    const busySet = new Set();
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
  const id = Number(data?.astro_id);

  if (busySet.has(id)) {
    console.log(`Astrologer ID ${id} is already marked as busy.`);
    return;
  }

  busySet.add(id);
  setBusyAstros([...busySet]);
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
                          <h2 className="text-sm font-bold text-black  sm:text-base"   onClick={() =>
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
                            <IoCall className="text-xl" />
                          </CustomButton>
                        )
                      )}

                      <CustomButton
                        aria-label="Chat with Astrologer"
                        variant={"gcircle"}
                        className=""
                        onClick={() => chatredirect(astro?.id)}
                      >
                        <IoIosChatbubbles className="text-xl" />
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
