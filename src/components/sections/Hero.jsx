import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { ArrowRight, Download } from 'lucide-react';
import { Button } from '../ui/Button';

export default function Hero() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative">
        <motion.div 
          variants={container}
          initial="hidden"
          animate="show"
          className="max-w-3xl space-y-8"
        >
          <motion.div variants={item}>
            <span className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary mb-4 text-sm font-semibold tracking-wider">
              AI & ML DEVELOPER
            </span>
          </motion.div>
          
          <motion.h1 
            variants={item}
            className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight"
          >
            Hi, I'm <span className="gradient-text">Mounika</span>.
            <br />
            I build intelligent systems.
          </motion.h1>
          
          <motion.p 
            variants={item}
            className="text-xl sm:text-2xl text-muted-foreground leading-relaxed max-w-2xl"
          >
            A passionate AI & Machine Learning student specializing in natural language processing, predictive modeling, and building dynamic full-stack applications.
          </motion.p>
          
          <motion.div variants={item} className="flex flex-col sm:flex-row gap-4 pt-4">
            <Link to="projects" smooth={true} duration={500} offset={-64}>
              <Button size="lg" className="w-full sm:w-auto gap-2 group">
                View My Work
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="w-full sm:w-auto gap-2">
              <Download className="h-4 w-4" />
              Download Resume
            </Button>
          </motion.div>
        </motion.div>

        {/* Abstract decorative elements */}
        <div className="absolute top-1/2 -inset-x-0 -z-10 -translate-y-1/2 transform-gpu overflow-hidden blur-3xl sm:-top-80">
          <div className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-20 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"></div>
        </div>
      </div>
    </section>
  );
}
