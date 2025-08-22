"use client";
import React, { useEffect, useRef } from "react";

export default function VideoCall() {
    const containerRef = useRef();
useEffect(() => {
        const loadZego = async () => {
            const { ZegoUIKitPrebuilt } = await import("@zegocloud/zego-uikit-prebuilt");

            const appID = Number(process.env.NEXT_PUBLIC_ZEGO_APP_ID);
            const serverSecret = process.env.NEXT_PUBLIC_ZEGO_SERVER_SECRET;
            const roomID = "demo-room";
            const userID = String(Math.floor(Math.random() * 10000));
            const userName = "User_" + userID;

            const kitToken = ZegoUIKitPrebuilt.generateKitTokenForTest(
                appID,
                serverSecret,
                roomID,
                userID,
                userName
            );

            const zp = ZegoUIKitPrebuilt.create(kitToken);
            zp.joinRoom({
                container: containerRef.current,
                scenario: {
                    mode: ZegoUIKitPrebuilt.VideoConference,
                },
            });
        };

        loadZego();
    }, []);

    return (
        <div ref={containerRef} style={{ width: "100vw", height: "100vh" }} />
    )

}
