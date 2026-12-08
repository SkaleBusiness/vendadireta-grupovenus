import { motion } from 'motion/react';
import { useState } from 'react';

export function BrandLogo() {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="relative inline-flex items-center justify-center">
      {/* Subtle rotating multicolor halo */}
      <motion.div
        aria-hidden="true"
        animate={{ rotate: 360 }}
        transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
        className="absolute -inset-1 rounded-full opacity-95"
        style={{
          background:
            'conic-gradient(from 0deg, #04B890 0deg, #FE8159 90deg, #B01A2E 180deg, #B84E64 260deg, #407978 320deg, #04B890 360deg)',
        }}
      />

      {/* Inner separator ring */}
      <div className="relative rounded-full bg-[#5B122F] p-[3px] shadow-xl shadow-black/30">
        <div className="flex h-[96px] w-[96px] sm:h-[108px] sm:w-[108px] items-center justify-center rounded-full bg-gradient-to-br from-[#B84E64] via-[#8D2735] to-[#407978] overflow-hidden border border-white/20">
          {!imgError ? (
            <img
              src="/assets/aistudio/image_ae028087.png"
              alt="Revendedores Grupo Boticário — Grupo Vênus"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <span className="text-xl font-bold tracking-tight text-white">
              ER
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
