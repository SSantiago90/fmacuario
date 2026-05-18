import { useState, useRef, useEffect, useCallback } from "react";
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Phone,
  MapPin,
  Clock,
  Radio,
  Menu,
  X,
  ChevronDown,
  Music,
  Calendar,
  Mic2,
  Users,
  History,
  Mail,
  ExternalLink,
  MessageCircle,
  Share2,
  Smartphone,
  Download,
  Apple,
  Wifi,
} from "lucide-react";

/* ─── Logo Image Component ─── */
function FMAcuarioLogo({
  className = "",
  imgClassName = "",
}: {
  className?: string;
  imgClassName?: string;
}) {
  return (
    <div className={className}>
      <img
        src="/logo.png"
        alt="FM Acuario 90.5 MHz"
        className={`w-full h-full object-contain ${imgClassName}`}
      />
    </div>
  );
}

/* ─── Audio Visualizer ─── */
function AudioVisualizer({ isActive }: { isActive: boolean }) {
  return (
    <div className="flex items-end justify-center gap-[3px] h-16 w-full max-w-xs mx-auto">
      {Array.from({ length: 20 }).map((_, i) => (
        <div
          key={i}
          className={`visualizer-bar ${isActive ? "active" : ""}`}
          style={{
            height: isActive ? undefined : "8%",
            opacity: isActive ? 1 : 0.3,
          }}
        />
      ))}
    </div>
  );
}

