import { useEffect, useRef, useState } from 'react';
import { Mail, Phone, ArrowRight } from 'lucide-react';
import { resumeData } from '@/data/resume';

const navItems = [
  { label: '工作经历', href: '#experience', number: '01' },
  { label: '教育背景', href: '#education', number: '02' },
  { label: '个人作品', href: '#portfolio', number: '03' },
  { label: '技能', href: '#skills', number: '04' },
  { label: '联系方式', href: '#contact', number: '05' },
];

export const Hero = () => {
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

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section ref={sectionRef} id="hero" className="min-h-screen flex items-center relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-bg via-bgLight to-blue-50"></div>
      
      <div className="absolute top-20 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-1/4 w-80 h-80 bg-blue-200/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>

      <div className="relative z-10 w-full lg:w-1/2 flex flex-col justify-center px-6 md:px-12 lg:px-20 py-20">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold gradient-text leading-tight mb-6">
            {resumeData.name}
          </h1>
          
          <div className="flex flex-wrap gap-3 mb-8">
            <span className="px-4 py-2 bg-primary text-white text-sm font-medium rounded-full shadow-lg">
              {resumeData.title}
            </span>
            <span className="px-4 py-2 glass-card text-textLight text-sm font-medium rounded-full">
              {resumeData.subtitle}
            </span>
          </div>

          <div className="space-y-4 mb-12">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="flex items-center gap-4 group py-3 px-4 rounded-2xl hover:glass-card transition-all duration-300"
              >
                <span className="text-textLight text-sm font-mono w-8">{item.number}</span>
                <span className="text-xl font-medium text-primary group-hover:text-accent transition-colors">
                  {item.label}
                </span>
                <ArrowRight className="w-5 h-5 text-textLight group-hover:text-accent group-hover:translate-x-2 transition-all" />
              </a>
            ))}
          </div>

          <div className="flex items-center gap-6">
            <a href={`mailto:${resumeData.contact.email}`} className="flex items-center gap-2 text-textLight hover:text-accent transition-colors">
              <Mail className="w-5 h-5" />
              <span className="text-sm">{resumeData.contact.email}</span>
            </a>
            <a href={`tel:${resumeData.contact.phone}`} className="flex items-center gap-2 text-textLight hover:text-accent transition-colors">
              <Phone className="w-5 h-5" />
              <span className="text-sm">{resumeData.contact.phone}</span>
            </a>
          </div>
        </div>
      </div>

      <div className="hidden lg:block w-1/2 relative">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative">
            <div className="absolute inset-0 bg-accent/15 rounded-full blur-3xl animate-pulse"></div>
            <div className="relative w-72 h-72 glass-card rounded-full flex items-center justify-center glow-accent overflow-hidden">
              <img
                src="/images/profile/周洋.jpg"
                alt="周洋"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -top-4 -right-4 w-16 h-16 glass-card rounded-full flex items-center justify-center">
              <span className="text-sm font-semibold text-accent">5+</span>
            </div>
            <div className="absolute -bottom-4 -left-4 w-16 h-16 glass-card rounded-full flex items-center justify-center">
              <span className="text-sm font-semibold text-accent">PR</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
