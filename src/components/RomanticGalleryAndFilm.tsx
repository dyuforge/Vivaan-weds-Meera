import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Film, X } from 'lucide-react';
import { GalleryPhoto, WeddingVideoConfig } from '../data/weddingData';
import { BotanicalSprig } from './BotanicalIllustrations';

interface RomanticGalleryAndFilmProps {
  photos: GalleryPhoto[];
  video: WeddingVideoConfig;
}

export function RomanticGalleryAndFilm({ photos, video }: RomanticGalleryAndFilmProps) {
  const [selected, setSelected] = useState<GalleryPhoto | null>(null);

  return (
    <section className="bg-[#FAF0F2] text-[#283B31] py-16 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-xs uppercase tracking-[0.28em] text-[#5B7767]">
            Captured Memories
          </p>
          <h2 className="font-editorial text-3xl sm:text-4xl text-[#283B31] mt-2">
            Moments in Bloom
          </h2>
          <div className="flex justify-center mt-2">
            <BotanicalSprig className="w-36 h-9" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {photos.map((photo, idx) => (
            <motion.button
              type="button"
              key={photo.id}
              onClick={() => setSelected(photo)}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.06 }}
              className="group text-left rounded-2xl bg-white p-3.5 border border-[#C8A46B]/30 shadow-sm hover:shadow-md transition"
            >
              <div className="aspect-[4/5] rounded-xl overflow-hidden">
                <img
                  src={photo.imageUrl}
                  alt={photo.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="pt-3">
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#8A6D46]">
                  {photo.aspectLabel}
                </p>
                <h3 className="font-editorial text-xl text-[#283B31] mt-0.5">
                  {photo.title}
                </h3>
                <p className="text-xs text-[#5B7767] mt-1 line-clamp-2">{photo.caption}</p>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Minimalist Wedding Film */}
        <div className="mt-14 rounded-3xl border border-[#C8A46B]/35 bg-white p-6 sm:p-8 shadow-sm">
          <div className="text-center mb-5">
            <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#5B7767]">
              <Film className="w-4 h-4 text-[#C8A46B]" />
              {video.subtitle}
            </p>
            <h3 className="font-editorial text-2xl sm:text-3xl text-[#283B31] mt-1">
              {video.title}
            </h3>
            <p className="text-xs text-[#6B7F73] mt-1">{video.location}</p>
          </div>

          <div className="overflow-hidden rounded-2xl bg-black aspect-video">
            <video
              controls
              preload="metadata"
              poster={video.posterUrl}
              className="w-full h-full object-cover"
            >
              <source src={video.videoUrl} type="video/mp4" />
            </video>
          </div>
          <p className="font-editorial italic text-base text-[#4E695A] mt-4 text-center max-w-2xl mx-auto">
            {video.description}
          </p>
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-xl w-full rounded-2xl bg-white p-4 shadow-2xl text-[#283B31]"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="absolute top-3 right-3 rounded-full bg-[#FDF8F6] p-1.5 text-[#3D5A4C]"
              >
                <X className="w-5 h-5" />
              </button>
              <img
                src={selected.imageUrl}
                alt={selected.title}
                className="w-full max-h-[70vh] object-contain rounded-xl"
              />
              <h4 className="font-editorial text-2xl mt-3">{selected.title}</h4>
              <p className="text-xs text-[#5B7767] mt-1">{selected.caption}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
