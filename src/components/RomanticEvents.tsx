import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin } from 'lucide-react';
import { WeddingData } from '../data/weddingData';
import { BotanicalSprig } from './BotanicalIllustrations';

interface RomanticEventsProps {
  data: WeddingData;
}

export function RomanticEvents({ data }: RomanticEventsProps) {
  return (
    <section className="bg-[#FDF8F6] text-[#283B31] py-16 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-xs uppercase tracking-[0.28em] text-[#5B7767]">
            The Itinerary
          </p>
          <h2 className="font-editorial text-3xl sm:text-4xl text-[#283B31] mt-2">
            Wedding Celebrations
          </h2>
          <div className="flex justify-center mt-2">
            <BotanicalSprig className="w-36 h-9" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {data.ceremonies.map((ev, idx) => (
            <motion.div
              key={ev.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className={`rounded-3xl border border-[#C8A46B]/40 bg-white p-7 shadow-sm ${
                idx === data.ceremonies.length - 1 ? 'md:col-span-2 max-w-2xl md:mx-auto w-full' : ''
              }`}
            >
              <div className="flex items-start justify-between gap-3 mb-3">
                <div>
                  <h3 className="font-editorial text-2xl text-[#283B31]">{ev.name}</h3>
                  <p className="text-xs text-[#8A6D46] mt-0.5">{ev.regionalTitle}</p>
                </div>
                <span className="shrink-0 rounded-full bg-[#F9EAEE] text-[#7A3E4E] px-3 py-1 text-xs font-medium inline-flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {ev.time}
                </span>
              </div>

              <div className="space-y-1 text-xs text-[#5B7767] mb-3">
                <p className="inline-flex items-center gap-1.5 mr-4">
                  <Calendar className="w-3.5 h-3.5 text-[#C8A46B]" />
                  {ev.date}
                </p>
                <p className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#C8A46B]" />
                  {ev.venueArea}
                </p>
              </div>

              <p className="font-editorial text-base text-[#3D5A4C] leading-relaxed">
                {ev.description}
              </p>

              <p className="mt-3 text-xs text-[#6B7F73]">
                <span className="font-medium text-[#3D5A4C]">Dress Code:</span> {ev.dressCode}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
