import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { InteractiveGarmentPhoto } from './InteractiveGarmentPhoto';

export const InteractiveLookbook: React.FC = () => {
  const { lookbook, products, setSelectedProduct } = useStore();

  return (
    <section id="lookbook" className="py-14 sm:py-28 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="max-w-2xl mb-8 sm:mb-12"
        >
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#5B162C] mb-2.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>ინტერაქტიული ლუქბუქი</span>
          </div>
          <h2 className="font-serif-ka text-2xl sm:text-4xl lg:text-5xl font-bold text-[#191416] leading-tight">
            მიიტანე მაუსი სამოსზე და{' '}
            <span className="text-[#5B162C]">იგრძენი დეტალები</span>
          </h2>
          <p className="text-[#5C5155] mt-2.5 text-xs sm:text-base">
            <span className="hidden md:inline">
              ყოველგვარი ზედმეტი ჩარჩოს გარეშე — უბრალოდ გაატარე მაუსი მაისურზე
              ან ჩანთაზე და დააკლიკე დეტალური ფანჯრის გასახსნელად.
            </span>
            <span className="md:hidden">
              გადაფურცლე გვერდით და შეეხე მაისურს ან ჩანთას დეტალების სანახავად.
            </span>
          </p>
        </motion.div>

        {/* Mobile Swipeable Carousel / Desktop 3-Column Editorial Grid */}
        <div className="flex sm:grid overflow-x-auto sm:overflow-visible snap-x snap-mandatory no-scrollbar gap-4 sm:gap-7 -mx-4 px-4 sm:mx-0 sm:px-0 pb-2 sm:pb-0 sm:grid-cols-2 lg:grid-cols-3">
          {lookbook.map((scene, idx) => (
            <motion.div
              key={scene.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.6,
                delay: (idx % 3) * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -8 }}
              className="w-[80vw] max-w-[330px] sm:w-auto sm:max-w-none shrink-0 snap-center group relative rounded-[1.8rem] sm:rounded-[2.2rem] overflow-hidden bg-[#EFE6DC] shadow-[0_14px_40px_rgba(25,20,22,0.08)] hover:shadow-[0_30px_75px_rgba(91,22,44,0.2)] transition-shadow duration-500 border-2 border-white"
            >
              <div className="relative aspect-[3/4]">
                <InteractiveGarmentPhoto
                  image={scene.image}
                  alt={scene.title}
                  zones={scene.zones}
                  products={products}
                  onSelectProduct={(p) => setSelectedProduct(p)}
                  className="w-full h-full"
                />

                {/* Top Location Pill */}
                <div className="pointer-events-none absolute top-4 left-4 z-20 px-3 py-1 rounded-full bg-white/88 backdrop-blur-md text-[11px] font-semibold text-[#5B162C] shadow-sm">
                  {scene.location}
                </div>

                {/* Subtle Bottom Title Strip */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black/65 via-black/20 to-transparent text-white z-20">
                  <div className="font-serif-ka text-lg font-semibold leading-tight">
                    {scene.title}
                  </div>
                  <div className="text-[11px] text-white/80 mt-0.5">
                    {scene.zones.length > 1
                      ? 'მაისური & ჩანთა — დააკლიკე სასურველს'
                      : 'მაისური — დააკლიკე დეტალებისთვის'}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
