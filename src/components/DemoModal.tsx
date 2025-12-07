import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Brain, Video, MessageSquare, BarChart3, CheckCircle } from "lucide-react";

interface DemoModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const steps = [
  {
    icon: Brain,
    title: "Choose Your Role",
    description: "Select your target job position and experience level to get personalized interview questions.",
  },
  {
    icon: Video,
    title: "Answer Questions",
    description: "Respond to AI-generated interview questions tailored to your domain expertise.",
  },
  {
    icon: MessageSquare,
    title: "Get AI Feedback",
    description: "Receive instant, detailed feedback on your answers with improvement suggestions.",
  },
  {
    icon: BarChart3,
    title: "Track Progress",
    description: "Review your performance scores and track improvement over multiple sessions.",
  },
];

const DemoModal = ({ open, onOpenChange }: DemoModalProps) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="glass border-border max-w-2xl">
        <DialogHeader>
          <DialogTitle className="font-heading text-2xl flex items-center gap-3">
            <div className="p-2 rounded-lg bg-gradient-to-br from-primary to-accent">
              <Brain className="w-5 h-5 text-primary-foreground" />
            </div>
            How PrepGuru Works
          </DialogTitle>
        </DialogHeader>

        <div className="mt-6 space-y-6">
          {steps.map((step, index) => (
            <div key={index} className="flex gap-4 items-start">
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                <step.icon className="w-6 h-6 text-primary" />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs px-2 py-0.5 rounded-full bg-primary/20 text-primary font-medium">
                    Step {index + 1}
                  </span>
                </div>
                <h3 className="font-heading font-semibold text-lg mb-1">
                  {step.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {step.description}
                </p>
              </div>
            </div>
          ))}

          <div className="pt-4 border-t border-border">
            <div className="flex items-center gap-3 p-4 rounded-xl bg-primary/10">
              <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
              <p className="text-sm">
                <span className="font-semibold text-foreground">Powered by Gemini AI</span>
                <span className="text-muted-foreground"> — Get intelligent, context-aware feedback on every answer.</span>
              </p>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default DemoModal;
