import React from 'react';
import { motion } from 'framer-motion';
import {
  Building2,
  ArrowUpRight,
  Sparkles,
  PackageCheck,
  FileText,
  Percent,
  ShieldCheck,
  MapPin,
  Phone,
  Mail,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

const TikTokIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
  </svg>
);

const InstagramIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

export const SocialAndB2BSection: React.FC = () => {
  const { settings, setIsCheckoutOpen, setIsAdminOpen, addToCart, products } =
    useStore();

  const handleQuickB2B = () => {
    if (products[0]) {
      addToCart(products[0].id, products[0].sizes[0] || 'M', 10);
    }
    setIsCheckoutOpen(true);
  };

  return (
    <>
      {/* B2B Corporate & Wholesale Section */}
      <section id="b2b" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative overflow-hidden rounded-[2.5rem] bg-[#5B162C] text-white p-8 sm:p-12 lg:p-16 shadow-[0_28px_80px_rgba(91,22,44,0.28)]"
          >
            {/* Subtle decorative glow */}
            <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-white/10 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-[#F4B6C2]/15 blur-3xl" />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 space-y-5">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/12 border border-white/20 text-xs font-semibold tracking-wider uppercase">
                  <Building2 className="w-3.5 h-3.5" />
                  <span>B2B & კორპორატიული პარტნიორობა</span>
                </div>

                <h2 className="font-serif-ka text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
                  შეუკვეთე კომპანიისთვის —{' '}
                  <span className="text-[#F8C8D4]">საბითუმო პირობებით</span>
                </h2>

                <p className="text-white/80 text-sm sm:text-base max-w-xl leading-relaxed">
                  „გულიდან“ გთავაზობთ სუფთა და სწრაფ B2B შეკვეთის სისტემას:
                  ინვოისით ანგარიშსწორება, სპეციალური ფასები 10+ ერთეულზე და
                  ინდივიდუალური ქართული დიზაინის დამზადება თქვენი გუნდისთვის ან
                  ივენთისთვის.
                </p>

                <div className="flex flex-wrap gap-3 pt-2">
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={handleQuickB2B}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-[#5B162C] font-bold text-sm shadow-lg hover:bg-[#FAF7F4] transition-colors cursor-pointer"
                  >
                    <span>B2B შეკვეთის გაფორმება</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </motion.button>
                </div>
              </div>

              <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
                {[
                  {
                    icon: Percent,
                    title: `-${settings.b2bDiscountPercent}% საბითუმო ფასდაკლება`,
                    desc: 'ავტომატურად ითვლება კალათაში 10+ მაისურზე ან 15+ ჩანთაზე',
                  },
                  {
                    icon: FileText,
                    title: 'ინვოისი და დღგ-ს საბუთები',
                    desc: 'შეკვეთისას მიუთითეთ კომპანიის დასახელება და საიდენტიფიკაციო კოდი',
                  },
                  {
                    icon: PackageCheck,
                    title: 'სწრაფი ბრენდირებული შეფუთვა',
                    desc: 'სასაჩუქრე შეფუთვა და კურიერული მიწოდება მთელი საქართველოს მასშტაბით',
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="flex items-start gap-3.5 p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15"
                  >
                    <div className="p-2.5 rounded-xl bg-white/15 shrink-0">
                      <item.icon className="w-5 h-5 text-[#F8C8D4]" />
                    </div>
                    <div>
                      <div className="font-semibold text-sm">{item.title}</div>
                      <div className="text-xs text-white/75 mt-0.5 leading-relaxed">
                        {item.desc}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Social Media Integration: TikTok & Instagram */}
      <section id="social" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#5B162C] mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>გამოგვყევი სოციალურ ქსელებში</span>
            </div>
            <h2 className="font-serif-ka text-3xl sm:text-4xl font-bold text-[#191416]">
              ცხოვრება <span className="text-[#5B162C]">გულიდან</span>
            </h2>
            <p className="text-[#5C5155] mt-2.5 text-sm sm:text-base">
              ახალი კოლექციები, კულისები და ყოველდღიური ქართული ინსპირაცია ჩვენს
              TikTok და Instagram გვერდებზე.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* TikTok Card */}
            <motion.a
              href={settings.tiktokUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-[2rem] bg-[#191416] text-white p-7 sm:p-9 shadow-[0_20px_55px_rgba(25,20,22,0.16)] flex flex-col justify-between min-h-[290px]"
            >
              <img
                src="./photos/939310017_1725219552641183_7734996386125066983_n.jpg"
                alt="TikTok @.gulidan"
                className="absolute inset-0 w-full h-full object-cover opacity-30 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#191416] via-[#191416]/75 to-transparent" />

              <div className="relative z-10 flex items-center justify-between">
                <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/12 backdrop-blur-md border border-white/20">
                  <TikTokIcon className="w-4.5 h-4.5" />
                  <span className="text-xs font-bold tracking-wide">TikTok</span>
                </div>
                <span className="p-2.5 rounded-full bg-white/15 group-hover:bg-white group-hover:text-[#191416] transition-colors">
                  <ArrowUpRight className="w-5 h-5" />
                </span>
              </div>

              <div className="relative z-10 mt-10">
                <div className="text-2xl sm:text-3xl font-bold font-serif-ka">
                  @.gulidan
                </div>
                <p className="text-sm text-white/80 mt-1.5 max-w-sm">
                  ნახე ვიდეოები, როგორ იქმნება ჩვენი მაისურები და ჩანთები, და
                  როგორ უხდება თბილისის ქუჩებს.
                </p>
                <div className="inline-flex items-center gap-2 mt-4 text-xs font-semibold text-[#F8C8D4]">
                  <span>გადასვლა TikTok-ზე</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </motion.a>

            {/* Instagram Card */}
            <motion.a
              href={settings.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-[2rem] bg-[#5B162C] text-white p-7 sm:p-9 shadow-[0_20px_55px_rgba(91,22,44,0.22)] flex flex-col justify-between min-h-[290px]"
            >
              <img
                src="./photos/939242418_1207205368464531_7317729845023669_n.jpg"
                alt="Instagram @_gulidan_"
                className="absolute inset-0 w-full h-full object-cover opacity-35 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#5B162C] via-[#5B162C]/75 to-transparent" />

              <div className="relative z-10 flex items-center justify-between">
                <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/15 backdrop-blur-md border border-white/25">
                  <InstagramIcon className="w-4.5 h-4.5" />
                  <span className="text-xs font-bold tracking-wide">Instagram</span>
                </div>
                <span className="p-2.5 rounded-full bg-white/15 group-hover:bg-white group-hover:text-[#5B162C] transition-colors">
                  <ArrowUpRight className="w-5 h-5" />
                </span>
              </div>

              <div className="relative z-10 mt-10">
                <div className="text-2xl sm:text-3xl font-bold font-serif-ka">
                  @_gulidan_
                </div>
                <p className="text-sm text-white/85 mt-1.5 max-w-sm">
                  ყოველდღიური ლუქბუქი, სთორები, ლიმიტირებული დროპები და
                  მომხმარებლების ფოტოები.
                </p>
                <div className="inline-flex items-center gap-2 mt-4 text-xs font-semibold text-[#F8C8D4]">
                  <span>გადასვლა Instagram-ზე</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </motion.a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#5B162C]/10 bg-white/70 backdrop-blur-md pt-14 pb-10 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#5B162C]/10">
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-white border border-[#5B162C]/15 flex items-center justify-center shadow-sm">
                  <img
                    src="./photos/logo.jpg"
                    alt={settings.brandName}
                    className="w-9 h-9 object-contain logo-multiply"
                  />
                </div>
                <div>
                  <div className="font-serif-ka text-2xl font-bold text-[#5B162C]">
                    {settings.brandName}
                  </div>
                  <div className="text-xs text-[#6E6266]">
                    ქართული დიზაინი სიყვარულით
                  </div>
                </div>
              </div>
              <p className="text-sm text-[#5C5155] max-w-sm leading-relaxed">
                {settings.tagline}
              </p>
              <div className="flex items-center gap-2.5 pt-1">
                <a
                  href={settings.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#191416] text-white text-xs font-semibold hover:bg-[#5B162C] transition-colors"
                >
                  <TikTokIcon className="w-3.5 h-3.5" />
                  <span>@.gulidan</span>
                </a>
                <a
                  href={settings.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#5B162C] text-white text-xs font-semibold hover:bg-[#3D0D1D] transition-colors"
                >
                  <InstagramIcon className="w-3.5 h-3.5" />
                  <span>@_gulidan_</span>
                </a>
              </div>
            </div>

            <div className="md:col-span-3 space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-[#5B162C]">
                ნავიგაცია
              </div>
              <ul className="space-y-2 text-sm text-[#5C5155]">
                <li>
                  <a href="#lookbook" className="hover:text-[#5B162C] transition-colors">
                    ინტერაქტიული ლუქბუქი
                  </a>
                </li>
                <li>
                  <a href="#catalog" className="hover:text-[#5B162C] transition-colors">
                    მაისურები და ჩანთები
                  </a>
                </li>
                <li>
                  <a href="#b2b" className="hover:text-[#5B162C] transition-colors">
                    B2B შეკვეთები
                  </a>
                </li>
                <li>
                  <button
                    onClick={() => setIsAdminOpen(true)}
                    className="inline-flex items-center gap-1.5 text-[#5B162C] font-semibold hover:underline cursor-pointer"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    <span>ადმინ პანელი</span>
                  </button>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-[#5B162C]">
                კონტაქტი
              </div>
              <ul className="space-y-2.5 text-sm text-[#5C5155]">
                <li className="flex items-center gap-2.5">
                  <MapPin className="w-4 h-4 text-[#5B162C]" />
                  <span>{settings.city}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#5B162C]" />
                  <span>{settings.phone}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#5B162C]" />
                  <span>{settings.email}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#8E8286]">
            <div>© {new Date().getFullYear()} გულიდან • ყველა უფლება დაცულია.</div>
            <div>შექმნილია სიყვარულით საქართველოში ♥</div>
          </div>
        </div>
      </footer>
    </>
  );
};
