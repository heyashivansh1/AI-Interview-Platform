import { motion } from "framer-motion";
import { Brain, Video, MessageSquare, BarChart3, Shield, Clock } from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "AI Question Generation",
    description: "Dynamic interview questions tailored to your domain using Gemini AI technology.",
  },
  {
    icon: Video,
    title: "Real-time Video Recording",
    description: "Practice with webcam recording to simulate authentic interview experiences.",
  },
  {
    icon: MessageSquare,
    title: "Instant AI Feedback",
    description: "Receive detailed performance analysis and improvement suggestions instantly.",
  },
  {
    icon: BarChart3,
    title: "Performance Analytics",
    description: "Track your progress with comprehensive metrics and insights over time.",
  },
  {
    icon: Shield,
    title: "Secure Authentication",
    description: "Your data is protected with enterprise-grade security powered by Clerk.",
  },
  {
    icon: Clock,
    title: "Practice Anytime",
    description: "Access the platform 24/7 from anywhere to prepare at your convenience.",
  },
];

const FeaturesSection = () => {
  return (
    <section id="features" className="py-24 relative">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Features</span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold mt-4 mb-6">
            Everything You Need to <span className="text-gradient">Ace Your Interview</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Our comprehensive platform combines cutting-edge AI with intuitive design to deliver 
            the most effective interview preparation experience.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group p-8 rounded-2xl glass hover:bg-card/80 transition-all duration-500 hover:glow-primary"
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <feature.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-heading text-xl font-semibold mb-3 text-foreground">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