/* ─── Header ─── */
function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Inicio", href: "#inicio" },
    { label: "En Vivo", href: "#vivo" },
    { label: "Historia", href: "#historia" },
    { label: "Programación", href: "#programacion" },
    { label: "Nuestra App", href: "#app" },
    { label: "Contacto", href: "#contacto" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-navy-900/95 backdrop-blur-xl shadow-lg shadow-black/20 border-b border-navy-600/30"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <a href="#inicio" className="flex items-center gap-2 group">
            <FMAcuarioLogo className="w-10 h-10 sm:w-12 sm:h-12" />
            <div className="hidden sm:block">
              <p className="text-white font-bold text-sm leading-tight font-[family-name:var(--font-heading)]">
                FM ACUARIO
              </p>
              <p className="text-cyan-400 text-xs font-medium">90.5 MHz</p>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-4 py-2 text-sm text-slate-300 hover:text-cyan-400 transition-colors rounded-lg hover:bg-navy-700/50"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-slate-300 hover:text-white rounded-lg hover:bg-navy-700/50 transition-colors"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${
          mobileMenuOpen ? "max-h-[28rem] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-navy-900/98 backdrop-blur-xl border-t border-navy-600/30 px-4 py-3 space-y-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-4 py-3 text-slate-300 hover:text-cyan-400 hover:bg-navy-700/50 rounded-lg transition-colors text-sm"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}

/* ─── Hero / Live Player Section ─── */
function HeroPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(75);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = new Audio();
    audio.crossOrigin = "anonymous";
    audio.src = "https://streaming.radiostreamlive.com/radiolatinahd-aacp";
    audio.volume = volume / 100;
    audioRef.current = audio;
    return () => {
      audio.pause();
      audio.src = "";
    };
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume / 100;
    }
  }, [volume, isMuted]);

  const togglePlay = useCallback(async () => {
    if (!audioRef.current) return;
    try {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        await audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    } catch {
      setIsPlaying(!isPlaying);
    }
  }, [isPlaying]);

  const toggleMute = useCallback(() => {
    setIsMuted(!isMuted);
  }, [isMuted]);

  return (
    <section
      id="vivo"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Background effects */}
      <div className="absolute inset-0 bg-navy-900">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-400/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-accent/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-400/3 rounded-full blur-[100px]" />
      </div>

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,212,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.3) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
        {/* Real Logo image */}
        <div className="float-animation mb-6 inline-block">
          <FMAcuarioLogo
            className="w-36 h-36 sm:w-48 sm:h-48 mx-auto"
            imgClassName="drop-shadow-[0_0_40px_rgba(0,212,255,0.35)]"
          />
        </div>

        {/* Title */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold font-[family-name:var(--font-heading)] mb-3 tracking-tight">
          <span className="gradient-text">FM Acuario</span>
          <span className="text-white"> 90.5 MHz</span>
        </h1>

        <p className="text-slate-400 text-sm sm:text-base md:text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
          Somos la primera emisora de la ciudad de{" "}
          <span className="text-cyan-400 font-medium">San José de Feliciano</span>
        </p>

        {/* Player Card */}
        <div className="glass-card glow-pulse rounded-2xl p-6 sm:p-8 max-w-lg mx-auto">
          {/* Live indicator */}
          <div className="flex items-center justify-center gap-2 mb-6">
            <span
              className={`w-2.5 h-2.5 rounded-full ${
                isPlaying ? "bg-red-500 live-pulse" : "bg-slate-500"
              }`}
            />
            <span
              className={`text-xs font-bold uppercase tracking-widest ${
                isPlaying ? "text-red-400" : "text-slate-500"
              }`}
            >
              {isPlaying ? "En Vivo" : "Sin Conexión"}
            </span>
          </div>

          {/* Visualizer */}
          <div className="mb-6">
            <AudioVisualizer isActive={isPlaying} />
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mb-6">
            <button
              onClick={togglePlay}
              className={`w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300 ${
                isPlaying
                  ? "bg-gradient-to-br from-cyan-400 to-blue-accent shadow-lg shadow-cyan-400/25 hover:shadow-cyan-400/40"
                  : "bg-navy-600 hover:bg-navy-500 border border-navy-500"
              }`}
              aria-label={isPlaying ? "Pausar" : "Reproducir"}
            >
              {isPlaying ? (
                <Pause size={28} className="text-white" fill="white" />
              ) : (
                <Play size={28} className="text-cyan-400 ml-1" fill="currentColor" />
              )}
            </button>
          </div>

          {/* Volume Control */}
          <div className="flex items-center gap-3 max-w-xs mx-auto">
            <button
              onClick={toggleMute}
              className="text-slate-400 hover:text-cyan-400 transition-colors"
              aria-label={isMuted ? "Activar sonido" : "Silenciar"}
            >
              {isMuted || volume === 0 ? (
                <VolumeX size={20} />
              ) : (
                <Volume2 size={20} />
              )}
            </button>
            <input
              type="range"
              min="0"
              max="100"
              value={isMuted ? 0 : volume}
              onChange={(e) => {
                setVolume(Number(e.target.value));
                if (isMuted) setIsMuted(false);
              }}
              className="flex-1 cursor-pointer"
            />
            <span className="text-xs text-slate-500 w-8 text-right">
              {isMuted ? "0" : volume}%
            </span>
          </div>

          <p className="text-slate-500 text-xs mt-4">
            Presioná play para escuchar la transmisión en vivo
          </p>
        </div>

        {/* Scroll indicator */}
        <a
          href="#historia"
          className="inline-flex flex-col items-center gap-2 mt-12 text-slate-500 hover:text-cyan-400 transition-colors group"
        >
          <span className="text-xs uppercase tracking-widest">Descubrí más</span>
          <ChevronDown size={20} className="animate-bounce" />
        </a>
      </div>
    </section>
  );
}

