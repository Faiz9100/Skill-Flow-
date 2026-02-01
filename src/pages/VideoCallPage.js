import { useState, useRef, useEffect } from "react";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import { Mic, MicOff, Video, VideoOff, PhoneOff, MessageSquare, Monitor, Settings } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";


export function VideoCallPage() {
    const navigate = useNavigate();
    const [isMuted, setIsMuted] = useState(false);
    const [isVideoOff, setIsVideoOff] = useState(false);
    const localVideoRef = useRef(null);

    useEffect(() => {
        let stream = null;

        const startCamera = async () => {
            try {
                stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
                if (localVideoRef.current) {
                    localVideoRef.current.srcObject = stream;
                }
            } catch (err) {
                console.error("Error accessing camera:", err);
                toast.error("Could not access camera/microphone. Please check permissions.");
            }
        };

        if (!isVideoOff) {
            startCamera();
        }

        return () => {
            if (stream) {
                stream.getTracks().forEach(track => track.stop());
            }
        };
    }, [isVideoOff]);

    const handleEndCall = () => {
        toast.success("Call ended");
        navigate("/mentor-dashboard");
    };

    const toggleMute = () => {
        setIsMuted(!isMuted);
        toast.info(isMuted ? "Microphone Unmuted" : "Microphone Muted");
    };

    const toggleVideo = () => {
        setIsVideoOff(!isVideoOff);
    };

    return (
        <div className="video-call-page-container">

            {/* Remote Video (Placeholder) */}
            <div className="remote-video-container">
                <img
                    src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=1600"
                    alt="Remote User"
                    className="remote-video-img"
                />
                <div className="remote-user-info">
                    <Avatar className="remote-avatar">
                        <AvatarImage src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150" />
                        <AvatarFallback>PK</AvatarFallback>
                    </Avatar>
                    <div className="remote-name-badge">
                        Priya Kumar
                    </div>
                </div>

                {/* Local Video (Floating) */}
                <div className="local-video-container">
                    {isVideoOff ? (
                        <div className="video-off-placeholder">
                            <VideoOff className="video-off-icon" />
                        </div>
                    ) : (
                        <video ref={localVideoRef} autoPlay playsInline muted className="local-video-feed" />
                    )}
                    <div className="local-user-label">You</div>
                </div>
            </div>

            {/* Controls Bar */}
            <Card className="controls-bar">
                <Button
                    variant={isMuted ? "destructive" : "secondary"}
                    size="icon"
                    className="control-btn"
                    onClick={toggleMute}
                >
                    {isMuted ? <MicOff className="control-icon" /> : <Mic className="control-icon" />}
                </Button>
                <Button
                    variant={isVideoOff ? "destructive" : "secondary"}
                    size="icon"
                    className="control-btn"
                    onClick={toggleVideo}
                >
                    {isVideoOff ? <VideoOff className="control-icon" /> : <Video className="control-icon" />}
                </Button>

                <div className="control-divider" />

                <Button variant="ghost" size="icon" className="secondary-control-btn">
                    <Monitor className="control-icon" />
                </Button>
                <Button variant="ghost" size="icon" className="secondary-control-btn">
                    <MessageSquare className="control-icon" />
                </Button>
                <Button variant="ghost" size="icon" className="secondary-control-btn">
                    <Settings className="control-icon" />
                </Button>

                <div className="control-divider" />

                <Button
                    variant="destructive"
                    size="icon"
                    className="end-call-btn"
                    onClick={handleEndCall}
                >
                    <PhoneOff className="end-call-icon" />
                </Button>
            </Card>
        </div>
    );
}
