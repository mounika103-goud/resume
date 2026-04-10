import React from 'react';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="py-8 bg-muted/50 border-t border-border mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-center md:text-left">
          <p className="text-sm text-muted-foreground">
            &copy; {currentYear} Mounika Udathala. All rights reserved.
          </p>
        </div>
        <div className="flex gap-6">
          <span className="text-sm text-muted-foreground">
            Built with React & Tailwind CSS
          </span>
        </div>
      </div>
    </footer>
  );
}
