import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Code as Github, Briefcase as Linkedin, Send, Phone } from 'lucide-react';
import { Button } from '../ui/Button';

export default function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thanks for reaching out! I will get back to you soon.");
  };

  return (
    <section id="contact" className="py-24 bg-muted/30">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Get In Touch</h2>
          <p className="text-lg text-muted-foreground mb-12">
            Seeking a dynamic, collaborative environment that fosters continuous learning while enabling meaningful contributions to impactful projects. Let's connect!
          </p>

          <div className="bg-card border border-border p-8 md:p-12 rounded-3xl shadow-sm text-left">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium">Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    placeholder="Your Name"
                    required
                    className="w-full flex h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium">Email</label>
                  <input 
                    type="email" 
                    id="email" 
                    placeholder="your.email@example.com"
                    required
                    className="w-full flex h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium">Message</label>
                <textarea 
                  id="message" 
                  rows="5"
                  placeholder="Hello Mounika, I'd like to discuss..."
                  required
                  className="w-full flex rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 resize-none"
                />
              </div>
              <Button type="submit" size="lg" className="w-full sm:w-auto gap-2">
                Send Message <Send className="w-4 h-4 text-xs" />
              </Button>
            </form>
            
            <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex flex-col gap-2 text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  <a href="mailto:udathalamounika103@gmail.com" className="hover:text-primary transition-colors">
                    udathalamounika103@gmail.com
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  <span>+91 8317503664</span>
                </div>
                <div className="flex items-center gap-2 text-sm pt-1">
                  <span>📍 Hyderabad, Telangana</span>
                </div>
              </div>
              <div className="flex gap-4">
                <a href="https://github.com/mounika103-goudgit" target="_blank" rel="noopener noreferrer" className="p-2 border border-border rounded-full hover:bg-accent text-muted-foreground hover:text-foreground transition-colors">
                  <Github className="w-5 h-5" />
                  <span className="sr-only">GitHub</span>
                </a>
                <a href="https://www.linkedin.com/in/mounika103" target="_blank" rel="noopener noreferrer" className="p-2 border border-border rounded-full hover:bg-accent text-muted-foreground hover:text-foreground transition-colors">
                  <Linkedin className="w-5 h-5" />
                  <span className="sr-only">LinkedIn</span>
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
