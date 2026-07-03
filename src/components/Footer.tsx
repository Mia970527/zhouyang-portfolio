import { resumeData } from '@/data/resume';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 border-t border-white/20">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full glass-card flex items-center justify-center">
              <span className="text-lg font-bold bg-gradient-to-r from-accent to-blue-400 bg-clip-text text-transparent">Z</span>
            </div>
            <span className="text-sm text-textLight">
              {currentYear} {resumeData.name}. All rights reserved.
            </span>
          </div>
          
          <div className="flex items-center gap-8">
            <span className="text-sm text-textLight">PR & Communications</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
