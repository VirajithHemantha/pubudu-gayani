/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform, AnimatePresence } from "motion/react";
import { Calendar, Clock, MapPin, Heart, Volume2, VolumeX, Sparkles, Copy, ExternalLink, UserPlus, Users as UsersIcon } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { BrowserRouter, Routes, Route, useSearchParams } from "react-router-dom";

const WEDDING_DATE = new Date("2026-05-27T10:00:00");
const GOOGLE_SCRIPT_WEB_APP_URL = import.meta.env.VITE_GOOGLE_SCRIPT_WEB_APP_URL ?? "";

function AdminPage() {
  const [prefix, setPrefix] = useState("Mr.");
  const [name, setName] = useState("");
  const [place, setPlace] = useState("");
  const [mode, setMode] = useState("single");
  const [generatedLink, setGeneratedLink] = useState("");

  const generateLink = () => {
    const baseUrl = window.location.origin;
    const params = new URLSearchParams();
    if (name) params.set("n", name);
    if (prefix) params.set("t", prefix);
    if (place) params.set("p", place);
    params.set("m", mode === "both" ? "2" : "1");
    setGeneratedLink(`${baseUrl}?${params.toString()}`);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedLink);
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_20%_20%,rgba(150,123,182,0.1),transparent_40%),linear-gradient(160deg,#FAF9F6_0%,#F3E8FF_100%)] flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/80 backdrop-blur-xl p-10 rounded-[40px] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] max-w-xl w-full border border-white"
      >
        <div className="flex flex-col items-center mb-10 text-center">
          <div className="w-16 h-16 bg-gold/10 rounded-2xl flex items-center justify-center text-gold mb-4">
            <UserPlus size={32} />
          </div>
          <h1 className="text-4xl font-display text-ink">Invitation Portal</h1>
          <p className="text-stone-500 font-serif italic mt-2 text-lg">Generate personalized guest links</p>
        </div>

        <div className="space-y-8">
          <div className="grid grid-cols-2 gap-6">
            <div className="col-span-1">
              <label className="text-[10px] uppercase tracking-[0.3em] font-bold text-stone-400 block mb-3">Prefix / Title</label>
              <select
                value={prefix}
                onChange={(e) => setPrefix(e.target.value)}
                className="w-full bg-ivory-dark/30 border border-gold/20 rounded-2xl px-5 py-4 focus:border-gold outline-none transition-all text-stone-600 appearance-none"
              >
                <option>Mr.</option>
                <option>Mrs.</option>
                <option>Miss</option>
                <option>Mr. & Mrs.</option>
                <option>Family of</option>
              </select>
            </div>
            <div className="col-span-1">
              <label className="text-[10px] uppercase tracking-[0.3em] font-bold text-stone-400 block mb-3">RSVP Mode</label>
              <div className="flex bg-ivory-dark/30 p-1 rounded-2xl border border-gold/10">
                <button
                  onClick={() => setMode("single")}
                  className={`flex-1 py-3 rounded-xl text-[10px] uppercase tracking-widest font-bold transition-all ${mode === "single" ? "bg-white text-gold shadow-sm" : "text-stone-400"}`}
                >
                  Single
                </button>
                <button
                  onClick={() => setMode("both")}
                  className={`flex-1 py-3 rounded-xl text-[10px] uppercase tracking-widest font-bold transition-all ${mode === "both" ? "bg-white text-gold shadow-sm" : "text-stone-400"}`}
                >
                  Couple
                </button>
              </div>
            </div>
          </div>

          <div>
            <label className="text-[10px] uppercase tracking-[0.3em] font-bold text-stone-400 block mb-3">Guest Full Name</label>
            <input
              type="text"
              placeholder="e.g. John Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-ivory-dark/30 border border-gold/20 rounded-2xl px-5 py-4 focus:border-gold outline-none transition-all font-serif italic text-xl placeholder:text-stone-300"
            />
          </div>

          <div>
            <label className="text-[10px] uppercase tracking-[0.3em] font-bold text-stone-400 block mb-3">Guest Place / City</label>
            <input
              type="text"
              placeholder="e.g. Colombo"
              value={place}
              onChange={(e) => setPlace(e.target.value)}
              className="w-full bg-ivory-dark/30 border border-gold/20 rounded-2xl px-5 py-4 focus:border-gold outline-none transition-all font-serif italic text-xl placeholder:text-stone-300"
            />
          </div>

          <button
            onClick={generateLink}
            className="w-full bg-ink text-ivory py-5 rounded-2xl text-[10px] uppercase tracking-[0.4em] font-bold hover:bg-gold transition-all duration-500 shadow-xl"
          >
            Generate Exclusive Link
          </button>

          {generatedLink && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mt-10 p-8 bg-ivory-dark/50 rounded-3xl border border-gold/10"
            >
              <label className="text-[10px] uppercase tracking-[0.3em] font-bold text-stone-400 block mb-4">Personalized Link</label>
              <div className="flex items-center gap-3 bg-white p-2 rounded-2xl border border-gold/5 shadow-inner">
                <input
                  readOnly
                  value={generatedLink}
                  className="flex-1 bg-transparent px-4 py-2 outline-none text-xs text-stone-600 truncate"
                />
                <button
                  onClick={copyToClipboard}
                  className="p-3 bg-gold/10 text-gold rounded-xl hover:bg-gold hover:text-white transition-all"
                >
                  <Copy size={18} />
                </button>
                <a
                  href={generatedLink}
                  target="_blank"
                  className="p-3 bg-ink text-ivory rounded-xl hover:bg-gold transition-all"
                >
                  <ExternalLink size={18} />
                </a>
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  );
}

