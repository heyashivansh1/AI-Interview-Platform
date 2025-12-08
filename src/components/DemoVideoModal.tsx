import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Play, X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface DemoVideoModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const DemoVideoModal = ({ open, onOpenChange }: DemoVideoModalProps) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="glass border-border max-w-4xl p-0 overflow-hidden">
        <DialogHeader className="p-6 pb-0">
          <div className="flex items-center justify-between">
            <DialogTitle className="font-heading text-2xl flex items-center gap-3">
              <div className="p-2 rounded-lg bg-gradient-to-br from-primary to-accent">
                <Play className="w-5 h-5 text-primary-foreground" />
              </div>
              PrepGuru Demo
            </DialogTitle>
          </div>
        </DialogHeader>

        <div className="p-6">
          {/* Video Container with aspect ratio */}
          <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-secondary/50">
            {/* Demo Video - Using a sample video that shows interview simulation concept */}
            <iframe
              src="https://www.youtube.com/embed/Sagg08DrO5U?autoplay=0&rel=0"
              title="PrepGuru Demo - AI-Powered Mock Interview Platform"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 w-full h-full"
            />
          </div>

          {/* Video description */}
          <div className="mt-6 p-4 rounded-xl bg-primary/10 border border-primary/20">
            <h4 className="font-semibold text-foreground mb-2">What You'll Learn:</h4>
            <ul className="text-sm text-muted-foreground space-y-2">
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                How to create and start a mock interview session
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                Answering AI-generated interview questions
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                Understanding AI feedback and scoring system
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                Tracking your progress over multiple sessions
              </li>
            </ul>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default DemoVideoModal;
