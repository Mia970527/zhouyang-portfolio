import { useEffect, useRef, useState } from 'react';
import { Users } from 'lucide-react';
import { resumeData } from '@/data/resume';

const highlightNumbers = (text: string) => {
  return text.replace(/(\d+(?:\+|\.?\d*))/g, '<span class="number-highlight">$1</span>');
};

export const Highlights = () => {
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
    <section ref={sectionRef} className="py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-2 gap-6">
          {resumeData.highlights.map((item, index) => (
            <div
              key={index}
              className={`transition-all duration-700 glass-card rounded-2xl p-6 glass-card-hover ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full glass-card flex items-center justify-center flex-shrink-0">
                  <Users className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-3xl font-bold bg-gradient-to-r from-accent to-blue-400 bg-clip-text text-transparent">{item.number}</span>
                    <span className="text-lg font-semibold text-primary">{item.label}</span>
                  </div>
                  <div className="text-sm text-textLight" dangerouslySetInnerHTML={{ __html: highlightNumbers(item.description) }}></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
