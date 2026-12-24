import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { WeddingData } from '../data/weddingData';
import { BotanicalSprig } from './BotanicalIllustrations';

interface RomanticCoupleAndCountdownProps {
  data: WeddingData;
}

export function RomanticCoupleAndCountdown({ data }: RomanticCoupleAndCountdownProps) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const target = new Date(data.weddingDate.isoDateTime).getTime();
    const tick = () => {
      const diff = Math.max(0, target - Date.now());
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [data.weddingDate.isoDateTime]);

  const items = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds },
  ];

  return (
    <>
      {/* Minimalist Couple Section */}
      <section className="bg-[#EEF3EE] text-[#283B31] py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs uppercase tracking-[0.28em] text-[#5B7767]">
              Two Hearts, One Journey
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl text-[#283B31] mt-2">
              The Couple
            </h2>
            <div className="flex justify-center mt-2">
              <BotanicalSprig className="w-36 h-9" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { tag: 'Groom', person: data.groom },
              { tag: 'Bride', person: data.bride },
            ].map(({ tag, person }, idx) => (
              <motion.div
                key={tag}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="rounded-3xl border border-[#C8A46B]/40 bg-white/85 p-8 text-center shadow-sm"
              >
                <span className="text-[11px] uppercase tracking-[0.24em] text-[#6E8B7B]">
                  {tag}
                </span>
                <h3 className="font-editorial text-2xl sm:text-3xl text-[#283B31] mt-2">
                  {person.fullName}
                </h3>
                <p className="text-sm font-medium text-[#5B7767] mt-3">
                  {person.parents.father} {person.parents.mother}
                </p>
                <p className="text-xs text-[#6B7F73] mt-1">{person.parents.familyOrigin}</p>
                <div className="w-12 h-px bg-[#C8A46B]/60 mx-auto my-5" />
                <p className="font-editorial italic text-lg text-[#3D5A4C]">{person.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Champagne & Sage Countdown Strip */}
      <section className="bg-[#3D5A4C] text-[#FDF8F6] py-14 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-xs uppercase tracking-[0.28em] text-[#EBD9B4]">
            Counting Down To Forever
          </p>
          <p className="font-editorial italic text-lg text-[#FDF8F6]/85 mt-1">
            {data.weddingDate.hinduCalendarDate}
          </p>

          <div className="grid grid-cols-4 gap-3 sm:gap-6 max-w-lg mx-auto mt-7">
            {items.map((item) => (
              <div
                key={item.label}
                className="rounded-full aspect-square flex flex-col items-center justify-center border border-[#EBD9B4]/50 bg-white/10 backdrop-blur-sm"
              >
                <span className="font-editorial text-2xl sm:text-4xl text-[#EBD9B4]">
                  {String(item.value).padStart(2, '0')}
                </span>
                <span className="text-[10px] uppercase tracking-[0.18em] text-[#FDF8F6]/80 mt-0.5">
                  {item.label}
                </span>
              </div>
            ))}
          </div>

          <p className="text-xs text-[#EBD9B4]/90 mt-6">
            {data.muhurtham.lagna} · {data.muhurtham.nakshatra}
          </p>
        </div>
      </section>
    </>
  );
}
