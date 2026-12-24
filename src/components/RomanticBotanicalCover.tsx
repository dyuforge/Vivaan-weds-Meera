import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { WeddingData } from '../data/weddingData';
import { BotanicalSprig, PressedRoseCorner } from './BotanicalIllustrations';

interface RomanticBotanicalCoverProps {
  data: WeddingData;
  onOpen: () => void;
}

export function RomanticBotanicalCover({ data, onOpen }: RomanticBotanicalCoverProps) {
  return (
    <div className="relative min-h-screen w-full bg-gradient-to-br from-[#FDF8F6] via-[#F9EAEE] to-[#EEF3EE] text-[#283B31] flex items-center justify-center px-4 py-12 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="relative max-w-md w-full rounded-[2rem] border border-[#C8A46B]/45 bg-white/80 backdrop-blur-md p-8 sm:p-11 text-center shadow-[0_24px_64px_rgba(40,59,49,0.09)]"
      >
        <PressedRoseCorner className="w-20 h-20 absolute top-3 left-3 opacity-80 pointer-events-none" />
        <PressedRoseCorner className="w-20 h-20 absolute bottom-3 right-3 rotate-180 opacity-80 pointer-events-none" />

        <p className="text-[11px] uppercase tracking-[0.3em] text-[#5B7767] font-medium">
          Save The Date
        </p>

        <div className="my-5 inline-flex items-center justify-center w-20 h-20 rounded-full border border-[#C8A46B]/60 bg-[#FDF6F4]">
          <span className="font-editorial italic text-3xl text-[#3D5A4C]">
            V <span className="text-[#C8A46B]">&amp;</span> M
          </span>
        </div>

        <h1 className="font-editorial text-4xl sm:text-5xl text-[#283B31] font-medium tracking-tight">
          {data.groom.firstName} <span className="italic text-[#C8A46B]">&amp;</span> {data.bride.firstName}
        </h1>

        <div className="flex justify-center my-4">
          <BotanicalSprig className="w-36 h-10" />
        </div>

        <p className="text-xs sm:text-sm tracking-[0.18em] uppercase text-[#5B7767]">
          {data.weddingDate.displayDate}
        </p>
        <p className="text-xs text-[#6B7F73] mt-1 mb-8">
          Taj Falaknuma Palace · Hyderabad
        </p>

        <button
          onClick={onOpen}
          className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#3D5A4C] px-8 py-3.5 text-xs uppercase tracking-[0.2em] text-[#FDF8F6] font-medium shadow-md hover:bg-[#2F473B] hover:scale-[1.03] transition"
        >
          View Invitation
          <ArrowRight className="w-4 h-4" />
        </button>
      </motion.div>
    </div>
  );
}
