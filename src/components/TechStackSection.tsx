import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

const technologies = [
  {
    name: "React + Vite",
    description: "Fast development & modern UI",
    category: "Frontend",
    url: "https://react.dev",
  },
  {
    name: "Tailwind CSS",
    description: "Modern responsive styling",
    category: "Frontend",
    url: "https://tailwindcss.com",
  },
  {
    name: "TypeScript",
    description: "Type-safe development",
    category: "Frontend",
    url: "https://www.typescriptlang.org",
  },
  {
    name: "Gemini AI",
    description: "AI question generation & feedback",
    category: "AI",
    url: "https://ai.google.dev",
  },
  {
    name: "Supabase",
    description: "Authentication & database",
    category: "Backend",
    url: "https://supabase.com",
  },
  {
    name: "PostgreSQL",
    description: "Reliable database storage",
    category: "Database",
    url: "https://www.postgresql.org",
  },
  {
    name: "Edge Functions",
    description: "Serverless backend logic",
    category: "Backend",
    url: "https://supabase.com/docs/guides/functions",
  },
  {
    name: "Framer Motion",
    description: "Smooth animations",
    category: "UI",
    url: "https://www.framer.com/motion",
  },
];

const categoryColors: Record<string, string> = {
  Frontend: "from-primary/20 to-primary/10 border-primary/30 hover:border-primary",
  AI: "from-accent/20 to-accent/10 border-accent/30 hover:border-accent",
  Backend: "from-green-500/20 to-green-500/10 border-green-500/30 hover:border-green-500",
  Database: "from-blue-500/20 to-blue-500/10 border-blue-500/30 hover:border-blue-500",
  UI: "from-pink-500/20 to-pink-500/10 border-pink-500/30 hover:border-pink-500",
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
            <motion.a
              key={index}
              href={tech.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className={`group p-6 rounded-xl bg-gradient-to-br ${categoryColors[tech.category]} border backdrop-blur-sm hover:scale-105 transition-all duration-300 cursor-pointer`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  {tech.category}
                </span>
                <ExternalLink className="w-3 h-3 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <h3 className="font-heading text-lg font-semibold text-foreground mt-2 mb-1">
                {tech.name}
              </h3>
              <p className="text-sm text-muted-foreground">
                {tech.description}
              </p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStackSection;
