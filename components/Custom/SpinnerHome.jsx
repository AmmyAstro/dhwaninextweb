"use client";
import { useState } from "react";
import Image from "next/image";

export default function SpinnerHome() {
    const [open, setOpen] = useState(false);
    const [angle, setAngle] = useState(0);
    const [spinning, setSpinning] = useState(false);

    const slices = ["Free Chat", "Cashback", "Try Again"];

    const spinWheel = () => {
        if (spinning) return;
        setSpinning(true);
        const randomIndex = Math.floor(Math.random() * 3);
        const fullRotations = 360 * (10 + Math.floor(Math.random() * 5));
        const centers = [60, 180, 300];
        const finalAngle = fullRotations + centers[randomIndex];

        setAngle(finalAngle);

        setTimeout(() => {
            console.log("Landed on:", slices[randomIndex]);
            setSpinning(false);
        }, 5000);
    };

    return (
        <>
            <div
                className="fixed bottom-0 right-5 z-10 shake-cycle cursor-pointer"
                onClick={() => setOpen(true)}>
                <Image
                    src="/ds-img/spinn.png"
                    alt="spinner"
                    width={90}
                    height={90}
                    className="-mt-1"
                />
            </div>


            {open && (
                <div className="popup-overlay" onClick={() => setOpen(false)}>
                    <div className="popup-content" onClick={(e) => e.stopPropagation()}>

                        <div className="arrow"></div>


                        <div
                            className="wheel-svg"
                            style={{ transform: `rotate(${angle}deg)` }}>
                            <svg width="260" height="260" viewBox="0 0 260 260">

                                <circle cx="130" cy="130" r="130" fill="white" />

                                <defs>
                                    <path id="arc1" d="M130,30 A100,100 0 0,1 217.32,180" />
                                    <path id="arc2" d="M217.32,180 A100,100 0 0,1 42.67,180" />
                                    <path id="arc3" d="M42.67,180 A100,100 0 0,1 130,30" />
                                </defs>


                                <path d="M130 130 L130 30 A100 100 0 0 1 217.32 180 Z" fill="#80d8ff"/>


                                <path d="M130 130 L217.32 180 A100 100 0 0 1 42.67 180 Z" fill="#ffd180" />


                                <path d="M130 130 L42.67 180 A100 100 0 0 1 130 30 Z" fill="#ff8a80" />


                                <text fontSize="16" fontWeight="600" fill="#000">
                                    <textPath href="#arc1" startOffset="50%" textAnchor="middle">
                                        Free Chat
                                    </textPath>
                                </text>

                                <text fontSize="16" fontWeight="600" fill="#000">
                                    <textPath href="#arc2" startOffset="50%" textAnchor="middle">
                                        Cashback
                                    </textPath>
                                </text>

                                <text fontSize="16" fontWeight="600" fill="#000">
                                    <textPath href="#arc3" startOffset="50%" textAnchor="middle">
                                        Try Again
                                    </textPath>
                                </text>

                            </svg>


                        </div>

                        <button className="spin-btn rounded-full " disabled={spinning} onClick={spinWheel} >
                            {spinning ? "Spinning..." : "Spin"}
                        </button>

                    </div>
                </div>
            )}
        </>
    );
}
