"use client";

import React, { useState, useCallback, useRef, useMemo, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { Heart, Sparkles, Share2, Check, Gem } from "lucide-react";
import { t, getNoPhrases, type Lang } from "@/lib/i18n";
import { track } from "@/lib/analytics";
import { playSuccessSound } from "@/lib/sound";
import { PROPOSAL_IMAGES, CELEBRATION_IMAGE, formatCardDate } from "@/lib/constants";

const FLOATING_HEART_POSITIONS: ReadonlyArray<{
  position: React.CSSProperties;
  size: string;
  delay: number;
}> = [
  { position: { top: "12%", left: "8%" }, size: "text-3xl", delay: 0 },
  { position: { bottom: "18%", right: "8%" }, size: "text-5xl", delay: 1.2 },
  { position: { top: "35%", right: "15%" }, size: "text-2xl", delay: 2 },
  { position: { bottom: "12%", left: "12%" }, size: "text-4xl", delay: 0.6 },
];

const CONFETTI_OPTIONS = {
  particleCount: 160,
  spread: 78,
  origin: { y: 0.55 },
  colors: ["#ef476f", "#f7b267", "#ffd166", "#ffffff"],
  startVelocity: 30,
  ticks: 120,
};

const CARD_VARIANTS = {
  hidden: { opacity: 0, y: 30, scale: 0.95, rotateX: 8 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    rotateX: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
  exit: { opacity: 0, scale: 1.02, transition: { duration: 0.25 } },
} as const;

function FloatingHeart({
  delay,
  size,
  position,
}: {
  delay: number;
  size: string;
  position: React.CSSProperties;
}) {
  return (
    <motion.div
      aria-hidden
      initial={{ opacity: 0, scale: 0 }}
      animate={{
        opacity: [0, 0.25, 0.25, 0],
        scale: [0.5, 1.15, 1.15, 0.5],
        y: [0, -90],
      }}
      transition={{
        duration: 4.5,
        repeat: Infinity,
        delay,
        ease: "easeInOut",
      }}
      className={`absolute pointer-events-none text-primary/70 ${size}`}
      style={position}
    >
      <Heart className="h-full w-full fill-current" strokeWidth={1.5} />
    </motion.div>
  );
}

const STAGGER = 0.08;
const FADE_UP = { opacity: 0, y: 14 };
const FADE_UP_VISIBLE = { opacity: 1, y: 0 };

type Stage = "love" | "marry";

function ProposalCard({
  stage,
  onYes,
  onNoHover,
  noButtonOffset,
  noPhraseIndex,
  valentineName,
  fromName,
  dateLabel,
  lang,
  proposalImage,
}: {
  stage: Stage;
  onYes: () => void;
  onNoHover: () => void;
  noButtonOffset: { x: number; y: number };
  noPhraseIndex: number;
  valentineName: string | null;
  fromName: string | null;
  dateLabel: string;
  lang: Lang;
  proposalImage: string;
}) {
  const noPhrases = getNoPhrases(lang);
  const question =
    stage === "love"
      ? valentineName
        ? t(lang, "questionLoveWithName", { name: valentineName })
        : t(lang, "questionLove")
      : valentineName
        ? t(lang, "questionMarryWithName", { name: valentineName })
        : t(lang, "questionMarry");

  const subtitle = stage === "love" ? t(lang, "subtitleLove") : t(lang, "subtitleMarry");
  const yesLabel = stage === "love" ? t(lang, "yesLove") : t(lang, "yesMarry");

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      exit="exit"
      variants={CARD_VARIANTS}
      className="w-full @container"
      style={{ transformStyle: "preserve-3d" }}
    >
      <div className="glass-card flex flex-col items-center justify-center p-6 sm:p-8 sm:p-10">
        {fromName && (
          <motion.p
            initial={FADE_UP}
            animate={FADE_UP_VISIBLE}
            transition={{ delay: 0 }}
            className="mb-2 text-sm text-[var(--muted)]"
          >
            {t(lang, "from")}: {fromName}
          </motion.p>
        )}
        {dateLabel && (
          <motion.p
            initial={FADE_UP}
            animate={FADE_UP_VISIBLE}
            transition={{ delay: 0.05 }}
            className="mb-1 text-xs text-[var(--muted)]"
          >
            {dateLabel}
          </motion.p>
        )}

        <motion.div
          initial={FADE_UP}
          animate={FADE_UP_VISIBLE}
          transition={{ duration: 0.45, ease: [0.4, 0, 0.2, 1], delay: STAGGER * 0 }}
          className="relative mb-6 aspect-square w-full max-w-[240px]"
        >
          <motion.div
            className="absolute -inset-2 rounded-full bg-primary/25 opacity-30 blur-xl"
            animate={{ scale: [1, 1.08, 1], opacity: [0.22, 0.35, 0.22] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            aria-hidden
          />
          <div
            className="pointer-events-none absolute inset-0 rounded-full ring-2 ring-primary/10 ring-offset-4 ring-offset-white/80"
            aria-hidden
          />
          <div
            className="relative h-full w-full overflow-hidden rounded-full bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url("${proposalImage}")` }}
            role="img"
            aria-label="Romantic illustration"
          />
        </motion.div>

        <motion.div
          initial={FADE_UP}
          animate={FADE_UP_VISIBLE}
          transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1], delay: STAGGER * 1 }}
          className="mb-7 text-center"
        >
          <p className="mx-auto mb-3 max-w-[320px] text-base leading-relaxed text-[var(--muted)] sm:text-lg">{subtitle}</p>
          <h1 className="font-headline text-[var(--foreground)] mb-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
            {question}
          </h1>
        </motion.div>

        <motion.div
          initial={FADE_UP}
          animate={FADE_UP_VISIBLE}
          transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1], delay: STAGGER * 2 }}
          className="relative flex min-h-[100px] w-full flex-col items-center justify-center gap-4 px-2 sm:flex-row"
        >
          <motion.button
            type="button"
            animate={{ x: noButtonOffset.x, y: noButtonOffset.y }}
            transition={{ duration: 0.12, ease: "easeOut" }}
            onMouseEnter={onNoHover}
            onFocus={onNoHover}
            className="order-2 z-10 flex min-h-[44px] min-w-[120px] cursor-pointer items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] px-6 py-2.5 text-sm font-medium whitespace-nowrap text-[var(--foreground)] transition-colors hover:bg-primary-pale/40 active:bg-primary-pale/60 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            aria-label={t(lang, "no")}
          >
            {noPhrases[Math.min(noPhraseIndex, noPhrases.length - 1)]}
          </motion.button>

          <motion.button
            type="button"
            onClick={onYes}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            transition={{
              type: "spring",
              stiffness: 400,
              damping: 17,
              boxShadow: { duration: 2.2, repeat: Infinity, ease: "easeInOut" },
            }}
            className="btn-yes group order-1 z-20 flex min-h-[48px] min-w-[200px] shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full px-8 py-3 text-lg font-bold text-white transition-all duration-200 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-white"
            aria-label={yesLabel}
            animate={{ boxShadow: ["0 8px 24px rgba(217, 90, 120, 0.32)", "0 12px 34px rgba(217, 90, 120, 0.42)", "0 8px 24px rgba(217, 90, 120, 0.32)"] }}
          >
            <span>{yesLabel}</span>
            {stage === "marry" ? <Gem className="h-5 w-5 shrink-0" strokeWidth={2} /> : <Heart className="h-5 w-5 shrink-0 fill-current" strokeWidth={2} />}
          </motion.button>
        </motion.div>
      </div>
    </motion.div>
  );
}

