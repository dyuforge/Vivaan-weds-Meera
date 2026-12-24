import { motion } from 'framer-motion';
import { Calendar, ChevronDown, MapPin } from 'lucide-react';
import { WeddingData } from '../data/weddingData';
import { BotanicalSprig } from './BotanicalIllustrations';

interface RomanticHeroProps {
  data: WeddingData;
}

export function RomanticHero({ data }: RomanticHeroProps) {
  return (
    <section className="relative bg-gradient-to-b from-[#FDF8F6] via-[#FAF0F2] to-[#FDF8F6] text-[#283B31] pt-16 pb-16 px-4">
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left: Minimalist Editorial Typography */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-7 text-center lg:text-left"
        >
          <p className="text-xs uppercase tracking-[0.28em] text-[#5B7767] mb-3">
            Together With Their Families
          </p>
          <p className="text-xs text-[#8A6D46] mb-5">{data.themes['emerald-mayura'].invocation}</p>

          <h1 className="font-editorial text-6xl sm:text-7xl md:text-8xl font-normal tracking-tight text-[#283B31] leading-[0.95]">
            {data.groom.firstName}
            <span className="block italic text-[#C8A46B] text-4xl sm:text-5xl my-2">&amp;</span>
            {data.bride.firstName}
          </h1>

          <div className="flex justify-center lg:justify-start my-5">
            <BotanicalSprig className="w-40 h-10" />
          </div>

          <p className="font-editorial italic text-xl sm:text-2xl text-[#4E695A] max-w-lg mx-auto lg:mx-0">
            {data.muhurtham.auspiciousNote}
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center lg:justify-start gap-3 text-xs sm:text-sm">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#C8A46B]/50 bg-white/80 px-4 py-2 text-[#283B31]">
              <Calendar className="w-4 h-4 text-[#6E8B7B]" />
              {data.weddingDate.displayDate} · {data.muhurtham.timeWindow}
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#C8A46B]/50 bg-white/80 px-4 py-2 text-[#283B31]">
              <MapPin className="w-4 h-4 text-[#6E8B7B]" />
              Taj Falaknuma Palace, Hyderabad
            </span>
          </div>
        </motion.div>

        {/* Right: Framed Portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-5 flex justify-center"
        >
          <div className="relative w-72 sm:w-80 aspect-[4/5] rounded-t-full rounded-b-3xl p-2 border border-[#C8A46B]/60 bg-white shadow-[0_24px_60px_rgba(40,59,49,0.1)]">
            <img
              src={data.gallery[0].imageUrl}
              alt={`${data.groom.firstName} and ${data.bride.firstName}`}
              className="w-full h-full object-cover rounded-t-full rounded-b-2xl"
            />
          </div>
        </motion.div>
      </div>

      <div className="mt-12 flex flex-col items-center gap-1 text-[#6E8B7B] text-[11px] uppercase tracking-[0.24em]">
        <span>Scroll</span>
        <ChevronDown className="w-4 h-4 animate-bounce" />
      </div>
    </section>
  );
}