export function MainApp() {
  const [searchParams] = useSearchParams();
  const guestName = searchParams.get("n");
  const guestPrefix = searchParams.get("t");
  const guestPlace = searchParams.get("p");
  const guestMode = searchParams.get("m") || "1";

  const [isLoading, setIsLoading] = useState(true);
  const [isEnvelopeOpened, setIsEnvelopeOpened] = useState(false);
  const [showWebsite, setShowWebsite] = useState(false);
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());
  const [isMuted, setIsMuted] = useState(true);
  const [rsvpForm, setRsvpForm] = useState({
    fullName: guestName ? `${guestPrefix ? guestPrefix + " " : ""}${guestName}` : "",
    guests: guestMode === "2" ? "Both Coming" : "Coming",
    dietaryNotes: ""
  });
  const [wishForm, setWishForm] = useState({
    name: "",
    message: ""
  });
  const [rsvpStatus, setRsvpStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [wishStatus, setWishStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const submitToGoogleSheets = async (payload: Record<string, string>) => {
    const body = new URLSearchParams(payload);

    await fetch(GOOGLE_SCRIPT_WEB_APP_URL, {
      method: "POST",
      mode: "no-cors",
      body
    });
  };

  const handleRsvpSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!rsvpForm.fullName.trim()) {
      setRsvpStatus("error");
      return;
    }

    if (!GOOGLE_SCRIPT_WEB_APP_URL.trim()) {
      setRsvpStatus("error");
      return;
    }

    setRsvpStatus("sending");

    try {
      await submitToGoogleSheets({
        formType: "rsvp",
        fullName: rsvpForm.fullName,
        guests: rsvpForm.guests,
        dietaryNotes: rsvpForm.dietaryNotes
      });

      setRsvpStatus("success");
      setRsvpForm({
        fullName: "",
        guests: "1 Guest (Just Me)",
        dietaryNotes: ""
      });
    } catch {
      setRsvpStatus("error");
    }
  };

  const handleWishSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!wishForm.name.trim() || !wishForm.message.trim()) {
      setWishStatus("error");
      return;
    }

    if (!GOOGLE_SCRIPT_WEB_APP_URL.trim()) {
      setWishStatus("error");
      return;
    }

    setWishStatus("sending");

    try {
      await submitToGoogleSheets({
        formType: "wish",
        name: wishForm.name,
        message: wishForm.message
      });

      setWishStatus("success");
      setWishForm({ name: "", message: "" });
    } catch {
      setWishStatus("error");
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 3500);
    return () => clearTimeout(timer);
  }, []);

  const handleOpenEnvelope = () => {
    setIsEnvelopeOpened(true);
    setTimeout(() => {
      setShowWebsite(true);
    }, 5000); // Delay to show the card before loading site
  };

  const { scrollYProgress } = useScroll();

  const opacity = useTransform(scrollYProgress, [0, 0.05], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.1], [1, 0.95]);

  function calculateTimeLeft() {
    const difference = +WEDDING_DATE - +new Date();
    let timeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 };
    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60)
      };
    }
    return timeLeft;
  }

  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(calculateTimeLeft()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.4;
    audio.muted = isMuted;

    if (showWebsite && !isMuted) {
      void audio.play().catch(() => {
        // Playback can fail until a user interaction occurs.
      });
    }

    if (isMuted) {
      audio.pause();
    }
  }, [isMuted, showWebsite]);

  return (
    <AnimatePresence mode="wait">
      {isLoading ? (
        <motion.div
          key="heart-loader"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 1 }}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center overflow-hidden"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(150,123,182,0.15),transparent_40%),radial-gradient(circle_at_80%_80%,rgba(112,81,148,0.12),transparent_40%),linear-gradient(160deg,#FAF9F6_0%,#F3E8FF_50%,#E6E6FA_100%)]" />

          {/* Animated Background Orbs */}
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.1, 0.2, 0.1],
              x: [0, 50, 0],
              y: [0, 30, 0]
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-purple-200/30 rounded-full blur-[100px]"
          />
          <motion.div
            animate={{
              scale: [1.2, 1, 1.2],
              opacity: [0.1, 0.2, 0.1],
              x: [0, -50, 0],
              y: [0, -30, 0]
            }}
            transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
            className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-lavender-200/30 rounded-full blur-[120px]"
          />

          {[...Array(10)].map((_, i) => (
            <motion.div
              key={`loader-spark-${i}`}
              initial={{ opacity: 0.2, y: 30 }}
              animate={{
                opacity: [0.1, 0.6, 0.1],
                y: [0, -26, 0],
                x: [0, i % 2 === 0 ? 8 : -8, 0]
              }}
              transition={{
                duration: 3 + i * 0.2,
                repeat: Infinity,
                delay: i * 0.15,
                ease: "easeInOut"
              }}
              className="absolute w-1.5 h-1.5 rounded-full bg-gold/40"
              style={{
                left: `${12 + i * 8}%`,
                top: `${20 + (i % 5) * 12}%`
              }}
            />
          ))}

          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="mb-12 text-center z-10"
          >
            <span className="text-[10px] uppercase tracking-[0.8em] text-gold-dark/60 font-bold block">A Journey of Love Begins</span>
          </motion.div>

          <div className="relative flex items-center justify-center z-10">
            {/* Outer Halo */}
            <motion.div
              animate={{
                scale: [1, 1.08, 1],
                opacity: [0.25, 0.5, 0.25]
              }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute w-[340px] h-[340px] md:w-[520px] md:h-[520px] rounded-full border border-gold/20"
            />

            {/* Pulsing Heart Frame */}
            <motion.div
              animate={{
                scale: [1, 1.1, 1],
                opacity: [0.5, 1, 0.5]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute w-[300px] h-[300px] md:w-[450px] md:h-[450px]"
            >
              <svg viewBox="0 0 200 200" className="w-full h-full text-gold/20 fill-current">
                <path d="M100 180c-20-20-80-70-80-110 0-30 20-50 50-50 15 0 25 10 30 15 5-5 15-15 30-15 30 0 50 20 50 50 0 40-60 90-80 110z" />
              </svg>
            </motion.div>

            {/* Main Heart Frame */}
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="relative w-[320px] h-[320px] md:w-[480px] md:h-[480px] flex flex-col items-center justify-center"
            >
              <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full text-gold fill-none stroke-current stroke-[0.6] drop-shadow-[0_0_14px_rgba(138,109,59,0.4)]">
                <path d="M100 180c-20-20-80-70-80-110 0-30 20-50 50-50 15 0 25 10 30 15 5-5 15-15 30-15 30 0 50 20 50 50 0 40-60 90-80 110z" />
              </svg>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 1 }}
                className="text-center z-10"
              >
                <h1 className="text-4xl md:text-6xl font-display text-ink mb-2 leading-none tracking-tight">Ramesh</h1>
                <div className="flex items-center justify-center gap-6 my-4">
                  <div className="h-px w-8 bg-gold/30" />
                  <span className="text-2xl md:text-4xl font-serif italic text-gold-dark">&</span>
                  <div className="h-px w-8 bg-gold/30" />
                </div>
                <h1 className="text-4xl md:text-6xl font-display text-ink leading-none tracking-tight">Sewwandi</h1>
              </motion.div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2, duration: 1 }}
            className="mt-12 text-center z-10"
          >
            <div className="flex gap-3 justify-center">
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  animate={{ scale: [1, 1.5, 1], opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                  className="w-1.5 h-1.5 rounded-full bg-gold"
                />
              ))}
            </div>
            <p className="text-[9px] uppercase tracking-[0.5em] text-stone-400 mt-6 font-medium">Wedding Invitation Loading...</p>
          </motion.div>
        </motion.div>
      ) : !showWebsite ? (
        <motion.div
          key="envelope-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.1 }}
          transition={{ duration: 1 }}
          className="fixed inset-0 z-[100] envelope-stage flex items-center justify-center p-4 overflow-hidden"
        >
          <div className="envelope-ornament envelope-ornament-left" />
          <div className="envelope-ornament envelope-ornament-right" />

          <div className="envelope-wrapper w-full max-w-[600px]">
            <div className="envelope-heading text-center mb-10">
              <span className="text-[10px] uppercase tracking-[0.45em] text-gold-dark/70 font-semibold">Wedding Invitation</span>
              <h2 className="text-4xl md:text-5xl font-display mt-3 mb-2">A Sealed Letter of Love</h2>
              <p className="text-stone-500 font-serif italic text-lg">Open the wax seal to reveal your exclusive invitation.</p>
            </div>

            <div className={`envelope ${isEnvelopeOpened ? 'open' : ''}`}>
              <div className="envelope-flap" />
              <div className="envelope-glow" />

              <div className="envelope-card glass relative">
                <div className="absolute inset-4 border border-gold/10 pointer-events-none" />
                <Sparkles className="text-gold mb-6 opacity-60" size={20} />
                <h2 className="text-2xl md:text-3xl font-display mb-6 tracking-wide">You Are Gracefully Invited</h2>

                {guestName && (
                  <div className="mb-8">
                    <p className="text-gold-dark font-serif italic text-2xl md:text-3xl mb-1">
                      {guestPrefix} {guestName}
                    </p>
                    {guestPlace && (
                      <p className="text-stone-400 text-[10px] uppercase tracking-[0.3em]">
                        From {guestPlace}
                      </p>
                    )}
                  </div>
                )}

                <div className="flex flex-col items-center gap-2 mb-8">
                  <p className="text-stone-400 text-[9px] uppercase tracking-[0.4em] mb-4">To witness and bless the union of</p>
                  <span className="text-4xl md:text-5xl font-serif italic text-gold-dark tracking-wider drop-shadow-sm px-4">Ramesh & Sewwandi</span>
                </div>
                <div className="flex items-center gap-4 mb-8">
                  <div className="h-px w-6 bg-gold/20" />
                  <Heart size={12} className="text-gold/40" />
                  <div className="h-px w-6 bg-gold/20" />
                </div>
                <p className="text-stone-400 text-[8px] uppercase tracking-[0.5em] font-bold">A private invitation awaits inside</p>
              </div>

              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                style={{ x: "-50%", y: "-50%" }}
                className="gold-seal"
                onClick={handleOpenEnvelope}
              >
                <Heart size={24} fill="white" />
              </motion.div>
            </div>

            {!isEnvelopeOpened && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center mt-10"
              >
                <p className="text-stone-500 font-serif italic text-xl animate-pulse">
                  Tap the wax seal to open
                </p>
              </motion.div>
            )}
          </div>
        </motion.div>
      ) : (
        <motion.div
          key="main-website"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
          className="relative min-h-screen bg-ivory text-ink selection:bg-gold/20 selection:text-gold-dark overflow-x-hidden font-sans"
        >
          <audio
            ref={audioRef}
            src="/paulyudin-wedding-485932.mp3"
            loop
            preload="auto"
          />

          {/* Scroll Progress Rail */}
          <motion.div
            style={{ scaleY: scrollYProgress }}
            className="fixed left-0 top-0 bottom-0 w-1 bg-gold origin-top z-50 hidden md:block"
          />

          {/* Floating Audio Control (Visual) */}
          <button
            onClick={() => setIsMuted(!isMuted)}
            className="fixed top-8 right-8 z-50 w-12 h-12 rounded-full glass flex items-center justify-center text-gold-dark hover:scale-110 transition-transform"
          >
            {isMuted ? <Volume2 size={20} /> : <VolumeX size={20} />}
          </button>

          {/* Hero Section: Split Editorial Layout */}
          <section className="relative h-screen flex flex-col md:flex-row overflow-hidden border-b border-gold/10">
            {/* Left Pane: Image */}
            <div className="relative w-full md:w-1/2 h-1/2 md:h-full overflow-hidden">
              <motion.div
                initial={{ scale: 1.2 }}
                animate={{ scale: 1 }}
                transition={{ duration: 3, ease: "easeOut" }}
                className="absolute inset-0"
              >
                <img
                  src="/Screenshot 2026-04-23 163309.png"
                  alt="Wedding Background"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
              <div className="absolute inset-0 bg-gold/5 mix-blend-overlay" />

              {/* Vertical Rail Text */}
              <div className="absolute left-8 bottom-12 hidden md:block">
                <span className="vertical-text text-[10px] uppercase tracking-[0.8em] text-white/60 font-medium">
                  EST. MAY TWENTY SEVENTH • TWO THOUSAND TWENTY SIX
                </span>
              </div>
            </div>

            {/* Right Pane: Content */}
            <div className="w-full md:w-1/2 h-1/2 md:h-full bg-ivory-dark flex flex-col justify-center px-8 md:px-20 relative">
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5, duration: 1.2 }}
              >
                {guestName && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1, duration: 1 }}
                    className="mb-6"
                  >
                    <span className="text-stone-400 font-serif italic text-2xl">Welcome,</span>
                    <span className="text-gold-dark font-serif italic text-2xl ml-2">{guestPrefix} {guestName}</span>
                  </motion.div>
                )}
                <div className="flex items-center gap-4 mb-8">
                  <div className="h-px w-12 bg-gold" />
                  <span className="text-gold-dark uppercase tracking-[0.4em] text-[10px] font-semibold">
                    The Union of Two Souls
                  </span>
                </div>

                <h1 className="text-7xl md:text-[120px] leading-[0.85] mb-12 font-display">
                  Ramesh <br />
                  <span className="italic text-gold-dark ml-8 md:ml-16">&</span> Sewwandi
                </h1>

                <div className="flex flex-col gap-6">
                  <div className="flex items-baseline gap-4">
                    <span className="text-5xl font-serif italic text-gold">27</span>
                    <div className="flex flex-col">
                      <span className="text-xs uppercase tracking-widest font-bold">May</span>
                      <span className="text-xs uppercase tracking-widest text-stone-400">2026</span>
                    </div>
                  </div>
                  <p className="text-stone-500 font-serif italic text-xl max-w-sm">
                    Join us as we celebrate a love that was written in the stars.
                  </p>
                </div>
              </motion.div>

              {/* Scroll Indicator */}
              <motion.div
                style={{ opacity }}
                className="absolute bottom-12 right-12 flex flex-col items-center gap-4"
              >
                <span className="vertical-text text-[9px] uppercase tracking-[0.4em] text-stone-400">Scroll</span>
                <motion.div
                  animate={{ y: [0, 12, 0] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="w-px h-12 bg-gold/30"
                />
              </motion.div>
            </div>
          </section>

          {/* Countdown: Minimalist Data Grid */}
          <section className="py-32 bg-ivory-dark relative">
            <div className="max-w-6xl mx-auto px-8">
              <div className="grid grid-cols-2 md:grid-cols-4 border border-gold/20">
                {Object.entries(timeLeft).map(([unit, value], index) => (
                  <div key={unit} className={`p-12 flex flex-col items-center justify-center ${index !== 3 ? 'border-r border-gold/20' : ''} ${index < 2 ? 'border-b md:border-b-0 border-gold/20' : ''}`}>
                    <motion.span
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      className="text-6xl md:text-8xl font-display text-ink mb-4"
                    >
                      {value.toString().padStart(2, '0')}
                    </motion.span>
                    <span className="text-[10px] uppercase tracking-[0.5em] text-gold-dark font-bold">{unit}</span>
                  </div>
                ))}
              </div>
              <div className="mt-12 text-center">
                <p className="text-stone-400 uppercase tracking-[0.3em] text-[10px]">Countdown to our forever</p>
              </div>
            </div>
          </section>

          {/* Invitation: Prestige Layout */}
          <section className="py-40 bg-ivory-dark relative overflow-hidden">
            {/* Decorative Oversized Number */}
            <div className="absolute -left-20 top-1/2 -translate-y-1/2 opacity-[0.03] pointer-events-none">
              <span className="text-[400px] font-display leading-none">27</span>
            </div>

            <div className="max-w-4xl mx-auto px-8 relative z-10">
              <div className="grid md:grid-cols-2 gap-24 items-center">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                >
                  <h2 className="text-5xl md:text-7xl mb-12 font-display leading-tight">
                    The <br />
                    <span className="italic text-gold">Invitation</span>
                  </h2>
                  <p className="text-stone-600 font-serif text-lg italic leading-relaxed text-center md:text-left mb-4">
                    Mr. & Mrs. Marasingha <br />
                    <span className="text-sm not-italic uppercase tracking-widest text-stone-400">Groom's Parents</span>
                  </p>
                  <p className="text-stone-600 font-serif text-lg italic leading-relaxed text-center md:text-left mb-8">
                    Mr. & Mrs. Weerarathne <br />
                    <span className="text-sm not-italic uppercase tracking-widest text-stone-400">Bride's Parents</span>
                  </p>
                  {guestName && (
                    <p className="text-gold-dark font-serif text-2xl italic mb-6">
                      Dear {guestPrefix} {guestName},
                    </p>
                  )}
                  <p className="font-serif text-xl italic leading-relaxed">
                    We request the honor of your presence as we exchange our vows and begin our new life together.
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="relative aspect-[4/5] rounded-t-full border-t border-x border-gold/30 p-4"
                >
                  <div className="w-full h-full rounded-t-full overflow-hidden">
                    <img
                      src="https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&q=80&w=1000"
                      alt="Invitation Detail"
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  {/* Floating Badge */}
                  <div className="absolute -bottom-8 -right-8 w-32 h-32 rounded-full bg-gold flex items-center justify-center text-white p-4 text-center shadow-2xl rotate-12">
                    <span className="text-[10px] uppercase tracking-widest font-bold">You are Invited</span>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* Details: Hardware/Tool Style Grid */}
          <section className="py-40 bg-ink text-ivory">
            <div className="max-w-6xl mx-auto px-8">
              <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
                <div>
                  <span className="text-gold uppercase tracking-[0.5em] text-[10px] font-bold mb-4 block">The Itinerary</span>
                  <h2 className="text-5xl md:text-7xl font-display">Event Details</h2>
                </div>
                <div className="h-px flex-1 bg-gold/20 mx-8 hidden md:block" />
                <div className="text-right">
                  <span className="text-stone-400 font-serif italic text-xl">Royal Dream Palace</span>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-px bg-gold/20 border border-gold/20">
                {[
                  { icon: <Calendar size={24} />, title: "The Date", detail: "Wednesday, May 27", sub: "2026" },
                  { icon: <Clock size={24} />, title: "The Time", detail: "10:00 AM", sub: "Poruwa Ceremony" },
                  { icon: <MapPin size={24} />, title: "The Venue", detail: "Royal Dream Palace", sub: "Aththanagalla" }
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ backgroundColor: "rgba(212, 175, 55, 0.05)" }}
                    className="bg-ink p-16 flex flex-col items-center text-center group transition-colors"
                  >
                    <div className="text-gold mb-8 group-hover:scale-110 transition-transform duration-500">
                      {item.icon}
                    </div>
                    <h3 className="text-[10px] uppercase tracking-[0.4em] text-stone-500 mb-6 font-bold">{item.title}</h3>
                    <p className="text-3xl font-display mb-2">{item.detail}</p>
                    <p className="text-stone-500 font-serif italic">{item.sub}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          <section className="py-32 bg-[#F3E8FF] border-t border-gold/10">
            <div className="max-w-4xl mx-auto px-8">
              <div className="flex flex-col items-center text-center">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="bg-white border border-gold/20 rounded-3xl p-8 md:p-12 w-full shadow-xl"
                >
                  <span className="text-gold-dark uppercase tracking-[0.4em] text-[10px] font-bold block mb-4">Venue Location</span>
                  <h2 className="text-4xl md:text-5xl font-display mb-6">Royal Dream Palace</h2>
                  <p className="text-stone-500 font-serif italic text-xl mb-8">Aththanagalla, Sri Lanka</p>
                  <div className="space-y-3 text-stone-500 text-sm uppercase tracking-[0.2em]">
                    <p>Wednesday, May 27, 2026</p>
                    <p>10:00 AM - 04:00 PM</p>
                  </div>
                  <a
                    href="https://maps.google.com/?q=Royal+Dream+Palace+Aththanagalla"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-10 inline-flex items-center gap-3 px-8 py-4 bg-ink text-ivory rounded-full text-[10px] uppercase tracking-[0.35em] font-bold hover:bg-gold transition-colors"
                  >
                    <MapPin size={16} />
                    Connect Live Location
                  </a>
                </motion.div>
              </div>
            </div>
          </section>

          {/* RSVP: Minimal Luxury */}
          <section className="py-40 bg-ivory-dark border-t border-gold/10">
            <div className="max-w-2xl mx-auto px-8 text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <Sparkles className="text-gold mx-auto mb-8" size={32} />
                <h2 className="text-5xl md:text-6xl font-display mb-6">Will You Join Us?</h2>
                {guestName && (
                  <p className="text-gold-dark font-serif italic text-2xl mb-4">
                    {guestName}, we would be honored to have you.
                  </p>
                )}
                <p className="text-stone-400 font-serif italic text-xl mb-16">
                  Kindly respond by the twenty seventh of April
                </p>

                <form className="space-y-10 text-left" onSubmit={handleRsvpSubmit}>
                  <div>
                    <label className="text-[10px] uppercase tracking-[0.35em] font-bold text-stone-400 block mb-3">Full Name</label>
                    <input
                      type="text"
                      placeholder="John & Jane Doe"
                      value={rsvpForm.fullName}
                      onChange={(e) => {
                        setRsvpStatus("idle");
                        setRsvpForm((prev) => ({ ...prev, fullName: e.target.value }));
                      }}
                      className="w-full bg-transparent border border-gold/30 rounded-2xl px-5 py-4 focus:border-gold outline-none transition-all font-serif italic text-xl placeholder:text-stone-500"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] uppercase tracking-[0.35em] font-bold text-stone-400 block mb-3">RSVP Confirmation</label>
                    <select
                      value={rsvpForm.guests}
                      onChange={(e) => {
                        setRsvpStatus("idle");
                        setRsvpForm((prev) => ({ ...prev, guests: e.target.value }));
                      }}
                      className="w-full bg-transparent border border-gold/30 rounded-2xl px-5 py-4 focus:border-gold outline-none transition-all text-stone-600"
                    >
                      {guestMode === "2" ? (
                        <>
                          <option>Both Coming</option>
                          <option>One Coming</option>
                          <option>None Coming</option>
                        </>
                      ) : (
                        <>
                          <option>Coming</option>
                          <option>Not Coming</option>
                        </>
                      )}
                    </select>
                  </div>

                  <div>
                    <label className="text-[10px] uppercase tracking-[0.35em] font-bold text-stone-400 block mb-3">Dietary Notes</label>
                    <textarea
                      rows={4}
                      placeholder="Allergies, Vegan, etc."
                      value={rsvpForm.dietaryNotes}
                      onChange={(e) => {
                        setRsvpStatus("idle");
                        setRsvpForm((prev) => ({ ...prev, dietaryNotes: e.target.value }));
                      }}
                      className="w-full bg-transparent border border-gold/30 rounded-2xl px-5 py-4 focus:border-gold outline-none transition-all text-stone-600 resize-none"
                    />
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    disabled={rsvpStatus === "sending"}
                    className="w-full px-8 py-5 bg-ink text-ivory rounded-full text-[10px] uppercase tracking-[0.4em] font-bold shadow-2xl hover:bg-gold transition-all duration-500"
                  >
                    {rsvpStatus === "sending" ? "Sending RSVP..." : "Send RSVP"}
                  </motion.button>

                  {rsvpStatus === "success" && (
                    <p className="text-sm text-green-700 text-center">RSVP sent successfully.</p>
                  )}
                  {rsvpStatus === "error" && (
                    <p className="text-sm text-red-600 text-center">Please add your full name and ensure VITE_GOOGLE_SCRIPT_WEB_APP_URL is set in .env.</p>
                  )}
                </form>
              </motion.div>
            </div>
          </section>

          {/* Blessings & Wishes */}
          <section className="py-36 bg-ivory-dark border-t border-gold/10">
            <div className="max-w-4xl mx-auto px-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-14"
              >
                <Heart className="text-gold mx-auto mb-6" size={28} />
                <h2 className="text-5xl md:text-6xl font-display mb-4">Blessings & Wishes</h2>
                <p className="text-stone-500 font-serif italic text-xl">Share your love and warm words for our new journey.</p>
              </motion.div>

              <motion.form
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                onSubmit={handleWishSubmit}
                className="bg-ivory border border-gold/20 rounded-3xl p-8 md:p-10 space-y-6"
              >
                <input
                  type="text"
                  placeholder="Your Name"
                  value={wishForm.name}
                  onChange={(e) => {
                    setWishStatus("idle");
                    setWishForm((prev) => ({ ...prev, name: e.target.value }));
                  }}
                  className="w-full bg-transparent border border-gold/30 rounded-2xl px-5 py-4 focus:border-gold outline-none transition-all"
                />
                <textarea
                  rows={5}
                  placeholder="Write your blessing or wish..."
                  value={wishForm.message}
                  onChange={(e) => {
                    setWishStatus("idle");
                    setWishForm((prev) => ({ ...prev, message: e.target.value }));
                  }}
                  className="w-full bg-transparent border border-gold/30 rounded-2xl px-5 py-4 focus:border-gold outline-none transition-all resize-none"
                />
                <button
                  type="submit"
                  disabled={wishStatus === "sending"}
                  className="px-10 py-4 bg-gold text-white rounded-full text-[10px] uppercase tracking-[0.35em] font-bold hover:bg-gold-dark transition-colors"
                >
                  {wishStatus === "sending" ? "Sending Wish..." : "Send Blessing"}
                </button>

                {wishStatus === "success" && (
                  <p className="text-sm text-green-700">Wish sent successfully.</p>
                )}
                {wishStatus === "error" && (
                  <p className="text-sm text-red-600">Please fill your name and message, and ensure VITE_GOOGLE_SCRIPT_WEB_APP_URL is set in .env.</p>
                )}
              </motion.form>
            </div>
          </section>

          {/* Footer: Minimalist Branding */}
          <footer className="py-24 bg-ivory-dark text-center">
            <div className="max-w-4xl mx-auto px-8">
              <div className="h-px w-full bg-gold/10 mb-16" />
              <h2 className="text-4xl font-display mb-4">R <span className="text-gold italic">&</span> S</h2>
              <p className="text-[9px] uppercase tracking-[0.6em] text-stone-400 mb-12">Ramesh & Sewwandi • 2026</p>
              <div className="flex justify-center gap-8 text-gold/40">
                <Heart size={16} />
                <Sparkles size={16} />
                <Heart size={16} />
              </div>
            </div>
          </footer>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/" element={<MainApp />} />
      </Routes>
    </BrowserRouter>
  );
}


