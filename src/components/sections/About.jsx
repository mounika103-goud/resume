import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">About Me</h2>
            <div className="h-[2px] bg-border flex-1 ml-4" />
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div className="space-y-6 text-lg text-muted-foreground">
              <p>
                As a Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning, I hold a strong foundation in AI-driven application development, NLP, neural networks, and full-stack technologies. 
              </p>
              <p>
                I am deeply passionate about applying my technical expertise to solve real-world challenges through research-oriented and innovative development. Whether it's training custom Scikit-learn models or building scalable full-stack applications, I thrive at the intersection of data and dynamic user experiences.
              </p>
              <p>
                Currently, my goal is to engage in a collaborative environment that fosters continuous learning while enabling meaningful contributions to impactful projects and professional growth.
              </p>
            </div>
            
            <div className="space-y-6">
              <div className="bg-card border border-border p-8 rounded-2xl shadow-sm relative group overflow-hidden">
                <div className="absolute inset-0 bg-primary/5 group-hover:bg-primary/10 transition-colors duration-500" />
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-3 bg-primary/10 text-primary rounded-xl">
                      <GraduationCap className="w-6 h-6" />
                    </div>
                    <h3 className="text-2xl font-bold text-foreground">Education</h3>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <h4 className="text-lg font-semibold text-foreground">Bachelor of Technology</h4>
                      <p className="text-primary font-medium">Computer Science & Engineering (AI & ML)</p>
                      <p className="text-sm mt-1">Sphoorthy Engineering College, Hyderabad</p>
                      <p className="text-sm text-foreground mb-1">GPA: 7.92</p>
                      <div className="flex justify-between items-center text-sm text-muted-foreground">
                        <span>2022 - 2026</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
