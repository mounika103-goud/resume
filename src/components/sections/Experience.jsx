import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';

const experienceData = [
  {
    role: "AI Developer Intern",
    company: "247 PHARMED",
    period: "Mar 2025 - Jun 2025",
    description: [
      "Designed and developed a full-stack healthcare web application using Django that automated patient diagnosis, service scheduling, billing, and discount workflows.",
      "Implemented user authentication and role-based access controls integrating MySQL and PostgreSQL databases.",
      "Built responsive, user-friendly interfaces using HTML, CSS, JavaScript, and Bootstrap.",
      "Collaborated using Git and unit-testing tools, leading to stable releases and smoother deployment."
    ]
  },
  {
    role: "AI Developer Intern",
    company: "VISWAM.AI",
    period: "2025",
    description: [
      "Developed AI/ML solutions in Python by preprocessing data with Pandas and training custom scikit-learn models.",
      "Fine-tuned models using GridSearchCV and performed error analysis to increase accuracy and scalability. ",
      "Deployed production-ready AI systems on AWS using Docker containers and automated CI/CD pipelines.",
      "Engaged in Agile teams and contributed to open-source via Git, conducting code reviews and documentation."
    ]
  },
  {
    role: "Intern",
    company: "Tanvox Technologies",
    period: "2024",
    description: [
      "Collaborated on technical projects and developed hands-on skills in software engineering and development workflows.",
      "Gained practical experience exploring full-stack tools and contributing to collaborative team environments."
    ]
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold">Experience</h2>
            <div className="h-[2px] bg-border flex-1 ml-4" />
          </div>

          <div className="space-y-8">
            {experienceData.map((job, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-card border border-border p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group"
              >
                <div className="absolute top-0 left-0 w-1 h-full bg-primary/20 group-hover:bg-primary transition-colors" />
                <div className="flex flex-col md:flex-row md:justify-between mb-6 gap-4">
                  <div>
                    <h3 className="text-2xl font-bold flex items-center gap-2">
                       <Briefcase className="w-5 h-5 text-primary" /> {job.role}
                    </h3>
                    <p className="text-lg text-primary font-medium mt-1">{job.company}</p>
                  </div>
                  <div className="text-sm font-semibold px-4 py-2 bg-secondary text-secondary-foreground rounded-full w-fit h-fit">
                    {job.period}
                  </div>
                </div>
                
                <ul className="space-y-3">
                  {job.description.map((item, idx) => (
                    <li key={idx} className="text-muted-foreground flex items-start gap-2">
                      <span className="text-primary mt-1.5">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
