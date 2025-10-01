"use client";

import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { BiSolidBadgeCheck, BiSolidPhoneCall } from "react-icons/bi";
import { FiMessageCircle } from "react-icons/fi";
import { FaPhoneAlt } from "react-icons/fa";
// import StarRating from "@/components/Homepagecomp/Remedosha/StarRating";
import { useDispatch, useSelector } from "react-redux";
import StarRating from "@/components/Homepagecomp/Remedosha/StarRating";
import { AlertLoading, SingleButton } from "@/app/common";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { fetchUsersRequest } from "@/app/redux/reducer/astrologer/UserFollowSlice";
import { getHistoryRequest } from "@/app/redux/reducer/astrologer/getFollowHistory";


export default function Astroprofile() {

    const router = useRouter();
    const { id } = useParams();
    const dispatch = useDispatch();
    const { data = [] } = useSelector(
        (state) => state.astrologerReducer
    );
    const astro = data?.find((item) => item.id == id);
    if (!astro) return <div>Astrologer Not found</div>;
    const [astrofollow, setAstroFollow] = useState("");
    const [hide, setHide] = useState(true);
    const [showConfirmModal, setShowConfirmModal] = useState(false);
    const { loading } = useSelector((state) => state.followastrologer);
    const { resposeData } = useSelector((state) => state.getfollowhistory);




    useEffect(() => {
        dispatch(getHistoryRequest({ astro_id: parseInt(id) }));
    }, [dispatch])
    const follow = () => {
        dispatch(fetchUsersRequest({
            astro_id: parseInt(id),
            follow_status: 1
        }))
        setAstroFollow(1);
        setHide(false);
        toast.success(`We will notify you when ${astro.full_name} goes live, comes online or runs an offer!`);

    }


    const useunfollow = () => {
        setShowConfirmModal(true);
    };
    const unfollow = (confirm) => {

        if (confirm) {
            dispatch(fetchUsersRequest({
                astro_id: parseInt(id),
                follow_status: 0
            }))
            setAstroFollow(0);
            setHide(false);
            toast.success("Astrologer UnFollow Successfully!")
            setShowConfirmModal(false);

        }
    }
    useEffect(() => {
        if (resposeData?.follow_status !== undefined) {
            setAstroFollow(resposeData.follow_status);
        }
    }, [resposeData]);



    return (
        <div className="w-full p-3 pt-5 md:p-6 md:pt-10">
            <div className="max-w-6xl p-3 mx-auto rounded-lg shadow-md bg-gradient-to-r from-yellow-100 via-yellow-50 to-yellow-100 md:p-6">

                <div className="flex items-center justify-end ">


                    <div className="text-2xl font-bold text-gray-600 place-self-end">⋮</div>
                </div>

                <div className="flex flex-col gap-5 sm:flex-row md:gap-10">
                    <div className="flex flex-col items-center gap-2 ">
                        <Image
                            src={`/ds-img/${astro.profile_image}`}
                            alt={astro.full_name}
                            width={100}
                            height={100}
                            objectFit="cover"
                            className="overflow-hidden border-4 border-yellow-400 rounded-full lg:w-50 lg:h-50 w-30 h-30"
                        />

                        {
                            astrofollow === 1 &&
                            <button className="px-4 py-2 mt-1 text-sm text-black bg-yellow-400 rounded-full shadow w-fit"
                                onClick={useunfollow}>
                                Following
                            </button>
                        }
                        {
                            astrofollow === 0 &&
                            <button className="px-4 py-2 mt-1 text-sm text-black bg-yellow-400 rounded-full shadow w-fit" onClick={follow}>
                                Follow
                            </button>
                        }









                    </div>
                    <div className="flex flex-col gap-5 sm:flex-row md:items-start sm:gap-5 lg:gap-20">
                        <div className="flex flex-col gap-2 py-2 text-sm md:text-base">
                            <h2 className="flex items-center gap-1 text-xl text-gray-800 sm:text-xl sm:font-bold lg:text-3xl lg:font-semibold">
                                {astro?.full_name} <BiSolidBadgeCheck className="w-5 h-5 text-green-500" />
                            </h2>
                            <div className="flex items-center gap-2 text-sm sm:text-sm lg:text-base"><span className="w-3 h-3 bg-green-600 rounded-full"></span><span className="text-base font-semibold text-green-600">Available</span></div>
                            <div className="flex items-center gap-4 text-sm sm:text-sm lg:text-base"><span className="font-semibold text-black">{astro?.rating}/5</span>  <StarRating className="text-yellow-500" onRate={(val) => console.log('Rated:', val)} /> </div>
                            <span className="text-sm font-semibold text-black sm:text-sm lg:text-base">{astro?.id}+ Satisfied Consultations</span>
                            <div className="flex flex-col mt-0 text-sm text-gray-700 sm:gap-1 sm:text-sm lg:text-base lg:gap-1">
                                <span className="font-semibold">Call/Chat Charges:</span>
                                <span className="font-bold charge-price flex items-center gap-2">
                                    {astro?.disc_chat_charge ? (
                                        <>
                                            <span className="text-lg text-green-600 font-extrabold">
                                                ₹{astro.disc_chat_charge}/min
                                            </span>
                                            <span className="line-through text-gray-500 text-sm">
                                                ₹{astro.astro_chat_charges}/min
                                            </span>
                                        </>
                                    ) : (
                                        <span className="text-lg">₹{astro.astro_chat_charges}/min</span>
                                    )}
                                </span>
                            </div>


                        </div>

                        <div className="sm:w-[15rem] lg:w-[30rem] w-full flex flex-col text-black">
                            <div className="space-y-2 text-sm sm:text-sm lg:text-base">
                                <div className="grid grid-cols-2 gap-5 as-ex-grid">
                                    <span className="font-semibold ">Experience</span>
                                    <span>{astro.experience} Years</span>
                                </div>
                                <div className="grid grid-cols-2 gap-5 as-ex-grid">
                                    <span className="font-semibold ">Language</span>
                                    <span>{astro.languages}</span>
                                </div>
                                <div className="grid grid-cols-2 gap-5 as-ex-grid">
                                    <span className="font-semibold ">Skills</span>
                                    <span>{astro.specialisation}</span>
                                </div>
                                <div className="grid grid-cols-2 gap-5 as-ex-grid">
                                    <span className="font-semibold ">Expertise</span>
                                    <span className="">
                                        Career, Finance, Addiction, Anxiety, Child Birth, Family Conflicts, Family Problems
                                    </span>
                                </div>
                            </div>

                            <div className="flex items-center justify-center gap-5 mt-6 text-sm sm:flex-col lg:flex-row md:text-base">

                                <SingleButton astro_charge_chat={astro.astro_call_charges}
                                    astro_charge_call={astro.astro_chat_charges} disprice_chat={astro?.disc_chat_charge} disprice_call={astro?.disc_chat_charge}
                                    availability={astro?.availability} astro_id={id} />

                            </div>
                        </div>

                    </div>
                </div>


                <div className="p-3 mt-4 border border-purple-100 rounded-lg shadow">
                    <h3 className="mb-1 text-lg font-bold text-gray-800">About me</h3>
                    <p className="text-sm text-gray-700">
                        {astro?.about_me_en || "No description available."}
                    </p>
                </div>
            </div>
            {showConfirmModal && (
                <div className="fixed inset-0 flex items-center justify-center bg-[#00000060] bg-opacity-50">
                    <div className="p-6 bg-white rounded-lg shadow-lg">
                        <p className="text-sm text-center text-black">
                            Are you sure you want to unfollow {astro?.full_name}?
                        </p>
                        <div className="flex justify-center gap-4 mt-4">
                            <button
                                className="px-4 py-2 text-white bg-green-500 rounded-md"
                                onClick={() => unfollow(true)}
                            >
                                Yes
                            </button>
                            <button
                                className="px-4 py-2 text-white bg-red-500 rounded-md"
                                onClick={() => setShowConfirmModal(false)}
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
            )}
            <AlertLoading show={loading} title="Please Wait.." />
        </div>
    );
}
