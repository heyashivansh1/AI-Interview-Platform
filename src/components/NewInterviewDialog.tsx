import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

interface NewInterviewDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess: () => void;
}

const NewInterviewDialog = ({ open, onOpenChange, onSuccess }: NewInterviewDialogProps) => {
  const [jobRole, setJobRole] = useState("");
  const [experienceLevel, setExperienceLevel] = useState("fresher");
  const [isLoading, setIsLoading] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!jobRole.trim()) {
      toast.error("Please enter a job role");
      return;
    }

    if (!user) {
      toast.error("You must be logged in");
      return;
    }

    setIsLoading(true);

    try {
      // Create interview
      const { data: interview, error: interviewError } = await supabase
        .from("interviews")
        .insert({
          user_id: user.id,
          job_role: jobRole,
          experience_level: experienceLevel,
          status: "in_progress",
        })
        .select()
        .single();

      if (interviewError) throw interviewError;

      // Generate questions via edge function
      const { data: questionsData, error: questionsError } = await supabase.functions.invoke(
        "generate-questions",
        {
          body: {
            jobRole,
            experienceLevel,
            interviewId: interview.id,
          },
        }
      );

      if (questionsError) {
        console.error("Error generating questions:", questionsError);
        toast.error("Failed to generate questions, but interview was created");
      }

      toast.success("Interview started!");
      onSuccess();
      onOpenChange(false);
      navigate(`/interview/${interview.id}`);
    } catch (error) {
      console.error("Error creating interview:", error);
      toast.error("Failed to create interview");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="glass border-border max-w-md">
        <DialogHeader>
          <DialogTitle className="font-heading text-2xl">
            Start New Interview
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 mt-4">
          <div className="space-y-2">
            <Label htmlFor="jobRole">Job Role / Position</Label>
            <Input
              id="jobRole"
              placeholder="e.g., Software Engineer, Data Analyst"
              value={jobRole}
              onChange={(e) => setJobRole(e.target.value)}
              className="bg-secondary/50 border-border"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="experienceLevel">Experience Level</Label>
            <Select value={experienceLevel} onValueChange={setExperienceLevel}>
              <SelectTrigger className="bg-secondary/50 border-border">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="fresher">Fresher (0-1 years)</SelectItem>
                <SelectItem value="junior">Junior (1-3 years)</SelectItem>
                <SelectItem value="mid">Mid-Level (3-5 years)</SelectItem>
                <SelectItem value="senior">Senior (5+ years)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="ghost"
              onClick={() => onOpenChange(false)}
              disabled={isLoading}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button type="submit" variant="hero" disabled={isLoading} className="flex-1">
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin mr-2" />
                  Generating...
                </>
              ) : (
                "Start Interview"
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default NewInterviewDialog;
