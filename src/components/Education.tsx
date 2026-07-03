import { useEffect, useRef, useState } from 'react';
import { GraduationCap } from 'lucide-react';
import { resumeData } from '@/data/resume';

export const Education = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="education" className="py-32">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className={`mb-20 transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <span className="text-sm tracking-[0.3em] text-textLight uppercase mb-4 block">
            02
          </span>
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-6">
            教育背景
          </h2>
        </div>

        <div className="space-y-6">
          {resumeData.education.map((edu, index) => (
            <div
              key={index}
              className={`flex flex-col md:flex-row md:items-center gap-6 md:gap-12 transition-all duration-700 glass-card rounded-2xl p-6 glass-card-hover ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="w-16 h-16 rounded-full glass-card flex items-center justify-center flex-shrink-0">
                <GraduationCap className="w-8 h-8 text-accent" />
              </div>
              
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-4 mb-2">
                  <h3 className="text-xl font-bold text-primary">{edu.school}</h3>
                  <span className="px-3 py-1 bg-accent/10 text-accent text-sm font-medium rounded-full">
                    {edu.achievement}
                  </span>
                </div>
                <p className="text-textLight">{edu.degree}</p>
              </div>
              
              <div className="text-sm text-textLight font-mono">
                {edu.period}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
