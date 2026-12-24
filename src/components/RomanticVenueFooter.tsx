import { ExternalLink, Heart, MapPin, RotateCcw } from 'lucide-react';
import { WeddingData } from '../data/weddingData';
import { BotanicalSprig } from './BotanicalIllustrations';

interface RomanticVenueFooterProps {
  data: WeddingData;
  onReplayCover: () => void;
}

export function RomanticVenueFooter({ data, onReplayCover }: RomanticVenueFooterProps) {
  return (
    <>
      <section className="bg-[#EEF3EE] text-[#283B31] py-16 px-4">
        <div className="max-w-3xl mx-auto rounded-3xl border border-[#C8A46B]/45 bg-white p-8 sm:p-11 text-center shadow-sm">
          <p className="text-xs uppercase tracking-[0.26em] text-[#5B7767]">
            The Venue
          </p>
          <h2 className="font-editorial text-3xl text-[#283B31] mt-2">
            {data.venue.name}
          </h2>
          <p className="text-sm text-[#5B7767] mt-1">{data.venue.hallName}</p>

          <div className="flex justify-center my-4">
            <BotanicalSprig className="w-36 h-9" />
          </div>

          <p className="text-sm text-[#3D5A4C]">
            {data.venue.addressLine1}, {data.venue.addressLine2}
          </p>
          <p className="text-sm font-medium text-[#283B31] mt-1">
            {data.venue.cityStatePin}
          </p>
          <p className="text-xs text-[#6B7F73] mt-2">{data.venue.landmark}</p>
          <p className="font-editorial italic text-base text-[#4E695A] mt-4 max-w-xl mx-auto">
            {data.venue.hospitalityNote}
          </p>

          <a
            href={data.venue.googleMapsUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#3D5A4C] px-7 py-3 text-xs uppercase tracking-[0.18em] text-[#FDF8F6] font-medium hover:bg-[#2F473B] transition"
          >
            <MapPin className="w-4 h-4" />
            Open in Google Maps
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </section>

      <footer className="bg-[#283B31] text-[#FDF8F6] py-12 px-4 text-center">
        <p className="text-xs uppercase tracking-[0.26em] text-[#EBD9B4]">
          With Warmest Regards
        </p>
        <p className="font-editorial text-2xl sm:text-3xl mt-2">
          The Rajvansh &amp; Rao Families
        </p>
        <p className="text-xs text-[#FDF8F6]/70 mt-2">
          {data.rsvp.contactPerson} · {data.rsvp.displayPhone}
        </p>

        <button
          type="button"
          onClick={onReplayCover}
          className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#EBD9B4]/40 px-5 py-2 text-xs uppercase tracking-[0.18em] text-[#EBD9B4] hover:bg-white/10 transition"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Replay Cover
        </button>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#FDF8F6]/65">
          <span className="inline-flex items-center gap-1.5">
            Crafted with <Heart className="w-3 h-3 text-[#F2B8C6] fill-[#F2B8C6]" />
          </span>
          <a
            href="https://github.com/dyuforge"
            target="_blank"
            rel="noreferrer"
            className="text-[#EBD9B4] hover:underline font-semibold"
          >
            DYUFORGE
          </a>
          <span>·</span>
          <a href="tel:+918088387310" className="text-[#EBD9B4] hover:underline">
            8088387310
          </a>
        </div>
      </footer>
    </>
  );
}
