import { useEffect, useRef, useState } from 'react';
import { Palette, Bot, Globe } from 'lucide-react';
import { resumeData } from '@/data/resume';

export const Skills = () => {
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

  const skillCategories = [
    {
      title: '基础设计',
      icon: Palette,
      skills: resumeData.skills.design,
    },
    {
      title: 'AI赋能',
      icon: Bot,
      skills: resumeData.skills.aiTools,
    },
    {
      title: '语言能力',
      icon: Globe,
      skills: resumeData.skills.languages,
    },
  ];

  return (
    <section ref={sectionRef} id="skills" className="py-32">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className={`mb-20 transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <span className="text-sm tracking-[0.3em] text-textLight uppercase mb-4 block">
            04
          </span>
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-6">
            技能
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className={`transition-all duration-700 glass-card rounded-2xl p-6 glass-card-hover ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full glass-card flex items-center justify-center">
                  <category.icon className="w-5 h-5 text-accent" />
                </div>
                <h3 className="text-lg font-semibold text-primary">{category.title}</h3>
              </div>

              <ul className="space-y-3">
                {category.skills.map((skill: string, sIndex: number) => (
                  <li key={sIndex} className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-accent"></div>
                    <span className="text-textLight">{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
