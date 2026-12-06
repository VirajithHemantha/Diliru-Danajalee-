import React from 'react';
import { motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { GROOM_NAME, BRIDE_NAME, GROOM_FAMILY, BRIDE_FAMILY, WEDDING } from '../invitation';
import { C, FONT, GOLD_TEXT, Lotus, lattice } from './Ornaments';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.18, delayChildren: 0.3 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: 'easeOut' } },
};

const Family: React.FC<{ family: string; relation: string; name: string }> = ({ family, relation, name }) => (
  <motion.div variants={itemVariants} className="flex-1 min-w-0 text-center">
    <p className="text-[13px] sm:text-base leading-[2.1]" style={{ fontFamily: FONT.sinhala, color: C.ink }}>
      {family} මහතාගේ සහ
      <br />
      එම මහත්මියගේ
      <br />
      {relation}
    </p>
    <p
      className="mt-2 font-bold leading-tight"
      style={{ fontFamily: FONT.sinhala, fontSize: 'clamp(2rem, 10vw, 3rem)', ...GOLD_TEXT }}
    >
      {name}
    </p>
  </motion.div>
);

/** Title screen: mandala, welcome line, both families, the couple, then the date. */
export const HeroContent: React.FC = () => (
  <section
    aria-label="සාදර ඇරයුමයි"
    className="relative overflow-hidden pb-20"
    style={{ background: 'linear-gradient(180deg, #FBF6EC 0%, #F7EEDD 60%, #F3E6CC 100%)' }}
  >
    <div className="pointer-events-none absolute inset-0" style={lattice(C.gold, 0.08)} aria-hidden="true" />

    {/* Gold mandala hanging from the top edge, turning slowly */}
    <motion.div
      className="pointer-events-none absolute left-1/2 -translate-x-1/2 w-[min(88vw,480px)] aspect-square"
      style={{ top: 'calc(min(88vw, 480px) * -0.42)' }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, rotate: 360 }}
      transition={{ opacity: { duration: 1.4 }, rotate: { repeat: Infinity, duration: 180, ease: 'linear' } }}
    >
      <img src="/new/mandala-gold.webp" alt="" width={900} height={900} className="w-full h-full select-none" fetchPriority="high" />
    </motion.div>

    <motion.div
      className="relative z-10 mx-auto max-w-xl flex flex-col items-center text-center px-5"
      style={{ paddingTop: 'calc(min(88vw, 480px) * 0.58 + 0.5rem)' }}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.h1
        variants={itemVariants}
        className="font-bold leading-tight"
        style={{ fontFamily: FONT.sinhala, fontSize: 'clamp(2.4rem, 11vw, 3.6rem)', ...GOLD_TEXT }}
      >
        සාදර ඇරයුමයි !
      </motion.h1>

      {/* Bride's family on the left, groom's on the right */}
      <div className="mt-8 flex w-full items-start gap-4 sm:gap-8">
        <Family family={BRIDE_FAMILY} relation="ආදරණීය දියණිය" name={BRIDE_NAME} />
        <Family family={GROOM_FAMILY} relation="ආදරණීය පුත්" name={GROOM_NAME} />
      </div>

      {/* The couple, standing on a gold lotus */}
      <motion.div variants={itemVariants} className="relative mt-6 w-[min(80vw,380px)]">
        <div
          className="absolute inset-x-[-15%] top-[10%] bottom-[5%] rounded-full"
          style={{ background: 'radial-gradient(closest-side, rgba(255,253,248,0.95), rgba(255,253,248,0))' }}
          aria-hidden="true"
        />
        <img
          src="/new/couple-hero.webp"
          alt={`${GROOM_NAME} සහ ${BRIDE_NAME}`}
          width={760}
          height={950}
          className="relative w-full h-auto select-none"
          style={{
            WebkitMaskImage: 'linear-gradient(180deg, #000 78%, transparent 100%)',
            maskImage: 'linear-gradient(180deg, #000 78%, transparent 100%)',
          }}
          fetchPriority="high"
        />
        <div className="relative -mt-12 flex flex-col items-center">
          <Lotus className="w-40 h-24 sm:w-48 sm:h-28" />
          <span className="-mt-1 h-px w-full" style={{ background: `linear-gradient(90deg, transparent, ${C.gold}, transparent)` }} />
        </div>
      </motion.div>

      <motion.p variants={itemVariants} className="mt-8 text-sm sm:text-base leading-[1.9] max-w-[28ch]" style={{ fontFamily: FONT.sinhala, color: C.ink }}>
        ඔවුන්ගේ විවාහ මංගල්‍යය සැමරීමට ඔබගේ ගෞරවනීය පැමිණීම අපේක්ෂා කරමු
      </motion.p>

      {/* Date block: weekday | day | month, year beneath */}
      <motion.div variants={itemVariants} className="mt-6 flex items-center justify-center gap-3 sm:gap-4 w-full max-w-[20rem]">
        <span className="flex-1 py-1 text-xs sm:text-sm font-semibold" style={{ fontFamily: FONT.sinhala, color: C.ink, borderTop: `1px solid ${C.gold}`, borderBottom: `1px solid ${C.gold}` }}>
          {WEDDING.weekday}
        </span>
        <span className="font-bold leading-none" style={{ fontFamily: FONT.serif, color: C.goldDeep, fontSize: 'clamp(2.4rem, 10vw, 3.4rem)' }}>
          {WEDDING.day}
        </span>
        <span className="flex-1 py-1 text-xs sm:text-sm font-semibold" style={{ fontFamily: FONT.sinhala, color: C.ink, borderTop: `1px solid ${C.gold}`, borderBottom: `1px solid ${C.gold}` }}>
          {WEDDING.month}
        </span>
      </motion.div>
      <motion.p variants={itemVariants} className="mt-1 font-bold tracking-[0.35em] text-sm sm:text-base" style={{ fontFamily: FONT.serif, color: C.goldDeep }}>
        {WEDDING.year}
      </motion.p>

      <motion.p variants={itemVariants} className="mt-2 text-[12px] sm:text-sm leading-relaxed" style={{ fontFamily: FONT.sinhala, color: C.muted }}>
        පෝරුව චාරිත්‍රය {WEDDING.poruwa} ට · {WEDDING.hotel}, {WEDDING.town}
      </motion.p>
    </motion.div>

    {/* Scroll Down Indicator */}
    <motion.button
      type="button"
      aria-label="පහළට යන්න"
      className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 w-10 h-10 grid place-items-center rounded-full bg-white/70 backdrop-blur-sm"
      style={{ border: '1px solid rgba(184,137,58,0.5)' }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 2.5, duration: 1 }}
      onClick={e => {
        const next = (e.currentTarget.closest('section') as HTMLElement | null)?.nextElementSibling as HTMLElement | null;
        next?.scrollIntoView({ behavior: 'smooth' });
      }}
    >
      <motion.div animate={{ y: [0, 4, 0] }} transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}>
        <ChevronDown className="w-5 h-5" style={{ color: C.goldDeep }} strokeWidth={1.5} />
      </motion.div>
    </motion.button>
  </section>
);
