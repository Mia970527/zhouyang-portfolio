import { useEffect, useRef, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { resumeData } from '@/data/resume';

const highlightNumbers = (text: string) => {
  return text.replace(/(\d+(?:\+|\.?\d*))/g, '<span class="number-highlight">$1</span>');
};

export const Experience = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="experience" className="py-32">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className={`mb-20 transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <span className="text-sm tracking-[0.3em] text-textLight uppercase mb-4 block">
            01
          </span>
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-6">
            工作经历
          </h2>
        </div>

        <div className="space-y-8">
          {resumeData.experience.map((exp, index) => (
            <div
              key={index}
              className={`transition-all duration-700 glass-card rounded-2xl p-8 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              <div className="flex flex-col lg:flex-row gap-8">
                <div className="lg:w-1/4 flex-shrink-0">
                  <span className="text-sm text-textLight font-mono">{exp.period}</span>
                </div>
                
                <div className="lg:w-3/4">
                  <div className="flex flex-wrap items-center gap-4 mb-4">
                    <h3 className="text-2xl font-bold text-primary">{exp.company}</h3>
                    <span className="px-3 py-1 glass-card text-textLight text-sm font-medium rounded-full">
                      {exp.position}
                    </span>
                  </div>
                  
                  <p className="text-textLight mb-6" dangerouslySetInnerHTML={{ __html: highlightNumbers(exp.description) }}></p>
                  
                  {exp.sections && exp.sections.map((section, sIndex) => (
                    <div key={sIndex} className="mb-8 last:mb-0">
                      <h4 className="text-lg font-semibold text-primary mb-4">{section.title}</h4>
                      <ul className="space-y-3">
                        {section.items.map((item, iIndex) => (
                          <li key={iIndex} className="flex items-start gap-3">
                            <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                            <p className="text-textLight" dangerouslySetInnerHTML={{ __html: highlightNumbers(item) }}></p>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
