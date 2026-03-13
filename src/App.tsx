import minhaFoto from "./assets/alguma-coisa.png"
import { motion, AnimatePresence } from "motion/react";
import { Mail, Video, MessageSquare, X, Youtube, Smartphone, Palette, Instagram, Twitch, ArrowRight, TrendingUp, Send, Disc } from "lucide-react";
import { useState, useEffect, FormEvent } from "react";

// --- Types ---

interface VideoItem {
  id: number;
  title: string;
  type: "Shorts" | "Long-form";
  thumbnail: string;
  url: string;
  embedId: string;
}

// --- Data ---

const VIDEOS: VideoItem[] = [
  {
    id: 1,
    title: "Gaming Short 01",
    type: "Shorts",
    thumbnail: "https://img.youtube.com/vi/p9H_TNtzMGM/hqdefault.jpg",
    url: "https://www.youtube.com/shorts/p9H_TNtzMGM",
    embedId: "p9H_TNtzMGM"
  },
  {
    id: 2,
    title: "Gaming Short 02",
    type: "Shorts",
    thumbnail: "https://img.youtube.com/vi/fgKGEv0rM7g/hqdefault.jpg",
    url: "https://www.youtube.com/shorts/fgKGEv0rM7g",
    embedId: "fgKGEv0rM7g"
  },
  {
    id: 3,
    title: "Gaming Short 03",
    type: "Shorts",
    thumbnail: "https://img.youtube.com/vi/JaodxbCKMcQ/hqdefault.jpg",
    url: "https://www.youtube.com/shorts/JaodxbCKMcQ",
    embedId: "JaodxbCKMcQ"
  },
  {
    id: 4,
    title: "Gaming Short 04",
    type: "Shorts",
    thumbnail: "https://img.youtube.com/vi/Tp62eJcGU5Q/hqdefault.jpg",
    url: "https://www.youtube.com/shorts/Tp62eJcGU5Q",
    embedId: "Tp62eJcGU5Q"
  },
  {
    id: 5,
    title: "Gaming Short 05",
    type: "Shorts",
    thumbnail: "https://img.youtube.com/vi/JfS_ZnaApA4/hqdefault.jpg",
    url: "https://www.youtube.com/shorts/JfS_ZnaApA4",
    embedId: "JfS_ZnaApA4"
  },
  {
    id: 6,
    title: "Gaming Short 06",
    type: "Shorts",
    thumbnail: "https://img.youtube.com/vi/p9H_TNtzMGM/hqdefault.jpg",
    url: "https://www.youtube.com/shorts/p9H_TNtzMGM",
    embedId: "p9H_TNtzMGM"
  },
  {
    id: 7,
    title: "How Zeyzal Plays Support Seraphine | Gameplay Breakdown",
    type: "Long-form",
    thumbnail: "https://img.youtube.com/vi/ImNv8Qs2O-E/maxresdefault.jpg",
    url: "https://www.youtube.com/watch?v=ImNv8Qs2O-E",
    embedId: "ImNv8Qs2O-E"
  },
  {
    id: 8,
    title: "This Yorick Made Darius Suffer | Tleyds Stream",
    type: "Long-form",
    thumbnail: "https://img.youtube.com/vi/66WllhZtYM4/maxresdefault.jpg",
    url: "https://www.youtube.com/watch?v=66WllhZtYM4",
    embedId: "66WllhZtYM4"
  },
  {
    id: 9,
    title: "We Almost Lost This Game… | Muramina Stream",
    type: "Long-form",
    thumbnail: "https://img.youtube.com/vi/2XYc9zUuadI/maxresdefault.jpg",
    url: "https://www.youtube.com/watch?v=2XYc9zUuadI",
    embedId: "2XYc9zUuadI"
  }
];

const WhatsAppIcon = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.72.937 3.659 1.432 5.634 1.433h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
  </svg>
);

const DiscordIcon = ({ size = 20 }: { size?: number }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8827-.617-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1971.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189z"/>
  </svg>
);

// --- Components ---

