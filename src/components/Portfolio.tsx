import { useState } from 'react';
import { resumeData } from '@/data/resume';

export const Portfolio = () => {
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  const handleImageClick = (imageSrc: string) => {
    setLightboxImage(imageSrc);
  };

  const handleCloseLightbox = () => {
    setLightboxImage(null);
  };

  const renderCaseCard = (caseItem: typeof resumeData.portfolio[0]['cases'][0]) => {
    return (
      <div 
        key={caseItem.title}
        className="flex-shrink-0 w-80 glass-card rounded-2xl p-5 glass-card-hover transition-all duration-300"
      >
        <div className="flex-1">
          <h4 className="text-base font-semibold text-primary mb-2 line-clamp-2">
            {caseItem.title}
          </h4>
          <p className="text-textLight text-sm line-clamp-2">
            {caseItem.description}
          </p>
        </div>
        <div className="mt-4">
          {caseItem.items.length === 1 ? (
            <div 
              className="rounded-xl overflow-hidden cursor-pointer"
              onClick={() => handleImageClick(caseItem.items[0].image)}
            >
              <img
                src={caseItem.items[0].image}
                alt={caseItem.title}
                className="w-full h-40 object-contain"
                loading="lazy"
              />
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-2">
              {caseItem.items.map((item, itemIndex) => (
                <div 
                  key={itemIndex}
                  className="rounded-xl overflow-hidden cursor-pointer"
                  onClick={() => handleImageClick(item.image)}
                >
                  <img
                    src={item.image}
                    alt={item.caption}
                    className="w-full h-24 object-contain"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderContentStrategyCard = (caseItem: typeof resumeData.portfolio[0]['cases'][0]) => {
    return (
      <div 
        key={caseItem.title}
        className="flex-shrink-0 w-64 glass-card rounded-2xl p-4 glass-card-hover transition-all duration-300"
      >
        <div className="flex-1">
          <h4 className="text-sm font-semibold text-primary mb-1 line-clamp-1">
            {caseItem.title}
          </h4>
          <p className="text-textLight text-xs line-clamp-1">
            {caseItem.description}
          </p>
        </div>
        <div 
          className="mt-3 rounded-xl overflow-hidden cursor-pointer"
          onClick={() => handleImageClick(caseItem.items[0].image)}
        >
          <img
            src={caseItem.items[0].image}
            alt={caseItem.title}
            className="w-full h-20 object-contain"
            loading="lazy"
          />
        </div>
      </div>
    );
  };

  return (
    <section id="portfolio" className="py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="mb-20">
          <span className="text-sm tracking-[0.3em] text-textLight uppercase mb-4 block">
            03
          </span>
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-6">
            个人作品
          </h2>
          <p className="text-lg text-textLight max-w-xl">
            精选传播案例，展现品牌建设与活动传播能力
          </p>
        </div>

        {resumeData.portfolio.map((category, catIndex) => (
          <div 
            key={catIndex}
            className="mb-16"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-primary">
                {category.category}
              </h3>
              <span className="text-sm text-textLight">
                {category.cases.length} 个案例
              </span>
            </div>

            <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x">
              {category.cases.map((caseItem) => (
                category.category === "内容策略" 
                  ? renderContentStrategyCard(caseItem)
                  : renderCaseCard(caseItem)
              ))}
            </div>
          </div>
        ))}
      </div>

      {lightboxImage && (
        <div 
          className="fixed inset-0 bg-black/90 backdrop-blur-md flex items-center justify-center z-50 cursor-pointer"
          onClick={handleCloseLightbox}
        >
          <img
            src={lightboxImage}
            alt="Full view"
            className="max-w-[90vw] max-h-[90vh] object-contain rounded-xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
          <button 
            className="absolute top-6 right-6 w-12 h-12 glass-card rounded-full flex items-center justify-center text-white hover:text-gray-200 transition-colors"
            onClick={handleCloseLightbox}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      )}
    </section>
  );
};
