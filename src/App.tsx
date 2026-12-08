import { Check, Share2 } from 'lucide-react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { useState } from 'react';
import { BrandLogo } from './components/BrandLogo';
import { LocationCard } from './components/LocationCard';
import { RESELLER_LOCATIONS } from './data/locations';

export default function App() {
  const [selectedCity, setSelectedCity] = useState<string>('todas');
  const [shared, setShared] = useState(false);

  const filteredLocations =
    selectedCity === 'todas'
      ? RESELLER_LOCATIONS
      : RESELLER_LOCATIONS.filter((loc) => loc.id === selectedCity);

  const handleSharePage = async () => {
    const shareUrl = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Venda Direta Grupo Vênus',
          text: 'Acesse os canais de WhatsApp e localização dos Espaços do Revendedor Grupo Vênus.',
          url: shareUrl,
        });
        return;
      } catch {
        // Fallback to clipboard copy if user dismisses native share or share fails
      }
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      setShared(true);
      window.setTimeout(() => setShared(false), 2200);
    } catch {
      setShared(false);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-dvh w-full overflow-x-hidden flex flex-col">
        {/* Top brand signature color strip */}
        <div aria-hidden="true" className="brand-ribbon h-1.5 w-full shrink-0" />

        {/* Ambient brand glow orbs (compositor-only, non-interactive) */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 overflow-hidden"
        >
          <motion.div
            animate={{
              opacity: [0.32, 0.48, 0.32],
              scale: [1, 1.06, 1],
            }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-24 -left-24 h-72 w-72 rounded-full blur-3xl"
            style={{ backgroundColor: '#B84E64' }}
          />
          <motion.div
            animate={{
              opacity: [0.22, 0.36, 0.22],
              scale: [1.04, 1, 1.04],
            }}
            transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-1/3 -right-24 h-80 w-80 rounded-full blur-3xl"
            style={{ backgroundColor: '#407978' }}
          />
        </div>

        <main className="relative z-10 mx-auto w-full max-w-5xl flex-1 px-4 pt-7 pb-12 sm:px-6 md:pt-10 md:pb-16">
          {/* Hero / Profile Header */}
          <motion.header
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto flex max-w-2xl flex-col items-center text-center"
          >
            <BrandLogo />

            <h1 className="mt-4 text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white text-balance">
              Venda Direta Grupo Vênus
            </h1>

            <p className="mt-2 max-w-md text-sm sm:text-[15px] leading-relaxed text-[#F8F5F3]/85">
              Escolha o Espaço do Revendedor mais próximo para falar pelo WhatsApp ou traçar sua rota no mapa.
            </p>

            {/* Unboxed metadata separator row */}
            <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-xs font-medium text-[#F8F5F3]/70">
              <span>Espaço do Revendedor</span>
              <span aria-hidden="true">·</span>
              <span>5 Unidades em Goiás</span>
              <span aria-hidden="true">·</span>
              <span>Atendimento Oficial</span>
            </div>
          </motion.header>

          {/* Interactive City Filter Bar */}
          <motion.nav
            aria-label="Filtrar por cidade"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto mt-6 max-w-2xl"
          >
            <div className="flex items-center gap-1.5 overflow-x-auto rounded-2xl border border-white/15 bg-black/20 p-1.5 backdrop-blur-md no-scrollbar">
              <button
                type="button"
                onClick={() => setSelectedCity('todas')}
                className={`min-h-[40px] rounded-xl px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-white ${
                  selectedCity === 'todas'
                    ? 'bg-[#F8F5F3] text-[#5B122F] shadow-sm font-semibold'
                    : 'text-[#F8F5F3]/80 hover:bg-white/10 hover:text-white'
                }`}
              >
                Todas (5)
              </button>

              {RESELLER_LOCATIONS.map((loc) => {
                const isActive = selectedCity === loc.id;
                return (
                  <button
                    key={loc.id}
                    type="button"
                    onClick={() => setSelectedCity(loc.id)}
                    className={`min-h-[40px] rounded-xl px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-white ${
                      isActive
                        ? 'bg-[#F8F5F3] text-[#5B122F] shadow-sm font-semibold'
                        : 'text-[#F8F5F3]/80 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {loc.city}
                  </button>
                );
              })}
            </div>
          </motion.nav>

          {/* Units List: All units in uniform size and format, Rio Verde first */}
          <section
            aria-label="Canais de atendimento por unidade"
            className="mx-auto mt-6 flex max-w-2xl flex-col gap-4 sm:gap-5"
          >
            <AnimatePresence mode="popLayout">
              {filteredLocations.map((location, index) => (
                <LocationCard
                  key={location.id}
                  location={location}
                  index={index}
                />
              ))}
            </AnimatePresence>
          </section>
        </main>

        {/* Footer with Skale Marketing credit & Instagram link + Share Action */}
        <footer className="relative z-10 border-t border-white/12 bg-[#3A091C]/85 backdrop-blur-md">
          <div className="mx-auto flex max-w-2xl flex-col items-center justify-between gap-4 px-4 py-6 text-center">
            <a
              href="https://www.instagram.com/skale.business/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Gerenciado e Elaborado por Skale Marketing — abrir Instagram @skale.business"
              className="group inline-flex flex-col items-center gap-1.5 rounded-2xl border border-white/12 bg-black/20 px-5 py-3 transition-colors duration-150 hover:border-white/30 hover:bg-black/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FE8159]"
            >
              <span className="text-xs font-medium text-[#F8F5F3]/85 group-hover:text-white transition-colors">
                Gerenciado e Elaborado por Skale Marketing
              </span>
              <div className="flex items-center justify-center overflow-hidden">
                <img
                  src="/assets/aistudio/logomarca_skale_ef9afbc7.png"
                  alt="Skale Marketing"
                  referrerPolicy="no-referrer"
                  className="-my-3 h-14 w-auto object-contain transition-transform duration-150 group-hover:scale-[1.03]"
                />
              </div>
            </a>

            <button
              type="button"
              onClick={handleSharePage}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/8 px-4 py-2 text-xs font-medium text-white transition-colors duration-150 hover:bg-white/15 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FE8159] whitespace-nowrap shrink-0 cursor-pointer"
            >
              {shared ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#04B890]" aria-hidden="true" />
                  <span className="text-[#04B890]">Link copiado</span>
                </>
              ) : (
                <>
                  <Share2 className="h-3.5 w-3.5 text-[#FE8159]" aria-hidden="true" />
                  <span>Compartilhar página</span>
                </>
              )}
            </button>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
