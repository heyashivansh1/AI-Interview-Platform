import { useEffect, useState, useCallback } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Brain, ArrowLeft, ArrowRight, Loader2, CheckCircle, Send, Video, Upload } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate, useParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import VideoRecorder from "@/components/VideoRecorder";
import VideoPlayer from "@/components/VideoPlayer";

interface Question {
  id: string;
  question: string;
  user_answer: string | null;
  ai_feedback: string | null;
  score: number | null;
  order_index: number;
  video_url: string | null;
}

interface InterviewData {
  id: string;
  job_role: string;
  experience_level: string;
  status: string;
  overall_score: number | null;
  feedback: string | null;
}

const Interview = () => {
  const { id } = useParams<{ id: string }>();
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  
  const [interview, setInterview] = useState<InterviewData | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoadingQuestions, setIsLoadingQuestions] = useState(true);
  const [isRecording, setIsRecording] = useState(false);
  const [recordedBlob, setRecordedBlob] = useState<Blob | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  useEffect(() => {
    if (!loading && !user) {
      navigate("/auth");
    }
  }, [user, loading, navigate]);

  useEffect(() => {
    if (user && id) {
      fetchInterview();
    }
  }, [user, id]);

  const fetchInterview = async () => {
    try {
      const { data: interviewData, error: interviewError } = await supabase
        .from("interviews")
        .select("*")
        .eq("id", id)
        .single();

      if (interviewError) throw interviewError;
      setInterview(interviewData);

      const { data: questionsData, error: questionsError } = await supabase
        .from("interview_questions")
        .select("*")
        .eq("interview_id", id)
        .order("order_index", { ascending: true });

      if (questionsError) throw questionsError;
      setQuestions(questionsData || []);

      const firstUnanswered = questionsData?.findIndex(q => !q.user_answer) ?? 0;
      setCurrentIndex(firstUnanswered >= 0 ? firstUnanswered : 0);
    } catch (error) {
      console.error("Error fetching interview:", error);
      toast.error("Failed to load interview");
      navigate("/dashboard");
    } finally {
      setIsLoadingQuestions(false);
    }
  };

  const handleRecordingComplete = useCallback((blob: Blob) => {
    setRecordedBlob(blob);
    toast.success("Recording saved! Ready to submit.");
  }, []);

  const uploadVideo = async (blob: Blob, questionId: string): Promise<string | null> => {
    if (!user) return null;
    
    const fileName = `${user.id}/${questionId}-${Date.now()}.webm`;
    
    const { error: uploadError } = await supabase.storage
      .from("interview-recordings")
      .upload(fileName, blob, {
        contentType: "video/webm",
        cacheControl: "3600",
      });

    if (uploadError) {
      console.error("Upload error:", uploadError);
      throw uploadError;
    }

    const { data: urlData } = supabase.storage
      .from("interview-recordings")
      .getPublicUrl(fileName);

    return urlData.publicUrl;
  };

  const handleSubmitAnswer = async () => {
    if (!answer.trim()) {
      toast.error("Please enter your answer");
      return;
    }

    const currentQuestion = questions[currentIndex];
    if (!currentQuestion) return;

    setIsSubmitting(true);
    setIsUploading(true);

    try {
      let videoUrl: string | null = null;

      // Upload video if recorded
      if (recordedBlob) {
        videoUrl = await uploadVideo(recordedBlob, currentQuestion.id);
      }

      // Get AI feedback
      const { data: feedbackData, error: feedbackError } = await supabase.functions.invoke(
        "evaluate-answer",
        {
          body: {
            question: currentQuestion.question,
            answer: answer,
            jobRole: interview?.job_role,
            experienceLevel: interview?.experience_level,
          },
        }
      );

      if (feedbackError) throw feedbackError;

      // Update question with answer, feedback, and video URL
      const { error: updateError } = await supabase
        .from("interview_questions")
        .update({
          user_answer: answer,
          ai_feedback: feedbackData.feedback,
          score: feedbackData.score,
          video_url: videoUrl,
        })
        .eq("id", currentQuestion.id);

      if (updateError) throw updateError;

      // Update local state
      setQuestions(prev =>
        prev.map(q =>
          q.id === currentQuestion.id
            ? { ...q, user_answer: answer, ai_feedback: feedbackData.feedback, score: feedbackData.score, video_url: videoUrl }
            : q
        )
      );

      toast.success("Answer submitted!");
      setAnswer("");
      setRecordedBlob(null);

      if (currentIndex === questions.length - 1) {
        await completeInterview();
      } else {
        setCurrentIndex(prev => prev + 1);
      }
    } catch (error) {
      console.error("Error submitting answer:", error);
      toast.error("Failed to submit answer");
    } finally {
      setIsSubmitting(false);
      setIsUploading(false);
    }
  };

  const completeInterview = async () => {
    try {
      const answeredQuestions = questions.filter(q => q.score !== null);
      const totalScore = answeredQuestions.reduce((sum, q) => sum + (q.score || 0), 0);
      const averageScore = answeredQuestions.length > 0 
        ? Math.round(totalScore / answeredQuestions.length) 
        : 0;

      const { error } = await supabase
        .from("interviews")
        .update({
          status: "completed",
          overall_score: averageScore,
          completed_at: new Date().toISOString(),
        })
        .eq("id", id);

      if (error) throw error;

      toast.success("Interview completed!");
      navigate("/dashboard");
    } catch (error) {
      console.error("Error completing interview:", error);
    }
  };

  if (loading || isLoadingQuestions) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
      </div>
    );
  }

  const currentQuestion = questions[currentIndex];
  const isAnswered = currentQuestion?.user_answer !== null;

  return (
    <div className="min-h-screen bg-background">
      {/* Navbar */}
      <nav className="border-b border-border glass sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Button variant="ghost" onClick={() => navigate("/dashboard")}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Button>

            <div className="flex items-center gap-2">
              <div className="p-2 rounded-lg bg-gradient-to-br from-primary to-accent">
                <Brain className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-heading text-lg font-bold text-foreground hidden sm:block">
                {interview?.job_role}
              </span>
            </div>

            <div className="text-sm text-muted-foreground">
              Question {currentIndex + 1} of {questions.length}
            </div>
          </div>
        </div>
      </nav>

      {/* Progress Bar */}
      <div className="h-1 bg-secondary">
        <div
          className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-500"
          style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
        />
      </div>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-12 max-w-6xl">
        {questions.length === 0 ? (
          <div className="glass rounded-2xl p-12 text-center">
            <Loader2 className="w-12 h-12 animate-spin mx-auto mb-4 text-primary" />
            <h2 className="font-heading text-xl font-semibold mb-2">
              Generating Questions...
            </h2>
            <p className="text-muted-foreground">
              Our AI is preparing personalized questions for you.
            </p>
          </div>
        ) : currentQuestion ? (
          <motion.div
            key={currentQuestion.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
          >
            {/* Question */}
            <div className="glass rounded-2xl p-8 mb-8">
              <div className="flex items-center gap-2 mb-4">
                <span className="px-3 py-1 rounded-full bg-primary/20 text-primary text-sm font-medium">
                  Question {currentIndex + 1}
                </span>
                <span className="px-3 py-1 rounded-full bg-accent/20 text-accent text-sm font-medium flex items-center gap-1">
                  <Video className="w-3 h-3" />
                  Video Interview
                </span>
              </div>
              <h2 className="font-heading text-2xl font-semibold">
                {currentQuestion.question}
              </h2>
            </div>

            {/* Answer Section */}
            {isAnswered ? (
              <div className="space-y-6">
                {/* Video Recording Review */}
                {currentQuestion.video_url && (
                  <div className="glass rounded-2xl p-6">
                    <h3 className="font-heading text-lg font-semibold mb-4 flex items-center gap-2">
                      <Video className="w-5 h-5 text-primary" />
                      Your Video Recording
                    </h3>
                    <VideoPlayer 
                      src={currentQuestion.video_url} 
                      title={`Question ${currentIndex + 1} Recording`}
                    />
                  </div>
                )}

                <div className="glass rounded-2xl p-8">
                  <h3 className="font-heading text-lg font-semibold mb-4">Your Answer</h3>
                  <p className="text-muted-foreground whitespace-pre-wrap">
                    {currentQuestion.user_answer}
                  </p>
                </div>

                {currentQuestion.ai_feedback && (
                  <div className="glass rounded-2xl p-8 border-l-4 border-primary">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-heading text-lg font-semibold">AI Feedback</h3>
                      {currentQuestion.score !== null && (
                        <div className="flex items-center gap-2">
                          <span className="text-2xl font-bold text-primary">
                            {currentQuestion.score}%
                          </span>
                        </div>
                      )}
                    </div>
                    <p className="text-muted-foreground whitespace-pre-wrap">
                      {currentQuestion.ai_feedback}
                    </p>
                  </div>
                )}

                {/* Navigation */}
                <div className="flex justify-between pt-4">
                  <Button
                    variant="ghost"
                    onClick={() => setCurrentIndex(prev => Math.max(0, prev - 1))}
                    disabled={currentIndex === 0}
                  >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Previous
                  </Button>

                  {currentIndex < questions.length - 1 ? (
                    <Button
                      variant="hero"
                      onClick={() => setCurrentIndex(prev => prev + 1)}
                    >
                      Next Question
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  ) : (
                    <Button variant="hero" onClick={() => navigate("/dashboard")}>
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Finish Review
                    </Button>
                  )}
                </div>
              </div>
            ) : (
              <div className="grid lg:grid-cols-2 gap-8">
                {/* Video Recording Section */}
                <div className="space-y-4">
                  <h3 className="font-heading text-lg font-semibold flex items-center gap-2">
                    <Video className="w-5 h-5 text-primary" />
                    Record Your Response
                  </h3>
                  <VideoRecorder
                    onRecordingComplete={handleRecordingComplete}
                    isRecording={isRecording}
                    onStartRecording={() => setIsRecording(true)}
                    onStopRecording={() => setIsRecording(false)}
                  />
                  {recordedBlob && (
                    <div className="flex items-center gap-2 p-3 rounded-lg bg-primary/10 text-primary text-sm">
                      <CheckCircle className="w-4 h-4" />
                      Video recorded and ready to submit
                    </div>
                  )}
                </div>

                {/* Text Answer Section */}
                <div className="glass rounded-2xl p-8">
                  <h3 className="font-heading text-lg font-semibold mb-4">Your Written Answer</h3>
                  <Textarea
                    placeholder="Type your answer here... (This will also be evaluated by AI)"
                    value={answer}
                    onChange={(e) => setAnswer(e.target.value)}
                    className="min-h-[200px] bg-secondary/50 border-border resize-none mb-6"
                  />

                  <div className="flex justify-between">
                    <Button
                      variant="ghost"
                      onClick={() => setCurrentIndex(prev => Math.max(0, prev - 1))}
                      disabled={currentIndex === 0}
                    >
                      <ArrowLeft className="w-4 h-4 mr-2" />
                      Previous
                    </Button>

                    <Button
                      variant="hero"
                      onClick={handleSubmitAnswer}
                      disabled={isSubmitting || !answer.trim() || isRecording}
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin mr-2" />
                          {isUploading ? "Uploading..." : "Analyzing..."}
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4 mr-2" />
                          Submit Answer
                          {recordedBlob && (
                            <Upload className="w-4 h-4 ml-1" />
                          )}
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        ) : null}
      </main>
    </div>
  );
};

export default Interview;
