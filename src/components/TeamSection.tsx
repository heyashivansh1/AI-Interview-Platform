import { motion } from "framer-motion";
import { Github, Linkedin } from "lucide-react";

const teamMembers = [
  {
    name: "Shivansh Srivastava",
    rollNo: "2200100100326",
    role: "Full Stack Developer",
  },
  {
    name: "Shivansh Tiwari",
    rollNo: "2200100100327",
    role: "Frontend Developer",
  },
  {
    name: "Shivansh Tripathi",
    rollNo: "2200100100328",
    role: "Backend Developer",
  },
  {
    name: "Shreyash Singh Kushwaha",
    rollNo: "200100100333",
    role: "AI/ML Engineer",
  },
];

const TeamSection = () => {
  return (
    <section id="team" className="py-24 relative bg-secondary/30">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Our Team</span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold mt-4 mb-6">
            Meet the <span className="text-gradient">Developers</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            B.Tech CSE students from United College of Engineering & Research, Prayagraj
          </p>
        </motion.div>

        {/* Team Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {teamMembers.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group p-6 rounded-2xl glass text-center hover:glow-primary transition-all duration-500"
            >
              {/* Avatar Placeholder */}
              <div className="w-24 h-24 rounded-full mx-auto mb-4 bg-gradient-to-br from-primary to-accent flex items-center justify-center text-3xl font-bold text-primary-foreground">
                {member.name.split(" ").map(n => n[0]).join("")}
              </div>
              
              <h3 className="font-heading text-lg font-semibold text-foreground mb-1">
                {member.name}
              </h3>
              <p className="text-primary text-sm font-medium mb-2">{member.role}</p>
              <p className="text-muted-foreground text-xs mb-4">Roll No: {member.rollNo}</p>
              
              {/* Social Links */}
              <div className="flex items-center justify-center gap-3">
                <a
                  href="#"
                  className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-primary/20 transition-colors"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href="#"
                  className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-primary/20 transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Supervisor */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 text-center"
        >
          <div className="inline-block p-6 rounded-2xl glass">
            <p className="text-muted-foreground text-sm mb-2">Under the Supervision of</p>
            <h4 className="font-heading text-xl font-semibold text-foreground">
              Mr. Shashi Mauli Tripathi
            </h4>
            <p className="text-primary text-sm">Associate/Assistant Professor</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TeamSection;