/* ─── Nuestra Historia Section ─── */
function NuestraHistoria() {
  return (
    <section id="historia" className="relative py-20 sm:py-28">
      <div className="absolute inset-0 bg-gradient-to-b from-navy-900 via-navy-800 to-navy-900" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-400/10 border border-cyan-400/20 mb-4">
            <History size={14} className="text-cyan-400" />
            <span className="text-cyan-400 text-xs font-semibold uppercase tracking-widest">
              Nuestra Historia
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-[family-name:var(--font-heading)] text-white">
            Más de <span className="gradient-text">35 años</span> de historia
          </h2>
        </div>

        {/* Content Grid */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {/* Main Text */}
          <div className="glass-card rounded-2xl p-6 sm:p-8">
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-4 font-[family-name:var(--font-heading)]">
              Una voz que trasciende generaciones
            </h3>
            <p className="text-slate-300 leading-relaxed mb-4">
              Fundada en <span className="text-cyan-400 font-semibold">1988</span> por{" "}
              <span className="text-white font-semibold">Miguel Benítez</span>, FM Acuario 90.5 MHz
              nació como un sueño que se transformó en la primera emisora de la ciudad de San José
              de Feliciano, Entre Ríos.
            </p>
            <p className="text-slate-300 leading-relaxed mb-4">
              Actualmente dirigida por{" "}
              <span className="text-white font-semibold">Rodolfo Bernardini</span>, la radio se ha
              consolidado como el{" "}
              <span className="text-cyan-400 font-semibold">
                centro neurálgico de información
              </span>{" "}
              de la ciudad, acompañando a la comunidad en cada momento importante.
            </p>
            <p className="text-slate-300 leading-relaxed">
              Con una programación diversa y comprometida con la realidad local, FM Acuario sigue
              siendo el puente que conecta a los vecinos de San José de Feliciano con la
              información, la cultura y el entretenimiento.
            </p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-2 gap-4">
            <div className="glass-card rounded-2xl p-5 sm:p-6 flex flex-col items-center justify-center text-center">
              <div className="w-12 h-12 rounded-xl bg-cyan-400/10 flex items-center justify-center mb-3">
                <Radio size={24} className="text-cyan-400" />
              </div>
              <p className="text-3xl sm:text-4xl font-bold gradient-text font-[family-name:var(--font-heading)]">
                1988
              </p>
              <p className="text-slate-400 text-sm mt-1">Año de fundación</p>
            </div>

            <div className="glass-card rounded-2xl p-5 sm:p-6 flex flex-col items-center justify-center text-center">
              <div className="w-12 h-12 rounded-xl bg-cyan-400/10 flex items-center justify-center mb-3">
                <Clock size={24} className="text-cyan-400" />
              </div>
              <p className="text-3xl sm:text-4xl font-bold gradient-text font-[family-name:var(--font-heading)]">
                16hs
              </p>
              <p className="text-slate-400 text-sm mt-1">De programación diaria</p>
            </div>

            <div className="glass-card rounded-2xl p-5 sm:p-6 flex flex-col items-center justify-center text-center">
              <div className="w-12 h-12 rounded-xl bg-cyan-400/10 flex items-center justify-center mb-3">
                <Mic2 size={24} className="text-cyan-400" />
              </div>
              <p className="text-3xl sm:text-4xl font-bold gradient-text font-[family-name:var(--font-heading)]">
                90.5
              </p>
              <p className="text-slate-400 text-sm mt-1">MHz en el dial</p>
            </div>

            <div className="glass-card rounded-2xl p-5 sm:p-6 flex flex-col items-center justify-center text-center">
              <div className="w-12 h-12 rounded-xl bg-cyan-400/10 flex items-center justify-center mb-3">
                <Users size={24} className="text-cyan-400" />
              </div>
              <p className="text-3xl sm:text-4xl font-bold gradient-text font-[family-name:var(--font-heading)]">
                #1
              </p>
              <p className="text-slate-400 text-sm mt-1">Primera emisora local</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Programación Section ─── */
function Programacion() {
  const programs = [
    {
      icon: <Music size={20} />,
      name: "La Bailanta de los Clásicos",
      schedule: "Lunes a Viernes · 15:00 - 17:00",
      description:
        "Dos horas de los mejores clásicos que hacen bailar a toda la ciudad. Música que no pasa de moda.",
      featured: true,
      upcoming: false,
    },
    {
      icon: <Calendar size={20} />,
      name: "Información Regional",
      schedule: "Sábados · 10:00 - 13:00",
      description:
        "Toda la información de la región: noticias, eventos y actualidad de San José de Feliciano y alrededores.",
      featured: true,
      upcoming: false,
    },
    {
      icon: <Mic2 size={20} />,
      name: "Política y Actualidad",
      schedule: "Próximamente",
      description:
        "Un nuevo espacio para el debate y análisis de la realidad política local y nacional. Próximamente en FM Acuario.",
      featured: false,
      upcoming: true,
    },
  ];

  return (
    <section id="programacion" className="relative py-20 sm:py-28">
      <div className="absolute inset-0 bg-navy-900" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/20 to-transparent" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-400/10 border border-cyan-400/20 mb-4">
            <Calendar size={14} className="text-cyan-400" />
            <span className="text-cyan-400 text-xs font-semibold uppercase tracking-widest">
              Programación
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-[family-name:var(--font-heading)] text-white mb-4">
            Nuestra <span className="gradient-text">grilla</span> de programas
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Lunes a Domingo, de 06:00 a 22:00 hs. acompañamos tu día con la mejor programación.
          </p>
        </div>

        {/* Schedule Banner */}
        <div className="glass-card glow-pulse rounded-2xl p-4 sm:p-6 mb-10 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-cyan-400/10 flex items-center justify-center">
              <Clock size={20} className="text-cyan-400" />
            </div>
            <div>
              <p className="text-white font-semibold text-sm">Horario de Transmisión</p>
              <p className="text-cyan-400 text-sm font-medium">Lunes a Domingo · 06:00 a 22:00 hs.</p>
            </div>
          </div>
        </div>

        {/* Program Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {programs.map((program) => (
            <div
              key={program.name}
              className={`glass-card rounded-2xl p-6 sm:p-7 transition-all duration-300 hover:border-cyan-400/20 group ${
                program.upcoming ? "border-dashed border-navy-500" : ""
              }`}
            >
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${
                  program.upcoming
                    ? "bg-slate-700/50 text-slate-400"
                    : "bg-cyan-400/10 text-cyan-400"
                }`}
              >
                {program.icon}
              </div>

              {program.featured && (
                <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-cyan-400/10 text-cyan-400 border border-cyan-400/20 mb-3">
                  Destacado
                </span>
              )}
              {program.upcoming && (
                <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-amber-400/10 text-amber-400 border border-amber-400/20 mb-3">
                  Próximamente
                </span>
              )}

              <h3 className="text-lg font-bold text-white mb-2 font-[family-name:var(--font-heading)] group-hover:text-cyan-400 transition-colors">
                {program.name}
              </h3>
              <p className="text-cyan-400 text-sm font-medium mb-3">{program.schedule}</p>
              <p className="text-slate-400 text-sm leading-relaxed">{program.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── App Download Section ─── */
function DescargaApp() {
  return (
    <section id="app" className="relative py-20 sm:py-28 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-navy-900 via-navy-800 to-navy-900" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/20 to-transparent" />

      {/* Decorative glows */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyan-400/4 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute -left-20 top-1/2 -translate-y-1/2 w-64 h-64 bg-blue-accent/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -right-20 top-1/2 -translate-y-1/2 w-64 h-64 bg-cyan-400/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-400/10 border border-cyan-400/20 mb-4">
            <Smartphone size={14} className="text-cyan-400" />
            <span className="text-cyan-400 text-xs font-semibold uppercase tracking-widest">
              Nuestra App
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-[family-name:var(--font-heading)] text-white mb-4">
            Llevá FM Acuario en tu{" "}
            <span className="gradient-text">bolsillo</span>
          </h2>
          <p className="text-slate-400 max-w-lg mx-auto text-sm sm:text-base">
            Descargá nuestra App y escuchanos desde tu teléfono, en cualquier lugar y momento.
          </p>
        </div>

        {/* Main card */}
        <div className="glass-card rounded-3xl p-6 sm:p-10 max-w-3xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
            {/* Phone icon / illustration */}
            <div className="relative flex-shrink-0">
              {/* Outer ring glow */}
              <div className="absolute inset-0 rounded-full bg-cyan-400/10 blur-2xl scale-125" />
              <div className="relative w-28 h-28 sm:w-36 sm:h-36 rounded-3xl bg-gradient-to-br from-navy-700 to-navy-600 border border-cyan-400/20 flex items-center justify-center shadow-xl shadow-cyan-400/10">
                {/* Animated signal rings */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="radio-wave absolute w-full h-full rounded-3xl border border-cyan-400/20" />
                  <div className="radio-wave absolute w-full h-full rounded-3xl border border-cyan-400/15" style={{ animationDelay: "0.5s" }} />
                  <div className="radio-wave absolute w-full h-full rounded-3xl border border-cyan-400/10" style={{ animationDelay: "1s" }} />
                </div>
                {/* Logo inside phone icon area */}
                <div className="relative z-10 w-16 h-16 sm:w-20 sm:h-20">
                  <FMAcuarioLogo className="w-full h-full" />
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 text-center lg:text-left">
              <div className="flex items-center justify-center lg:justify-start gap-2 mb-3">
                <Wifi size={16} className="text-cyan-400" />
                <span className="text-cyan-400 text-sm font-semibold">Streaming en vivo</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 font-[family-name:var(--font-heading)]">
                FM Acuario — App Oficial
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                Escuchá la señal en vivo, consultá la programación y mantente informado con todo lo
                que pasa en San José de Feliciano, desde la palma de tu mano.
              </p>

              {/* Feature pills */}
              <div className="flex flex-wrap justify-center lg:justify-start gap-2 mb-8">
                {["Streaming en vivo", "Programación", "Noticias locales", "Gratuita"].map(
                  (feat) => (
                    <span
                      key={feat}
                      className="px-3 py-1 rounded-full text-xs font-medium bg-navy-700/80 text-slate-300 border border-navy-500/50"
                    >
                      {feat}
                    </span>
                  )
                )}
              </div>

              {/* Download buttons — disabled / coming soon */}
              <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
                {/* Google Play button */}
                <div className="relative group/btn">
                  <button
                    disabled
                    className="relative w-full sm:w-auto flex items-center gap-3 px-5 py-3.5 rounded-2xl bg-navy-700/60 border border-navy-500/50 cursor-not-allowed opacity-60 transition-all"
                    aria-label="Próximamente en Google Play"
                  >
                    {/* Play Store icon (custom SVG) */}
                    <svg
                      viewBox="0 0 24 24"
                      className="w-6 h-6 flex-shrink-0"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M3.18 1.35C2.84 1.7 2.64 2.24 2.64 2.94V21.06C2.64 21.76 2.84 22.3 3.18 22.65L3.26 22.73L13.64 12.35V12.2L3.26 1.27L3.18 1.35Z"
                        fill="#4FC3F7"
                      />
                      <path
                        d="M17.12 15.84L13.64 12.35V12.2L17.12 8.71L17.22 8.77L21.35 11.16C22.55 11.85 22.55 12.96 21.35 13.65L17.22 16.04L17.12 15.84Z"
                        fill="#FFD54F"
                      />
                      <path
                        d="M17.22 16.04L13.64 12.28L3.18 22.65C3.59 23.09 4.25 23.14 4.99 22.72L17.22 16.04Z"
                        fill="#F06292"
                      />
                      <path
                        d="M3.18 1.35L13.64 12.2L17.22 8.77L4.99 2.08C4.25 1.66 3.59 1.71 3.18 1.35Z"
                        fill="#66BB6A"
                      />
                    </svg>
                    <div className="text-left">
                      <p className="text-[10px] text-slate-400 leading-none mb-0.5">Disponible en</p>
                      <p className="text-sm font-semibold text-white leading-none">Google Play</p>
                    </div>
                  </button>
                  {/* Muy Pronto badge */}
                  <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-amber-400/90 text-amber-900 whitespace-nowrap shadow-lg">
                    Muy Pronto
                  </span>
                </div>

                {/* App Store button */}
                <div className="relative group/btn">
                  <button
                    disabled
                    className="relative w-full sm:w-auto flex items-center gap-3 px-5 py-3.5 rounded-2xl bg-navy-700/60 border border-navy-500/50 cursor-not-allowed opacity-60 transition-all"
                    aria-label="Próximamente en App Store"
                  >
                    <Apple size={24} className="text-slate-300 flex-shrink-0" />
                    <div className="text-left">
                      <p className="text-[10px] text-slate-400 leading-none mb-0.5">Disponible en</p>
                      <p className="text-sm font-semibold text-white leading-none">App Store</p>
                    </div>
                  </button>
                  {/* Muy Pronto badge */}
                  <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-amber-400/90 text-amber-900 whitespace-nowrap shadow-lg">
                    Muy Pronto
                  </span>
                </div>
              </div>

              {/* Coming soon note */}
              <p className="text-slate-500 text-xs mt-5 flex items-center justify-center lg:justify-start gap-1.5">
                <Download size={12} className="text-slate-500" />
                Estamos trabajando para traerte la mejor experiencia. ¡Muy pronto disponible!
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Contacto Section ─── */
function Contacto() {
  return (
    <section id="contacto" className="relative py-20 sm:py-28">
      <div className="absolute inset-0 bg-navy-900" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/20 to-transparent" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-400/10 border border-cyan-400/20 mb-4">
            <Mail size={14} className="text-cyan-400" />
            <span className="text-cyan-400 text-xs font-semibold uppercase tracking-widest">
              Contacto
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-[family-name:var(--font-heading)] text-white mb-4">
            <span className="gradient-text">Comunicate</span> con nosotros
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Estamos siempre disponibles para vos. Contactanos por cualquier consulta, sugerencia o
            simplemente para saludar.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Contact Info */}
          <div className="space-y-6">
            {/* Address */}
            <div className="glass-card rounded-2xl p-6 flex items-start gap-4 hover:border-cyan-400/20 transition-all">
              <div className="w-12 h-12 rounded-xl bg-cyan-400/10 flex items-center justify-center shrink-0">
                <MapPin size={22} className="text-cyan-400" />
              </div>
              <div>
                <h3 className="text-white font-semibold mb-1">Dirección</h3>
                <p className="text-slate-300 text-sm">Concordia 62, San José de Feliciano</p>
                <p className="text-slate-400 text-sm">Entre Ríos, Argentina</p>
              </div>
            </div>

            {/* Phone 1 */}
            <div className="glass-card rounded-2xl p-6 flex items-start gap-4 hover:border-cyan-400/20 transition-all">
              <div className="w-12 h-12 rounded-xl bg-cyan-400/10 flex items-center justify-center shrink-0">
                <Phone size={22} className="text-cyan-400" />
              </div>
              <div className="flex-1">
                <h3 className="text-white font-semibold mb-1">Teléfono</h3>
                <p className="text-slate-300 text-sm mb-3">+54 3458 42-0628</p>
                <a
                  href="tel:+543458420628"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-cyan-400/10 text-cyan-400 text-sm font-medium hover:bg-cyan-400/20 transition-colors"
                >
                  <Phone size={14} />
                  Llamar ahora
                </a>
              </div>
            </div>

            {/* Phone 2 */}
            <div className="glass-card rounded-2xl p-6 flex items-start gap-4 hover:border-cyan-400/20 transition-all">
              <div className="w-12 h-12 rounded-xl bg-cyan-400/10 flex items-center justify-center shrink-0">
                <Phone size={22} className="text-cyan-400" />
              </div>
              <div className="flex-1">
                <h3 className="text-white font-semibold mb-1">Alternativo</h3>
                <p className="text-slate-300 text-sm mb-3">(03458) 420911</p>
                <a
                  href="tel:03458420911"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-cyan-400/10 text-cyan-400 text-sm font-medium hover:bg-cyan-400/20 transition-colors"
                >
                  <Phone size={14} />
                  Llamar ahora
                </a>
              </div>
            </div>
          </div>

          {/* Interactive Map */}
          <div className="glass-card rounded-2xl overflow-hidden relative min-h-[400px]">
            {/* OpenStreetMap Embed */}
            <iframe
              title="Ubicación de FM Acuario 90.5 MHz"
              width="100%"
              height="100%"
              className="absolute inset-0 w-full h-full border-0"
              src={`https://www.openstreetmap.org/export/embed.html?bbox=${-58.7494131 - 0.008}%2C${-30.3861518 - 0.005}%2C${-58.7494131 + 0.008}%2C${-30.3861518 + 0.005}&layer=mapnik&marker=-30.3861518%2C-58.7494131`}
              style={{ filter: "saturate(0.85) contrast(1.05)" }}
              loading="lazy"
              referrerPolicy="no-referrer"
            />

            {/* Overlay info bar */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-navy-900/95 via-navy-900/80 to-transparent pt-10 pb-4 px-5">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-cyan-400/10 flex items-center justify-center shrink-0">
                    <MapPin size={20} className="text-cyan-400" />
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">San José de Feliciano</p>
                    <p className="text-slate-400 text-xs">Concordia 62 · Entre Ríos, Argentina</p>
                  </div>
                </div>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=-30.3861518,-58.7494131"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-accent text-white text-xs font-semibold hover:shadow-lg hover:shadow-cyan-400/25 transition-all"
                >
                  <ExternalLink size={14} />
                  Abrir en Google Maps
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Footer ─── */
function Footer() {
  return (
    <footer className="relative py-12 border-t border-navy-600/30">
      <div className="absolute inset-0 bg-navy-950" />
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo & Copyright */}
          <div className="flex items-center gap-3">
            <FMAcuarioLogo className="w-10 h-10" />
            <div>
              <p className="text-white font-semibold text-sm font-[family-name:var(--font-heading)]">
                FM Acuario 90.5 MHz
              </p>
              <p className="text-slate-500 text-xs">
                © {new Date().getFullYear()} Todos los derechos reservados
              </p>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            <a
              href="#"
              className="w-10 h-10 rounded-lg bg-navy-700/50 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:bg-cyan-400/10 transition-all"
              aria-label="Facebook"
            >
              <Share2 size={18} />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-lg bg-navy-700/50 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:bg-cyan-400/10 transition-all"
              aria-label="Redes Sociales"
            >
              <MessageCircle size={18} />
            </a>
            <a
              href="tel:+543458420628"
              className="w-10 h-10 rounded-lg bg-navy-700/50 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:bg-cyan-400/10 transition-all"
              aria-label="Teléfono"
            >
              <Phone size={18} />
            </a>
          </div>

          {/* Location */}
          <p className="text-slate-500 text-xs text-center md:text-right">
            Concordia 62, San José de Feliciano
            <br />
            Entre Ríos, Argentina
          </p>
        </div>
      </div>
    </footer>
  );
}

/* ─── Main App ─── */
export default function App() {
  return (
    <div className="min-h-screen bg-navy-900 text-white">
      <Header />
      <main>
        <HeroPlayer />
        <NuestraHistoria />
        <Programacion />
        <DescargaApp />
        <Contacto />
      </main>
      <Footer />
    </div>
  );
}
