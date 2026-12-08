import { ExternalLink, MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import type { ResellerLocation } from '../data/locations';

interface MiniMapPreviewProps {
  location: ResellerLocation;
}

export function MiniMapPreview({ location }: MiniMapPreviewProps) {
  const formattedCoords = `${location.lat.toFixed(4)}, ${location.lng.toFixed(4)}`;

  return (
    <motion.a
      href={location.mapsUrl}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.985 }}
      transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
      aria-label={`Abrir localização de ${location.name} no Google Maps`}
      className="group relative flex items-center justify-between gap-3.5 overflow-hidden rounded-2xl border border-white/15 bg-[#4B1028]/85 p-3 text-left transition-colors duration-150 hover:border-[#FE8159]/55 hover:bg-[#52122D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FE8159] min-h-[86px]"
    >
      {/* Left: Stylized Vector Mini-Map Tile */}
      <div className="relative h-[68px] w-[92px] shrink-0 overflow-hidden rounded-xl border border-white/15 bg-[#364F4F]">
        <svg
          viewBox="0 0 120 88"
          className="h-full w-full"
          aria-hidden="true"
        >
          {/* Base map blocks */}
          <rect width="120" height="88" fill="#3B5B5B" />
          <path d="M0 24 L120 12 L120 34 L0 46 Z" fill="#407978" opacity="0.55" />
          <path d="M18 0 L34 0 L54 88 L36 88 Z" fill="#4E615B" opacity="0.65" />
          <path d="M78 0 L94 0 L108 88 L90 88 Z" fill="#595A65" opacity="0.5" />

          {/* Road grid */}
          <path
            d="M-6 28 Q 48 32 126 20"
            stroke="#F8F5F3"
            strokeOpacity="0.48"
            strokeWidth="3.5"
            fill="none"
          />
          <path
            d="M-4 64 Q 58 54 124 68"
            stroke="#F8F5F3"
            strokeOpacity="0.32"
            strokeWidth="2.5"
            fill="none"
          />
          <path
            d="M36 -4 L54 92"
            stroke="#F8F5F3"
            strokeOpacity="0.42"
            strokeWidth="3"
            fill="none"
          />
          <path
            d="M84 -4 L68 92"
            stroke="#FE8159"
            strokeOpacity="0.55"
            strokeWidth="2.2"
            fill="none"
          />

          {/* Subtle green block */}
          <rect x="6" y="42" width="22" height="16" rx="4" fill="#04B890" opacity="0.4" />

          {/* Pin Halo */}
          <circle cx="62" cy="40" r="14" fill="#FE8159" opacity="0.22" />
        </svg>

        {/* Crisp Map Pin Center */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center pb-1 transition-transform duration-200 group-hover:scale-110">
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FE8159] text-[#451023] shadow-md shadow-black/40 ring-2 ring-white">
            <MapPin className="h-4 w-4 stroke-[2.4]" />
          </div>
        </div>
      </div>

      {/* Right: Address & Action Info */}
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wide text-[#FE8159]">
          <span>Localização no Mapa</span>
        </div>

        <p className="mt-0.5 line-clamp-2 text-xs font-medium leading-snug text-[#F8F5F3]">
          {location.address ?? `${location.city} · Ver rota no Google Maps`}
        </p>

        <div className="mt-1.5 flex items-center gap-2 text-[11px] text-white/65 tabular-nums">
          <span className="truncate">{formattedCoords}</span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1 font-medium text-white group-hover:text-[#FE8159] transition-colors whitespace-nowrap shrink-0">
            Abrir rota
            <ExternalLink className="h-3 w-3" />
          </span>
        </div>
      </div>
    </motion.a>
  );
}
