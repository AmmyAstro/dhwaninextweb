"use client";

import Image from "next/image";
import Link from "next/link";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { FaBriefcase, FaLanguage } from "react-icons/fa";
import { useRouter } from "next/navigation";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import CustomButton from "../Custom/CustomButton";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { AlertLoading } from "@/app/common";
import SocketContext from "@/app/context/socketContext";
import toast from "react-hot-toast";




export default function Recastro() {

  const socket = useContext(SocketContext);
 const [alert,setAlert]=useState(false);
      const router = useRouter();
     const { data = [], loading } = useSelector(
    (state) => state.astrologerReducer
  );
const astrologerlist = data?.filter((item) => item.availability === 1);
useEffect(()=>{
},[astrologerlist])

  const [busyastro, setBusyAstro] = useState(null);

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

      setBusyAstros((prev) => {
        const id = parseInt(data.astro_id);
        return prev.filter((astroId) => astroId !== id);
      });
    };


    socket.on("astrologerfree", handleFree);


    return () => {
      socket.off("astrologer_request_busy");
      socket.off("astrologerfree", handleFree);
    };
  }, [socket]);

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

    const astrologerbusy = () => {
    toast.success(
      "Astrologer selected by you is Busy now so please choose another astrologer."
    );
  };

   

    return (
        <section className="flex flex-col w-full items-center self-center sm:max-w-7xl my-2 ">
            <div className="py-3">
                <h1 className="relative text-[#2f1254] text-md sm:text-2xl text-center font-semibold">
                    • Recommended <strong> Astrologers</strong> •
                </h1>


            </div>
            <div className="slider-recastro  w-full relative">
                {/* Custom Navigation Buttons */}
                <div className="absolute top-1/2 left-[-2px] md:left-[-10px] lg:left-[-50px] transform -translate-y-1/2 z-50">
                    <button className="swiper-button-prev-rec">‹</button>
                </div>
                <div className="absolute top-1/2 right-[-2px] md:right-[-10px] lg:right-[-50px] transform -translate-y-1/2 z-50">
                    <button className="swiper-button-next-rec">›</button>
                </div>
                <Swiper
                    modules={[Navigation, Pagination, Autoplay]}
                    spaceBetween={20}
                    slidesPerView={2}
                    navigation={{
                        nextEl: ".swiper-button-next-rec",
                        prevEl: ".swiper-button-prev-rec",
                    }}
                    // pagination={{ clickable: true }}
                    autoplay={false}
                    loop={true}
                    className="mySiperrecastro w-[22rem] md:w-full"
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
                    {astrologerlist.map((reca) => (
                        <SwiperSlide key={reca.id} style={{ width: "100%" }}>
                            <div className="border-1 border-purple-200 shadow-lg  rounded-lg p-2 flex flex-col gap-3 ">
                                <div className="flex flex-col md:flex-row  items-center justify-center gap-3">
                                    <Image className="md:w-16 md:h-16 w-12 h-12" width={50} height={50}  src={`/ds-img/${reca.profile_image}`} 
                                                   alt={reca?.full_name} />

                                    <div className="flex flex-col gap-1 justify-center items-center">
                                        <h5 className="text-center text-[#000] ">  {reca?.full_name}</h5>
                                        <span className="flex items-center gap-2 text-[#000] text-xs"><FaLanguage className="text-xl" />   {reca?.languages}</span>
                                        <span className="flex items-center gap-2 text-[#000] text-xs"><FaBriefcase className="text-base" /> Experience : {reca?.experience} years</span>
                                    </div>
                                </div>
                                <div className="w-full md:px-10 flex items-center justify-between ">

                                    {
                                        busyAstros.includes(astro?.id) ? 

 <><CustomButton type="button" variant={"yellow"} onClick={astrologerbusy} className=""> Busy</CustomButton>
 <CustomButton type="button" variant={"yellow"} onClick={astrologerbusy} className=""> Busy</CustomButton></>
                                        :
 <><CustomButton type="button" variant={"green"}
                                                onClick={() => chatredirect(reca?.id)} className=""> Chat</CustomButton><CustomButton type="button" variant={"green"}
                                                    onClick={() => callredirect(reca?.id)} className=""> Call</CustomButton></>

                                    }

                                   
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}

                </Swiper>
                <AlertLoading show={alert} title="Please Wait .." />
            </div>
        </section>
    );
}
