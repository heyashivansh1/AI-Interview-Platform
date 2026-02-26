import { motion } from "framer-motion";
import { UserPlus, Settings, Video, Award, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useAuthModal } from "@/contexts/AuthModalContext";

const steps = [
  {
    number: "01",
    icon: UserPlus,
    title: "Create Account",
    description: "Sign up securely with our authentication system in seconds.",
  },
  {
    number: "02",
    icon: Settings,
    title: "Select Your Domain",
    description: "Choose your interview type - Technical, HR, or domain-specific.",
  },
  {
    number: "03",
    icon: Video,
    title: "Start Interview",
    description: "Answer AI-generated questions tailored to your role and experience.",
  },
  {
    number: "04",
    icon: Award,
    title: "Get Feedback",
    description: "Receive instant AI analysis with tips for improvement.",
  },
];

const HowItWorksSection = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { openAuthModal } = useAuthModal();

  const handleGetStarted = () => {
    if (user) {
      navigate("/dashboard");
    } else {
      openAuthModal();
    }
  };

  return (
    <section id="how-it-works" className="py-24 relative bg-secondary/30">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">How It Works</span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold mt-4 mb-6">
            Start Practicing in <span className="text-gradient">Four Simple Steps</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Our streamlined process gets you from sign-up to interview practice in minutes.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="relative"
            >
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-14 left-1/2 w-full h-px bg-gradient-to-r from-primary/50 to-accent/50" />
              )}
              
              <div className="relative z-10 text-center">
                {/* Step Number */}
                <div className="relative inline-block mb-6">
                  <div className="w-28 h-28 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mx-auto border border-border hover:scale-105 transition-transform cursor-pointer">
                    <step.icon className="w-12 h-12 text-primary" />
                  </div>
                  <span className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-sm font-bold text-primary-foreground">
                    {step.number}
                  </span>
                </div>
                
                <h3 className="font-heading text-xl font-semibold mb-3 text-foreground">
                  {step.title}
                </h3>
                <p className="text-muted-foreground">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-16"
        >
          <Button variant="hero" size="xl" className="group" onClick={handleGetStarted}>
            Get Started Now
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