function AcceptedState({
  valentineName,
  onShare,
  shared,
  onAskAgain,
  lang,
}: {
  valentineName: string | null;
  onShare: () => void;
  shared: boolean;
  onAskAgain: () => void;
  lang: Lang;
}) {
  const message = valentineName
    ? t(lang, "acceptedMessageWithName", { name: valentineName })
    : t(lang, "acceptedMessage");

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      className="flex flex-col items-center gap-5 text-center"
    >
      <div className="relative aspect-square w-full max-w-[220px]">
        <motion.div
          className="absolute -inset-3 rounded-full bg-primary/20 blur-2xl"
          animate={{ opacity: [0.4, 0.7, 0.4] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          aria-hidden
        />
        <div
          className="absolute inset-0 rounded-full ring-2 ring-primary/15 ring-offset-4 ring-offset-[var(--background)]"
          aria-hidden
        />
        <div
          className="relative h-full w-full overflow-hidden rounded-full bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url("${CELEBRATION_IMAGE}")` }}
          role="img"
          aria-label="Celebration illustration"
        />
      </div>

      <div className="space-y-2">
        <motion.h1
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          className="text-primary text-4xl font-bold tracking-tight sm:text-5xl"
        >
          {t(lang, "yay")}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="mx-auto max-w-[300px] text-lg leading-relaxed text-[var(--muted)] sm:text-xl"
        >
          {message}
        </motion.p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <motion.button
          type="button"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          onClick={onShare}
          className="flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-5 py-2.5 text-sm font-medium text-primary transition-colors hover:bg-primary/20 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          aria-label={shared ? t(lang, "copied") : t(lang, "share")}
        >
          {shared ? (
            <>
              <Check className="h-4 w-4" />
              <span>{t(lang, "copied")}</span>
            </>
          ) : (
            <>
              <Share2 className="h-4 w-4" />
              <span>{t(lang, "share")}</span>
            </>
          )}
        </motion.button>

        <motion.button
          type="button"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55 }}
          onClick={onAskAgain}
          className="flex min-h-[44px] items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] px-5 py-2.5 text-sm text-[var(--muted)] transition-colors hover:bg-primary-pale/30 hover:text-[var(--foreground)] focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          {t(lang, "askAgain")}
        </motion.button>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="flex gap-2 text-primary"
        aria-hidden
      >
        {[...Array(5)].map((_, i) => (
          <motion.span
            key={i}
            animate={{ scale: [1, 1.25, 1] }}
            transition={{
              duration: 0.7,
              delay: 0.6 + i * 0.12,
              repeat: Infinity,
              repeatDelay: 0.4,
            }}
          >
            <Heart className="h-9 w-9 fill-primary" strokeWidth={1.5} />
          </motion.span>
        ))}
      </motion.div>
    </motion.div>
  );
}

