import React from 'react';
import { motion } from 'framer-motion';
import { Code as Github, ExternalLink } from 'lucide-react';
import { Button } from '../ui/Button';

const projectsData = [
  {
    title: "PhishGuard AI",
    description: "An intelligent ML framework utilizing a five-layer detection architecture (Random forest, pattern analysis, WHOIS domain age) to detect zero-day phishing attacks. Achieved 97.06% model accuracy with real-time threat intelligence and JWT Auth.",
    tech: ["Python", "Random Forest", "React", "Express.js", "MongoDB", "FastAPI"],
    features: "5-layer detection, 97%+ Accuracy, RBAC, REST API.",
    github: "#",
    demo: "#",
    gradient: "from-indigo-500/20 to-cyan-500/20"
  },
  {
    title: "Intelligent Air Quality Prediction",
    description: "A Streamlit-based ML web application that predicts AQI levels using real-time environmental data collected via API integration.",
    tech: ["Python", "Pandas", "Scikit-learn", "Streamlit", "Matplotlib"],
    features: "Interactive dashboard, personalized health advisory, accurate forecasting.",
    github: "#",
    demo: "#",
    gradient: "from-emerald-500/20 to-teal-500/20"
  },
  {
    title: "Fake News Detection System",
    description: "A supervised NLP-based text classification system designed to automatically detect and flag misleading or false news articles.",
    tech: ["Python", "NLP", "TF-IDF Vectorization", "Scikit-learn", "Logistic Regression"],
    features: "Text cleaning pipeline, tokenization, accuracy evaluation models.",
    github: "#",
    demo: "#",
    gradient: "from-blue-500/20 to-purple-500/20"
  },
  {
    title: "Smart Domestic Waste Management",
    description: "An IoT-based waste management system utilizing ultrasonic sensors to continuously monitor bin fill levels, preventing overflow.",
    tech: ["IoT", "Ultrasonic Sensors", "Data Analytics"],
    features: "Real-time tracking, optimized pickup routing, sustainable insights.",
    github: "#",
    demo: "#",
    gradient: "from-orange-500/20 to-red-500/20"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold">Featured Projects</h2>
            <div className="h-[2px] bg-border flex-1 ml-4" />
          </div>

          <div className="space-y-16">
            {projectsData.map((project, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`flex flex-col lg:flex-row gap-8 items-center ${index % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
              >
                {/* Project Image Placeholder (Gradient Box) */}
                <div className={`w-full lg:w-1/2 aspect-video rounded-2xl bg-gradient-to-br ${project.gradient} border border-border shadow-md overflow-hidden relative group p-6 flex flex-col justify-center`}>
                   <div className="absolute inset-0 bg-background/50 backdrop-blur-[2px] group-hover:backdrop-blur-0 transition-all duration-500" />
                   <div className="relative z-10 w-full h-full bg-background rounded-xl border border-white/10 shadow-xl overflow-hidden flex flex-col pt-4">
                      {/* Faux browser bar */}
                      <div className="flex gap-1.5 px-4 pb-4 border-b border-border">
                        <div className="w-3 h-3 rounded-full bg-destructive/80" />
                        <div className="w-3 h-3 rounded-full bg-orange-400/80" />
                        <div className="w-3 h-3 rounded-full bg-emerald-400/80" />
                      </div>
                      <div className="flex-1 flex flex-col items-center justify-center p-6 text-center text-muted-foreground group-hover:scale-105 transition-transform duration-700">
                        <span className="text-xl font-semibold opacity-50">{project.title}</span>
                        <span className="text-sm mt-2 opacity-30">Interactive Preview</span>
                      </div>
                   </div>
                </div>

                {/* Project Info */}
                <div className="w-full lg:w-1/2 space-y-6">
                  <h3 className="text-2xl sm:text-3xl font-bold">{project.title}</h3>
                  <div className="bg-card border border-border p-6 rounded-xl shadow-sm text-card-foreground text-md leading-relaxed relative z-20">
                    <p>{project.description}</p>
                    <p className="mt-4 text-sm font-medium">
                      <span className="text-primary font-bold">Key Aspects:</span> {project.features}
                    </p>
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t, idx) => (
                      <span key={idx} className="text-sm font-medium px-2 py-1 bg-secondary text-secondary-foreground rounded-md tracking-wide">
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-4 pt-4">
                    <a href={project.github} target="_blank" rel="noopener noreferrer">
                      <Button variant="outline" className="gap-2">
                        <Github className="w-4 h-4" /> Code
                      </Button>
                    </a>
                    <a href={project.demo} target="_blank" rel="noopener noreferrer">
                      <Button className="gap-2">
                        <ExternalLink className="w-4 h-4" /> View Project
                      </Button>
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
