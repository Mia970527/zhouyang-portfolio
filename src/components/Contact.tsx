import { useEffect, useRef, useState } from 'react';
import { Mail, Phone, MessageCircle, ArrowRight } from 'lucide-react';
import { resumeData } from '@/data/resume';

export const Contact = () => {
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

  const contactMethods = [
    {
      icon: Mail,
      label: 'Email',
      value: resumeData.contact.email,
      href: `mailto:${resumeData.contact.email}`,
    },
    {
      icon: Phone,
      label: 'Phone',
      value: resumeData.contact.phone,
      href: `tel:${resumeData.contact.phone}`,
    },
    {
      icon: MessageCircle,
      label: 'WeChat',
      value: resumeData.contact.wechat,
      href: '#',
    },
  ];

  return (
    <section ref={sectionRef} id="contact" className="py-32">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className={`mb-16 transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <span className="text-sm tracking-[0.3em] text-textLight uppercase mb-4 block">
            05
          </span>
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-6">
            联系方式
          </h2>
          <p className="text-lg text-textLight max-w-xl">
            欢迎联系我，探讨合作机会或交流行业经验
          </p>
        </div>

        <div className={`grid md:grid-cols-3 gap-6 transition-all duration-700 delay-200 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          {contactMethods.map((method, index) => (
            <a
              key={index}
              href={method.href}
              className="flex items-center gap-4 p-6 glass-card rounded-2xl glass-card-hover transition-all group"
            >
              <div className="w-12 h-12 rounded-full glass-card flex items-center justify-center group-hover:bg-accent group-hover:text-white transition-all">
                <method.icon className="w-6 h-6 text-accent group-hover:text-white" />
              </div>
              <div>
                <p className="text-sm text-textLight mb-1">{method.label}</p>
                <p className="text-lg font-semibold text-primary">{method.value}</p>
              </div>
              <ArrowRight className="w-5 h-5 text-textLight group-hover:text-accent group-hover:translate-x-2 transition-all ml-auto" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
