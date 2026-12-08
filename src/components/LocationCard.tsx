import { Check, Copy, MessageCircle, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { buildWhatsAppUrl, type ResellerLocation } from '../data/locations';
import { MiniMapPreview } from './MiniMapPreview';

interface LocationCardProps {
  location: ResellerLocation;
  index: number;
}

export function LocationCard({ location, index }: LocationCardProps) {
  const [copied, setCopied] = useState(false);
  const whatsappUrl = buildWhatsAppUrl(
    location.whatsappDigits,
    location.whatsappMessage
  );

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(location.phoneDisplay);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{
        duration: 0.42,
        delay: Math.min(index * 0.06, 0.3),
        ease: [0.16, 1, 0.3, 1],
      }}
      className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-[#6A1D35]/90 via-[#5E1535]/92 to-[#5B122F]/96 p-5 sm:p-6 shadow-xl shadow-black/25 backdrop-blur-md"
    >
      {/* Top hairline brand accent bar */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[3px]"
        style={{
          background:
            'linear-gradient(90deg, #04B890 0%, #FE8159 50%, #B01A2E 100%)',
        }}
      />

      <div>
        {/* Quiet unboxed metadata line */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-[#F8F5F3]/75">
          <span>{location.regionLabel}</span>
        </div>

        {/* Unit Name */}
        <h2 className="mt-1.5 text-lg sm:text-xl font-bold tracking-tight text-white text-balance">
          {location.name}
        </h2>

        {/* Phone row + quick copy button */}
        <div className="mt-3 flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-black/15 px-3.5 py-2.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <Phone className="h-4 w-4 shrink-0 text-[#FE8159]" aria-hidden="true" />
            <span className="text-sm sm:text-base font-semibold text-white tabular-nums truncate">
              {location.phoneDisplay}
            </span>
          </div>

          <button
            type="button"
            onClick={handleCopyPhone}
            aria-label={`Copiar telefone de ${location.name}`}
            className="inline-flex min-h-[40px] min-w-[44px] items-center justify-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-medium text-[#F8F5F3]/85 transition-colors duration-150 hover:bg-white/10 hover:text-white active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#04B890] whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#04B890]" aria-hidden="true" />
                <span className="text-[#04B890]">Copiado</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Copiar</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Actions: WhatsApp CTA + Clickable Mini-Map */}
      <div className="mt-4 flex flex-col gap-3">
        <motion.a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.985 }}
          transition={{ duration: 0.14, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-2xl bg-[#04B890] px-5 py-3 text-sm sm:text-[15px] font-semibold text-[#03261E] shadow-lg shadow-[#04B890]/20 transition-colors duration-150 hover:bg-[#14C9A1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white whitespace-nowrap"
        >
          <MessageCircle className="h-5 w-5 shrink-0 stroke-[2.2]" aria-hidden="true" />
          <span>Falar no WhatsApp</span>
        </motion.a>

        <MiniMapPreview location={location} />
      </div>
    </motion.article>
  );
}
