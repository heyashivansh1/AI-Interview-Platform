import { useRef, useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Video, VideoOff, Circle, Square } from "lucide-react";
import { toast } from "sonner";

interface VideoRecorderProps {
  onRecordingComplete: (blob: Blob) => void;
  isRecording: boolean;
  onStartRecording: () => void;
  onStopRecording: () => void;
}

const VideoRecorder = ({
  onRecordingComplete,
  isRecording,
  onStartRecording,
  onStopRecording,
}: VideoRecorderProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [isCameraOn, setIsCameraOn] = useState(false);

  const startCamera = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: 640, height: 480, facingMode: "user" },
        audio: true,
      });
      
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setHasPermission(true);
      setIsCameraOn(true);
    } catch (error) {
      console.error("Error accessing camera:", error);
      setHasPermission(false);
      toast.error("Could not access camera. Please grant permission.");
    }
  }, []);

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setIsCameraOn(false);
  }, []);

  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, [stopCamera]);

  const handleStartRecording = () => {
    if (!streamRef.current) {
      toast.error("Camera not started");
      return;
    }

    chunksRef.current = [];
    
    const mediaRecorder = new MediaRecorder(streamRef.current, {
      mimeType: "video/webm;codecs=vp9,opus",
    });

    mediaRecorder.ondataavailable = (event) => {
      if (event.data.size > 0) {
        chunksRef.current.push(event.data);
      }
    };

    mediaRecorder.onstop = () => {
      const blob = new Blob(chunksRef.current, { type: "video/webm" });
      onRecordingComplete(blob);
      chunksRef.current = [];
    };

    mediaRecorderRef.current = mediaRecorder;
    mediaRecorder.start(1000); // Capture in 1-second chunks
    onStartRecording();
  };

  const handleStopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
      mediaRecorderRef.current.stop();
      onStopRecording();
    }
  };

  return (
    <div className="relative rounded-xl overflow-hidden bg-secondary/50 border border-border">
      {/* Video Preview */}
      <div className="aspect-video bg-background/50 relative">
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className="w-full h-full object-cover"
        />
        
        {!isCameraOn && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
            <div className="p-4 rounded-full bg-secondary">
              <VideoOff className="w-8 h-8 text-muted-foreground" />
            </div>
            <p className="text-muted-foreground text-sm">Camera is off</p>
            <Button onClick={startCamera} variant="outline" size="sm">
              <Video className="w-4 h-4 mr-2" />
              Start Camera
            </Button>
          </div>
        )}

        {/* Recording Indicator */}
        {isRecording && (
          <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 rounded-full bg-destructive/90 text-destructive-foreground text-sm font-medium animate-pulse">
            <Circle className="w-3 h-3 fill-current" />
            Recording
          </div>
        )}

        {hasPermission === false && (
          <div className="absolute inset-0 flex items-center justify-center bg-background/80">
            <div className="text-center p-4">
              <p className="text-destructive font-medium mb-2">Camera access denied</p>
              <p className="text-muted-foreground text-sm">
                Please allow camera access in your browser settings
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Controls */}
      {isCameraOn && (
        <div className="p-4 flex items-center justify-center gap-4 bg-secondary/30">
          {!isRecording ? (
            <Button
              onClick={handleStartRecording}
              variant="destructive"
              size="lg"
              className="gap-2"
            >
              <Circle className="w-4 h-4 fill-current" />
              Start Recording
            </Button>
          ) : (
            <Button
              onClick={handleStopRecording}
              variant="secondary"
              size="lg"
              className="gap-2"
            >
              <Square className="w-4 h-4 fill-current" />
              Stop Recording
            </Button>
          )}
          
          <Button
            onClick={stopCamera}
            variant="ghost"
            size="icon"
            disabled={isRecording}
          >
            <VideoOff className="w-4 h-4" />
          </Button>
        </div>
      )}
    </div>
  );
};

export default VideoRecorder;