const LanguageSwitcher = ({ lang, setLang }: { lang: "PT-BR" | "EN", setLang: (l: "PT-BR" | "EN") => void }) => {
  return (
    <div className="fixed top-6 right-6 z-50 flex bg-black/40 rounded-full p-1 border border-white/10 backdrop-blur-md">
      <button
        onClick={() => setLang("PT-BR")}
        className={`px-3 py-1 rounded-full text-xs font-bold transition-colors ${lang === "PT-BR" ? "bg-[#8b7355] text-white" : "text-white/40 hover:text-white"}`}
      >
        PT-BR
      </button>
      <button
        onClick={() => setLang("EN")}
        className={`px-3 py-1 rounded-full text-xs font-bold transition-colors ${lang === "EN" ? "bg-[#8b7355] text-white" : "text-white/40 hover:text-white"}`}
      >
        EN
      </button>
    </div>
  );
};

const Hero = ({ lang }: { lang: "PT-BR" | "EN" }) => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("contatoartorius@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    window.location.href = "mailto:contatoartorius@gmail.com";
  };

  const content = {
    "EN": {
      title: "Artorius Editor",
      p1: "I’m Arthur, a video editor specialized in gameplay content. I focus on clean edits, strong pacing and clear storytelling to make videos easy to watch and engaging.",
      p2: "I also have over 6 years of experience as a graphic designer, which improves my visual decisions, organization and consistency across projects. I’m used to working with deadlines and collaborating with teams and creators."
    },
    "PT-BR": {
      title: "Artorius Editor",
      p1: "Sou o Arthur, editor de vídeo especializado em conteúdo de gameplay. Foco em edições limpas, ritmo forte e narrativa clara para tornar os vídeos fáceis de assistir e envolventes.",
      p2: "Também tenho mais de 6 anos de experiência como designer gráfico, o que melhora minhas decisões visuais, organização e consistência em todos os projetos. Estou acostumado a trabalhar com prazos e colaborar com equipes e criadores."
    }
  };

  const t = content[lang];

  return (
    <section className="min-h-screen flex items-center px-6 md:px-24 py-20">
      <div className="max-w-7xl mx-auto grid md:grid-cols-[1.2fr_0.8fr] gap-20 lg:gap-32 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-6xl md:text-7xl font-bold text-white mb-8">
            {t.title}
          </h1>
          <div className="space-y-6 text-white/70 text-lg max-w-xl leading-relaxed">
            <p>{t.p1}</p>
            <p>{t.p2}</p>
          </div>
          <p className="text-white/40 font-medium mt-8">
            Premiere Pro | Photoshop | Illustrator
          </p>
          <div className="flex gap-4 mt-10">
            <motion.a
              href="https://wa.me/5551990073291"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, backgroundColor: "rgba(255,255,255,0.1)" }}
              className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/60 transition-colors"
              title="WhatsApp"
            >
              <WhatsAppIcon />
            </motion.a>
            <motion.a
              href="https://discordapp.com/users/1115282502198771782"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, backgroundColor: "rgba(255,255,255,0.1)" }}
              className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/60 transition-colors"
              title="Discord"
            >
              <DiscordIcon />
            </motion.a>
            <div className="relative">
              <motion.button
                onClick={handleCopyEmail}
                whileHover={{ scale: 1.1, backgroundColor: "rgba(255,255,255,0.1)" }}
                className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/60 transition-colors"
                title="contatoartorius@gmail.com"
              >
                <Mail size={20} />
              </motion.button>
              
              <AnimatePresence>
                {copied && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.9 }}
                    className="absolute bottom-full mb-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-white text-black text-xs font-bold rounded-md whitespace-nowrap pointer-events-none"
                  >
                    {lang === 'PT-BR' ? 'Copiado!' : 'Copied!'}
                    <div className="absolute top-full left-1/2 -translate-x-1/2 border-8 border-transparent border-t-white" />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative flex justify-center"
        >
          <div className="w-full max-w-sm aspect-[4/5] rounded-[2rem] overflow-hidden bg-black/40 border border-white/5 shadow-2xl">
            <img
              src={minhaFoto}
              alt="Arthur"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Portfolio = () => {
  const [activeType, setActiveType] = useState<"Shorts" | "Long-form">("Long-form");
  const [selectedVideo, setSelectedVideo] = useState<VideoItem | null>(null);

  const filteredVideos = VIDEOS.filter(video => video.type === activeType);

  // Prevent scroll when modal is open
  useEffect(() => {
    if (selectedVideo) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [selectedVideo]);

  return (
    <section className="py-24 px-6 md:px-24 bg-black/20">
      <div className="max-w-7xl mx-auto text-center">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-white/5 border border-white/10 mb-8">
          <Video className="text-[#d4b483]" size={28} />
        </div>
        <h2 className="text-5xl font-bold text-white mb-10">Video Portfolio</h2>

        {/* Filter Tabs */}
        <div className="flex justify-center mb-16">
          <div className="bg-black/40 rounded-full p-1 border border-white/10 flex">
            {["Long-form", "Shorts"].map((type) => (
              <button
                key={type}
                onClick={() => setActiveType(type as any)}
                className={`px-8 py-2 rounded-full text-sm font-bold transition-all ${activeType === type ? "bg-[#8b7355] text-white shadow-lg shadow-black/20" : "text-white/40 hover:text-white"}`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Video Grid */}
        <div className={`grid gap-6 ${
          activeType === "Shorts" 
            ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6" 
            : activeType === "Long-form"
            ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
            : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        }`}>
          {filteredVideos.map((video) => (
            <motion.div
              layout
              key={video.id}
              onClick={() => setSelectedVideo(video)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="group block cursor-pointer"
            >
              <div className={`relative ${video.type === "Shorts" ? "aspect-[9/16]" : "aspect-video"} rounded-3xl overflow-hidden bg-black/40 border border-white/5 mb-4 group-hover:border-[#d4b483]/50 transition-colors`}>
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full h-full object-cover brightness-75 group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                
                {/* Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/20">
                  <div className="w-12 h-12 rounded-full bg-[#d4b483] flex items-center justify-center text-black shadow-xl">
                    <Video size={20} fill="currentColor" />
                  </div>
                </div>

                {/* Labels */}
                <div className="absolute top-4 left-4">
                  <span className="bg-[#8b7355] text-white text-[10px] font-black px-2 py-1 rounded-md uppercase tracking-tighter">
                    {video.type === "Shorts" ? "SHORT" : "LONG"}
                  </span>
                </div>
              </div>
              <h3 className="text-white text-sm font-bold text-left leading-tight group-hover:text-[#d4b483] transition-colors line-clamp-2">
                {video.title}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Video Modal */}
      <AnimatePresence>
        {selectedVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10 bg-black/95 backdrop-blur-xl"
            onClick={() => setSelectedVideo(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className={`relative w-full max-w-5xl ${selectedVideo.type === "Shorts" ? "max-w-md aspect-[9/16]" : "aspect-video"} bg-black rounded-3xl overflow-hidden shadow-2xl border border-white/10`}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedVideo(null)}
                className="absolute top-6 right-6 z-10 w-10 h-10 rounded-full bg-black/50 border border-white/10 flex items-center justify-center text-white hover:bg-white hover:text-black transition-colors"
              >
                <X size={20} />
              </button>
              
              <iframe
                src={`https://www.youtube.com/embed/${selectedVideo.embedId}?autoplay=1`}
                title={selectedVideo.title}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

const Services = ({ lang }: { lang: "PT-BR" | "EN" }) => {
  const content = {
    "EN": {
      tag: "SERVICES",
      title: "What I ",
      titleAccent: "Offer",
      sub: "Professional video editing for your content",
      cards: [
        {
          icon: <Youtube className="text-[#d4b483]" size={24} />,
          title: "YouTube Video Editing",
          desc: "Full-length video editing focused on structure, pacing and clarity. Clean cuts, audio balance and visual consistency to keep videos easy to follow and professional.",
          list: ["Timeline structuring", "Clean cuts & pacing", "Color correction & audio balance", "Titles and basic motion graphics"]
        },
        {
          icon: <Smartphone className="text-[#d4b483]" size={24} />,
          title: "Short-form Content",
          desc: "Short-form edits designed for fast consumption and retention across TikTok, Reels and Shorts.",
          list: ["Fast-paced editing", "Caption styling", "Hook optimization", "Vertical format delivery"]
        },
        {
          icon: <Palette className="text-[#d4b483]" size={24} />,
          title: "Thumbnails & Graphics",
          desc: "Graphic support for video content, improving presentation and visual consistency across platforms.",
          list: ["Thumbnail design", "Lower thirds & titles", "Simple motion elements", "Brand consistency"]
        }
      ]
    },
    "PT-BR": {
      tag: "SERVIÇOS",
      title: "O Que Eu ",
      titleAccent: "Ofereço",
      sub: "Edição de vídeo profissional para o seu conteúdo",
      cards: [
        {
          icon: <Youtube className="text-[#d4b483]" size={24} />,
          title: "Edição para YouTube",
          desc: "Edição de vídeos longos focada em estrutura, ritmo e clareza. Cortes limpos, equilíbrio de áudio e consistência visual para tornar os vídeos fáceis de acompanhar e profissionais.",
          list: ["Estruturação de timeline", "Cortes limpos e ritmo", "Correção de cor e áudio", "Títulos e motion graphics básicos"]
        },
        {
          icon: <Smartphone className="text-[#d4b483]" size={24} />,
          title: "Conteúdo Curto",
          desc: "Edições curtas projetadas para consumo rápido e retenção no TikTok, Reels e Shorts.",
          list: ["Edição ágil", "Estilização de legendas", "Otimização de hooks", "Entrega em formato vertical"]
        },
        {
          icon: <Palette className="text-[#d4b483]" size={24} />,
          title: "Thumbnails e Gráficos",
          desc: "Suporte gráfico para conteúdo de vídeo, melhorando a apresentação e a consistência visual em todas as plataformas.",
          list: ["Design de thumbnails", "Lower thirds e títulos", "Elementos simples de motion", "Consistência de marca"]
        }
      ]
    }
  };

  const t = content[lang];

  return (
    <section className="py-32 px-6 md:px-24 bg-black/20">
      <div className="max-w-7xl mx-auto text-center mb-20">
        <span className="text-[#d4b483] text-xs font-black uppercase tracking-[0.3em] mb-4 block">
          {t.tag}
        </span>
        <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
          {t.title}<span className="text-[#d4b483]">{t.titleAccent}</span>
        </h2>
        <p className="text-white/40 text-lg max-w-2xl mx-auto">
          {t.sub}
        </p>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {t.cards.map((card, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="bg-white/5 border border-white/10 p-10 rounded-[2.5rem] hover:border-[#d4b483]/30 transition-colors group"
          >
            <div className="w-14 h-14 rounded-2xl bg-[#d4b483]/10 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
              {card.icon}
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">{card.title}</h3>
            <p className="text-white/50 leading-relaxed mb-8 text-sm">
              {card.desc}
            </p>
            <ul className="space-y-3">
              {card.list.map((item, i) => (
                <li key={i} className="flex items-center text-xs text-white/70">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#d4b483] mr-3 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const Strategy = ({ lang }: { lang: "PT-BR" | "EN" }) => {
  const content = {
    "EN": {
      tag: "STRATEGY",
      title: "Streamer ",
      titleAccent: "Growth",
      desc: "Attract your audience through short-form videos on Instagram and TikTok, then direct them to Twitch and YouTube where true loyalty is built. This multi-platform synergy creates exponential growth and is currently the most effective market strategy.",
      shortLabel: "Discovery",
      longLabel: "Loyalty",
      resultLabel: "Exponential Results"
    },
    "PT-BR": {
      tag: "ESTRATÉGIA",
      title: "Crescimento para ",
      titleAccent: "Streamers",
      desc: "Atraia seu público através de vídeos curtos no Instagram e TikTok, e direcione essa audiência para a Twitch e YouTube, onde a fidelização realmente acontece. O uso conjunto dessas plataformas gera um resultado exponencial, sendo hoje a melhor estratégia do mercado.",
      shortLabel: "Descoberta",
      longLabel: "Fidelização",
      resultLabel: "Resultado Exponencial"
    }
  };

  const t = content[lang];

  return (
    <section className="py-32 px-6 md:px-24 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-20 items-center">
          <div>
            <span className="text-[#d4b483] text-xs font-black uppercase tracking-[0.3em] mb-4 block">
              {t.tag}
            </span>
            <h2 className="text-5xl font-bold text-white mb-8">
              {t.title}<span className="text-[#d4b483]">{t.titleAccent}</span>
            </h2>
            <p className="text-white/60 text-lg leading-relaxed mb-10">
              {t.desc}
            </p>
            <div className="flex items-center gap-4 text-[#d4b483] font-bold">
              <TrendingUp size={24} />
              <span>{t.resultLabel}</span>
            </div>
          </div>

          <div className="relative">
            {/* Visual Flow Container */}
            <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-8 items-center">
              {/* Short Form Discovery */}
              <div className="bg-white/5 border border-white/10 p-8 rounded-3xl text-center">
                <div className="flex justify-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-pink-500/20 flex items-center justify-center text-pink-500">
                    <Instagram size={24} />
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-white">
                    <Smartphone size={24} />
                  </div>
                </div>
                <h4 className="text-white font-bold mb-2">{t.shortLabel}</h4>
                <p className="text-white/40 text-xs">Instagram & TikTok</p>
              </div>

              {/* Arrow */}
              <div className="hidden md:flex items-center justify-center text-[#d4b483]">
                <ArrowRight size={32} className="animate-pulse" />
              </div>
              <div className="flex md:hidden items-center justify-center text-[#d4b483] py-4">
                <ArrowRight size={32} className="rotate-90 animate-pulse" />
              </div>

              {/* Long Form Loyalty */}
              <div className="bg-white/5 border border-white/10 p-8 rounded-3xl text-center">
                <div className="flex justify-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center text-purple-500">
                    <Twitch size={24} />
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-red-500/20 flex items-center justify-center text-red-500">
                    <Youtube size={24} />
                  </div>
                </div>
                <h4 className="text-white font-bold mb-2">{t.longLabel}</h4>
                <p className="text-white/40 text-xs">Twitch & YouTube</p>
              </div>
            </div>

            {/* Background Glow */}
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[#d4b483]/5 blur-[100px] rounded-full" />
          </div>
        </div>
      </div>
    </section>
  );
};


const Contact = ({ lang }: { lang: "PT-BR" | "EN" }) => {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const content = {
    "EN": {
      tag: "CONTACT",
      title: "Let's work ",
      titleAccent: "together",
      sub: "Choose your preferred way to reach out. I'm usually available for new projects!",
      discord: "Discord",
      email: "Email",
      whatsapp: "WhatsApp",
      clickToCopy: "Click to copy",
      clickToConnect: "Click to connect",
      copiedLabel: "Copied!",
      quickResponse: "I typically reply within 24 hours."
    },
    "PT-BR": {
      tag: "CONTATO",
      title: "Vamos trabalhar ",
      titleAccent: "juntos",
      sub: "Escolha sua forma preferida de contato. Geralmente estou disponível para novos projetos!",
      discord: "Discord",
      email: "E-mail",
      whatsapp: "WhatsApp",
      clickToCopy: "Clique para copiar",
      clickToConnect: "Clique para conectar",
      copiedLabel: "Copiado!",
      quickResponse: "Geralmente respondo em até 24 horas."
    }
  };

  const t = content[lang];

  const WhatsAppIcon = ({ size = 20 }: { size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.72.937 3.659 1.432 5.634 1.433h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
    </svg>
  );

  const DiscordIconLarge = () => (
    <svg viewBox="0 0 24 24" width="32" height="32" fill="currentColor">
      <path d="M19.27 4.57c-1.51-1.35-3.14-2.28-4.96-2.73-.14-.04-.28.02-.35.15-.22.4-.46.89-.63 1.3-.23.54-.44 1.1-.63 1.67-1.81-.27-3.6-.27-5.39 0-.19-.57-.4-1.13-.63-1.67-.17-.41-.41-.9-.63-1.3-.07-.13-.21-.19-.35-.15-1.82.45-3.45 1.38-4.96 2.73-.06.05-.09.11-.1.18-.97 4.43-.6 8.77.95 13.02.03.07.08.12.15.15 2.14 1.57 4.21 2.53 6.22 3.15.14.04.29-.01.36-.14.48-.65.9-1.35 1.25-2.09.05-.1.01-.23-.1-.28-.68-.26-1.32-.58-1.93-.95-.12-.07-.13-.25-.01-.33.13-.1.26-.21.39-.32.09-.08.23-.09.33-.04 4.11 1.89 8.56 1.89 12.7 0 .1-.05.24-.04.33.04.13.11.26.22.39.32.12.08.11.26-.01.33-.61.37-1.25.69-1.93.95-.11.05-.15.18-.1.28.35.74.77 1.44 1.25 2.09.07.13.22.18.36.14 2.01-.62 4.08-1.58 6.22-3.15.07-.03.12-.08.15-.15 1.78-4.9 2.15-9.28.95-13.02-.01-.07-.04-.13-.1-.18zM8.52 14.91c-1.03 0-1.89-.95-1.89-2.12s.84-2.12 1.89-2.12c1.06 0 1.9.96 1.89 2.12 0 1.17-.84 2.12-1.89 2.12zm6.97 0c-1.03 0-1.89-.95-1.89-2.12s.84-2.12 1.89-2.12c1.06 0 1.9.96 1.89 2.12 0 1.17-.83 2.12-1.89 2.12z"/>
    </svg>
  );

  return (
    <section className="py-32 px-6 md:px-24 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#d4b483]/5 rounded-full blur-[120px] pointer-events-none" />

      <AnimatePresence>
        {copied && (
          <motion.div
            initial={{ opacity: 0, y: 20, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: 20, x: "-50%" }}
            className="fixed bottom-10 left-1/2 z-[100] bg-[#d4b483] text-black px-6 py-3 rounded-full font-bold shadow-2xl"
          >
            {t.copiedLabel}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto text-center mb-20 relative z-10">
        <span className="text-[#d4b483] text-xs font-black uppercase tracking-[0.3em] mb-4 block">
          {t.tag}
        </span>
        <h2 className="text-5xl md:text-7xl font-bold text-white mb-6">
          {t.title}<span className="text-[#d4b483]">{t.titleAccent}</span>
        </h2>
        <p className="text-white/40 text-lg max-w-2xl mx-auto">
          {t.sub}
        </p>
      </div>

      <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-6 relative z-10">
        {/* WhatsApp */}
        <a
          href="https://wa.me/5551990073291"
          target="_blank"
          rel="noopener noreferrer"
          className="group p-8 bg-white/5 border border-white/10 rounded-[2.5rem] hover:border-green-500/50 hover:bg-green-500/5 transition-all flex flex-col items-center text-center"
        >
          <div className="w-16 h-16 rounded-2xl bg-green-500/10 flex items-center justify-center text-green-500 mb-6 group-hover:scale-110 transition-transform">
            <WhatsAppIcon size={32} />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">{t.whatsapp}</h3>
          <p className="text-white/40 text-sm mb-6">{t.clickToConnect}</p>
          <span className="text-green-500 text-xs font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
            Online
          </span>
        </a>

        {/* Discord */}
        <a
          href="https://discordapp.com/users/1115282502198771782"
          target="_blank"
          rel="noopener noreferrer"
          className="group p-8 bg-white/5 border border-white/10 rounded-[2.5rem] hover:border-[#5865F2]/50 hover:bg-[#5865F2]/5 transition-all flex flex-col items-center text-center"
        >
          <div className="w-16 h-16 rounded-2xl bg-[#5865F2]/10 flex items-center justify-center text-[#5865F2] mb-6 group-hover:scale-110 transition-transform">
            <DiscordIcon size={32} />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">{t.discord}</h3>
          <p className="text-white/40 text-sm mb-6">{t.clickToConnect}</p>
          <span className="text-[#5865F2] text-xs font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
            @artorius
          </span>
        </a>

        {/* Email */}
        <div
          onClick={() => copyToClipboard("contatoartorius@gmail.com")}
          className="group p-8 bg-white/5 border border-white/10 rounded-[2.5rem] hover:border-[#d4b483]/50 hover:bg-[#d4b483]/5 transition-all flex flex-col items-center text-center cursor-pointer"
        >
          <div className="w-16 h-16 rounded-2xl bg-[#d4b483]/10 flex items-center justify-center text-[#d4b483] mb-6 group-hover:scale-110 transition-transform">
            <Mail size={32} />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">{t.email}</h3>
          <p className="text-white/40 text-sm mb-6">{t.clickToCopy}</p>
          <span className="text-[#d4b483] text-xs font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
            contatoartorius@gmail.com
          </span>
        </div>
      </div>

      <div className="mt-16 text-center">
        <p className="text-white/20 text-sm italic">
          {t.quickResponse}
        </p>
      </div>
    </section>
  );
};

// --- Main App ---

export default function App() {
  const [lang, setLang] = useState<"PT-BR" | "EN">("EN");

  return (
    <div className="min-h-screen bg-[#1a1612] text-white selection:bg-[#d4b483] selection:text-black font-sans">
      <LanguageSwitcher lang={lang} setLang={setLang} />
      <main>
        <Hero lang={lang} />
        <Portfolio />
        <Services lang={lang} />
        <Strategy lang={lang} />
        <Contact lang={lang} />
      </main>
      
      <footer className="py-20 text-center border-t border-white/5">
        <p className="text-white/40 text-sm">
          © {new Date().getFullYear()} Artorius. Crafting visual stories.
        </p>
      </footer>
    </div>
  );
}
