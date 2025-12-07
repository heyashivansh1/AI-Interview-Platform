import { motion } from "framer-motion";

const technologies = [
  {
    name: "Next.js",
    description: "Server-side rendering & routing",
    category: "Frontend",
  },
  {
    name: "React",
    description: "Dynamic UI components",
    category: "Frontend",
  },
  {
    name: "Tailwind CSS",
    description: "Modern responsive styling",
    category: "Frontend",
  },
  {
    name: "Gemini AI",
    description: "AI question generation & feedback",
    category: "AI",
  },
  {
    name: "Clerk",
    description: "Secure authentication",
    category: "Auth",
  },
  {
    name: "PostgreSQL",
    description: "Reliable database storage",
    category: "Database",
  },
  {
    name: "Drizzle ORM",
    description: "Type-safe database queries",
    category: "Backend",
  },
  {
    name: "MediaRecorder API",
    description: "Browser video capture",
    category: "Video",
  },
];

const categoryColors: Record<string, string> = {
  Frontend: "from-primary/20 to-primary/10 border-primary/30",
  AI: "from-accent/20 to-accent/10 border-accent/30",
  Auth: "from-green-500/20 to-green-500/10 border-green-500/30",
  Database: "from-blue-500/20 to-blue-500/10 border-blue-500/30",
  Backend: "from-orange-500/20 to-orange-500/10 border-orange-500/30",
  Video: "from-pink-500/20 to-pink-500/10 border-pink-500/30",
};

const TechStackSection = () => {
  return (
    <section id="tech-stack" className="py-24 relative">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Technology</span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold mt-4 mb-6">
            Built with <span className="text-gradient">Modern Stack</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            We use cutting-edge technologies to deliver a fast, secure, and reliable platform.
          </p>
        </motion.div>

        {/* Tech Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {technologies.map((tech, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className={`p-6 rounded-xl bg-gradient-to-br ${categoryColors[tech.category]} border backdrop-blur-sm hover:scale-105 transition-transform duration-300`}
            >
              <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                {tech.category}
              </span>
              <h3 className="font-heading text-lg font-semibold text-foreground mt-2 mb-1">
                {tech.name}
              </h3>
              <p className="text-sm text-muted-foreground">
                {tech.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStackSection;
