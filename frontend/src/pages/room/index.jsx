import React from 'react';
import { ZegoUIKitPrebuilt } from '@zegocloud/zego-uikit-prebuilt';
// import ZegoUIKitPrebuiltVideoConference from '@zegocloud/zego-uikit-prebuilt-video-conference-rn'
// import { ZegoUIKitPrebuilt } from '@zegocloud/zego-uikit-prebuilt'
import { useParams} from 'react-router-dom';
import dotenv from 'dotenv';

const RoomPage = () => {
    const { roomCode } = useParams();
    const appID = process.env.appID;
    const serverSecret = process.env.serverSecret;

    const myMeeting = async (element) =>{
        const appID = appID;
        const serverSecret = serverSecret;
        const kitToken = ZegoUIKitPrebuilt.generateKitTokenForTest(
            appID,
            serverSecret,
            roomCode,
            Date.now().toString(),
            "user"
        );
        const zp = ZegoUIKitPrebuilt.create(kitToken);
        zp.joinRoom({
            container: element,
            scenario: {
                mode: ZegoUIKitPrebuilt.VideoConference,
            },
        });
    };

    return (
        <div className="room-page">
            <div ref={myMeeting} />
        </div>
    )
}

export default RoomPage;