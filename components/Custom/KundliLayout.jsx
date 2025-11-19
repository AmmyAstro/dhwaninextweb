"use client";
import { useEffect, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { useDispatch } from "react-redux";
import { setdaUserForm } from "@/app/redux/services/daUserFormSlice";
import { useGetBirthDetailsMutation } from "@/app/redux/services/astrologyAPI";
import Callchatsec from "@/components/Smcompo/Callchatsec";
import FAQue from "@/components/FAQue";
import Kuninterimg from "@/components/Kundli/Kundliinter/Kunfreeimg";
import Bestsell from "@/components/Smcompo/Bestsell";
import Freereport from "@/components/Smcompo/Freereport";
import Recastro from "@/components/Smcompo/Recastro";
import Sidebanner from "@/components/Smcompo/Sidebanner";
import Ytvideo from "@/components/Smcompo/Ytvideo";
import Link from "next/link";
import { ImBackward } from "../../app/icons/icons";
export default function KundliLayout({ children }) {

    const pathname = usePathname();
    const searchParams = useSearchParams();
    const dispatch = useDispatch();
    const [getBirthDetails] = useGetBirthDetailsMutation();

    const [isExternalAccess, setIsExternalAccess] = useState(false);
    const [paramsProcessed, setParamsProcessed] = useState(false);

    const fullLayoutRoutes = ["/inKundli/getKundlipage"];
    const isFullLayoutRoute = fullLayoutRoutes.some((route) =>
        pathname.startsWith(route)
    );

    useEffect(() => {
        try {
            const referrer = document.referrer || "";
            const sameOrigin = referrer && referrer.includes(window.location.origin);
            const sourceParam = searchParams.get("source");

            if (referrer && !sameOrigin) {
                setIsExternalAccess(true);
            }

            if (sourceParam === "dashboard") {
                setIsExternalAccess(true);
            }
        } catch (err) {
            console.warn("referrer check failed", err);
        }
    }, [searchParams]);

    useEffect(() => {

        if (!isExternalAccess || paramsProcessed) return;

        const name = searchParams.get("name") || "";
        const dob = searchParams.get("dob") || "";
        const time = searchParams.get("time") || "";
        const place = searchParams.get("place") || "";
        const lat = searchParams.get("lat");
        const lon = searchParams.get("lon");
        const tzoneParam = searchParams.get("tzone");

        if (!dob || !time) {

        }


        let day, month, year, hour, min;
        if (dob) {
            const parts = dob.split("-");
            if (parts.length === 3) {
                year = Number(parts[0]);
                month = Number(parts[1]);
                day = Number(parts[2]);
            }
        }
        if (time) {
            const tparts = time.split(":");
            if (tparts.length >= 2) {
                hour = Number(tparts[0]);
                min = Number(tparts[1]);
            }
        }

        const tzone = tzoneParam ? Number(tzoneParam) : 5.5;

        const payload = {
            name: name || "",
            day: day ?? null,
            month: month ?? null,
            year: year ?? null,
            hour: hour ?? null,
            min: min ?? null,
            lat: lat ? Number(lat) : null,
            lon: lon ? Number(lon) : null,
            tzone,
            birthplace: place || "",
        };

        dispatch(setdaUserForm(payload));

        (async () => {
            try {
                if (payload.day && payload.month && payload.year && payload.hour != null && payload.min != null) {
                    await getBirthDetails(payload).unwrap();
                }
            } catch (err) {
                console.warn("getBirthDetails failed on external entry:", err);
            } finally {
                setParamsProcessed(true);
            }
        })();



    }, [isExternalAccess, paramsProcessed, searchParams, dispatch, getBirthDetails]);

    if (isExternalAccess) {
        return (
            <section className="fixed inset-0 flex items-center justify-center bg-black/30 backdrop-blur-md z-[9999] p-5">
                <div className="bg-white/80 backdrop-blur-xl h-[95vh] overflow-y-scroll shadow-2xl rounded-2xl max-w-5xl w-full px-5 py-2 border border-white/30">
                    <Link
                        href={"/inKundli/getKundlipage"}
                        className="text-2xl mb-2 flex items-center gap-2 font-bold text-[#2f1254]"
                    >
                        <ImBackward />
                        <small className="text-xs font-extralight">Go to main page</small>
                    </Link>  {children}
                </div>
            </section>
        );
    }

    if (isFullLayoutRoute) {
        return (
            <section className="kundli-inter-page w-full flex flex-col items-center justify-center md:p-5 p-2">
                <div className="kundli-top-sec w-full">
                    <Kuninterimg />
                </div>

                <div className="kundli-items-box-side flex flex-col md:grid grid-cols-4 md:px-0 lg:px-20 gap-2 lg:gap-5 py-5">
                    <div className="kundli-items-main col-span-3 flex flex-col gap-2">
                        <Link
                            href={"/inKundli/getKundlipage"}
                            className="text-2xl flex items-center gap-2 font-bold text-[#2f1254]"
                        >
                            <ImBackward />
                            <small className="text-xs font-extralight">Go to main page</small>
                        </Link>
                        {children}
                    </div>

                    <div className="kundli-side flex flex-col gap-10 items-center justify-start ">
                        <Ytvideo />
                        <Bestsell />
                        <Sidebanner />
                    </div>
                </div>

                <Freereport />
                <Recastro />
                <FAQue />
                <Callchatsec />
            </section>
        );
    }

    return <section className="minimal-layout p-5">{children}</section>;
}