export default function ValentineProposal() {
  const [stage, setStage] = useState<Stage>("love");
  const [isAccepted, setIsAccepted] = useState(false);
  const [noButtonOffset, setNoButtonOffset] = useState({ x: 0, y: 0 });
  const [noPhraseIndex, setNoPhraseIndex] = useState(0);
  const [shared, setShared] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const searchParams = useSearchParams();
  const valentineName = useMemo(() => {
    const to = searchParams.get("to");
    return to && to.trim().length > 0 ? to.trim() : null;
  }, [searchParams]);

  const fromName = useMemo(() => {
    const from = searchParams.get("from");
    return from && from.trim().length > 0 ? from.trim() : null;
  }, [searchParams]);

  const dateParam = useMemo(() => searchParams.get("date"), [searchParams]);
  const [dateLabel, setDateLabel] = useState(() => formatCardDate(dateParam));

  useEffect(() => {
    setDateLabel(formatCardDate(dateParam));
  }, [dateParam]);

  const lang = useMemo((): Lang => {
    const l = searchParams.get("lang");
    return l === "es" ? "es" : "en";
  }, [searchParams]);

  const [proposalImage, setProposalImage] = useState<string>(PROPOSAL_IMAGES[0]);

  useEffect(() => {
    setProposalImage(PROPOSAL_IMAGES[Math.floor(Math.random() * PROPOSAL_IMAGES.length)]);
    track("viewed");
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined" && "serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }
  }, []);

  const handleShare = useCallback(async () => {
    if (typeof window === "undefined") return;
    const url = window.location.href;
    const title = "Do you love me? Will you marry me?";
    try {
      if (typeof navigator.share === "function") {
        await navigator.share({ title, url });
      } else {
        await navigator.clipboard.writeText(url);
      }
      setShared(true);
      track("shared");
    } catch {
      try {
        await navigator.clipboard.writeText(url);
        setShared(true);
        track("shared");
      } catch {
        setShared(false);
      }
    }
    setTimeout(() => setShared(false), 2500);
  }, []);

  const explode = useCallback((final: boolean) => {
    confetti(CONFETTI_OPTIONS);
    setTimeout(() => {
      confetti({
        ...CONFETTI_OPTIONS,
        particleCount: final ? 80 : 50,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
      });
      confetti({
        ...CONFETTI_OPTIONS,
        particleCount: final ? 80 : 50,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
      });
    }, 200);
  }, []);

  const handleYes = useCallback(() => {
    playSuccessSound();
    if (typeof navigator !== "undefined" && navigator.vibrate) navigator.vibrate(50);

    if (stage === "love") {
      track("clicked_love_yes");
      explode(false);
      setStage("marry");
      setNoButtonOffset({ x: 0, y: 0 });
      return;
    }

    track("clicked_marry_yes");
    setIsAccepted(true);
    explode(true);
  }, [explode, stage]);

  const handleNoHover = useCallback(() => {
    if (!cardRef.current) return;
    const bounds = cardRef.current.getBoundingClientRect();
    const maxX = Math.max(140, Math.min(260, bounds.width * 0.42));
    const maxY = Math.max(90, Math.min(180, bounds.height * 0.26));

    setNoButtonOffset((prev) => {
      let x = prev.x;
      let y = prev.y;
      let tries = 0;

      while (tries < 10) {
        x = (Math.random() * 2 - 1) * maxX;
        y = (Math.random() * 2 - 1) * maxY;
        const distance = Math.hypot(x - prev.x, y - prev.y);
        if (distance > 110) break;
        tries += 1;
      }

      return { x, y };
    });
    setNoPhraseIndex((i) => Math.min(i + 1, 99));
  }, []);

  const handleAskAgain = useCallback(() => {
    setStage("love");
    setIsAccepted(false);
    setNoButtonOffset({ x: 0, y: 0 });
    setNoPhraseIndex(0);
  }, []);

  return (
    <div
      ref={cardRef}
      className="romantic-gradient relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden p-4"
    >
      <motion.div
        className="pointer-events-none absolute -top-20 -left-16 h-64 w-64 rounded-full bg-accent-orb"
        animate={{ x: [0, 24, 0], y: [0, -18, 0], scale: [1, 1.08, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden
      />
      <motion.div
        className="pointer-events-none absolute -right-16 bottom-8 h-72 w-72 rounded-full bg-primary-orb"
        animate={{ x: [0, -26, 0], y: [0, 12, 0], scale: [1, 1.07, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden
      />
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        {FLOATING_HEART_POSITIONS.map((pos, i) => (
          <FloatingHeart key={i} delay={pos.delay} size={pos.size} position={pos.position} />
        ))}
      </div>

      <header className="fixed top-0 left-0 right-0 z-10 mx-auto flex w-full max-w-[960px] items-center justify-between px-5 py-4 sm:px-6">
        <div className="pointer-events-none flex items-center gap-2 text-[var(--foreground)]/90">
          <Heart className="text-primary size-5 shrink-0 fill-primary" strokeWidth={2} />
          <span className="text-sm font-semibold tracking-tight">{t(lang, "headerTitle")}</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex size-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)]/80 shadow-sm backdrop-blur-md">
            {stage === "marry" ? <Gem className="size-4 text-primary" strokeWidth={2} /> : <Heart className="size-4 fill-primary text-primary" strokeWidth={2} />}
          </div>
        </div>
      </header>

      <main className="relative z-10 flex w-full max-w-[520px] flex-col items-center gap-5">
        <AnimatePresence mode="wait">
          {!isAccepted ? (
            <ProposalCard
              key={stage}
              stage={stage}
              onYes={handleYes}
              onNoHover={handleNoHover}
              noButtonOffset={noButtonOffset}
              noPhraseIndex={noPhraseIndex}
              valentineName={valentineName}
              fromName={fromName}
              dateLabel={dateLabel}
              lang={lang}
              proposalImage={proposalImage}
            />
          ) : (
            <AcceptedState
              key="accepted"
              valentineName={valentineName}
              onShare={handleShare}
              shared={shared}
              onAskAgain={handleAskAgain}
              lang={lang}
            />
          )}
        </AnimatePresence>

        {!isAccepted && (
          <p className="flex items-center gap-2 text-[11px] font-medium text-primary/50 tracking-[0.2em] uppercase" role="presentation">
            <Sparkles className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} />
            {t(lang, "madeWithLove")}
            <Sparkles className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} />
          </p>
        )}
      </main>

      <div
        className="absolute top-1/2 left-1/2 -z-10 hidden h-[500px] w-[540px] -translate-x-1/2 -translate-y-1/2 -rotate-2 rounded-[var(--radius-card)] border border-[var(--border)] bg-primary/5 lg:block"
        aria-hidden
      />
      <div
        className="absolute top-1/2 left-1/2 -z-10 hidden h-[500px] w-[540px] -translate-x-1/2 -translate-y-1/2 rotate-2 rounded-[var(--radius-card)] border border-[var(--border)] bg-primary/5 lg:block"
        aria-hidden
      />
    </div>
  );
}


