import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Database, Wrench } from 'lucide-react';

const skillsData = [
  {
    category: "Full Stack & Core Programming",
    icon: <Code2 className="w-6 h-6" />,
    items: ["Python", "Java", "C", "React", "Django", "MERN Stack", "JavaScript", "HTML/CSS"]
  },
  {
    category: "Data Science & ML",
    icon: <Database className="w-6 h-6" />,
    items: ["Pandas", "NumPy", "Scikit-learn", "Matplotlib", "Seaborn", "NLP", "Neural Networks"]
  },
  {
    category: "Tools & Databases",
    icon: <Wrench className="w-6 h-6" />,
    items: ["PostgreSQL", "MySQL", "Git", "GitHub", "Docker", "AWS", "Jupyter Notebook"]
  }
];

export default function Skills() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <section id="skills" className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold">Skills Overview</h2>
            <div className="h-[2px] bg-border flex-1 ml-4" />
          </div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="grid md:grid-cols-3 gap-8"
          >
            {skillsData.map((skillGroup, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="bg-card border border-border p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-6">
                  {skillGroup.icon}
                </div>
                <h3 className="text-xl font-bold mb-4">{skillGroup.category}</h3>
                <div className="flex flex-wrap gap-2">
                  {skillGroup.items.map((skill, idx) => (
                    <span 
                      key={idx}
                      className="px-3 py-1.5 bg-secondary text-secondary-foreground text-sm font-medium rounded-lg hover:scale-105 transition-transform cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
