import React, { useState, useRef } from 'react';
import { Play, Pause, Volume2, VolumeX, Sparkles, ArrowRight, Film, CheckCircle2, Maximize2, Settings } from 'lucide-react';
import videoPosterImg from '../assets/images/alba_video_poster_1784742605303.jpg';

interface VideoSectionProps {
  onDiscoverProducts: () => void;
}

export const VideoSection: React.FC<VideoSectionProps> = ({ onDiscoverProducts }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [activeScene, setActiveScene] = useState(0);
  const [customVideoUrl, setCustomVideoUrl] = useState('');
  const [showUrlConfig, setShowUrlConfig] = useState(false);

  const videoRef = useRef<HTMLVideoElement>(null);

  // Video scenes for interactive showcase
  const scenes = [
    {
      id: 1,
      time: "0:00 - 0:15",
      title: "Scène 1 : Bienvenue chez ALBA HAIR",
      description: "Votre partenaire pour des cheveux beaux, forts et 100% naturels.",
      badge: "Inspiration & Origines"
    },
    {
      id: 2,
      title: "Scène 2 : Textures & Rituels Botaniques",
      time: "0:15 - 0:30",
      description: "Découverte des huiles rares, des masques fondants et de leur application en studio.",
      badge: "Formules Pures"
    },
    {
      id: 3,
      title: "Scène 3 : Résultats & Métamorphoses",
      time: "0:30 - 0:45",
      description: "Cheveux nourris en profondeur, réparation intense et brillance miroir instantanée.",
      badge: "Bénéfices Visibles"
    },
    {
      id: 4,
      title: "Scène 4 : L'Expérience ALBA",
      time: "0:45 - 1:00",
      description: "Rejoignez des milliers de femmes sublimées. Révélez la beauté authentique de vos cheveux.",
      badge: "Appel à l'Action"
    }
  ];

  const handleTogglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play().catch(() => {});
        setIsPlaying(true);
      }
    } else {
      setIsPlaying(!isPlaying);
    }
  };

  const handleToggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
    }
    setIsMuted(!isMuted);
  };

  return (
    <section id="video-presentation" className="py-20 sm:py-28 bg-gradient-to-b from-[#FAF7F2] via-[#F4EBE1] to-[#FAF7F2] relative overflow-hidden">
      
      {/* Decorative ambient background elements */}
      <div className="absolute top-1/4 left-0 w-80 h-80 bg-[#C5A059]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-[#E8C4C4]/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#C5A059]/30 shadow-sm text-xs font-bold uppercase tracking-widest text-[#C5A059]">
            <Film className="w-3.5 h-3.5 text-[#C5A059]" />
             Film de Présentation Officiel
          </div>
          
          <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-bold text-[#2D1C13] leading-tight">
            Plongez dans l'Univers <span className="text-gradient-gold">ALBA HAIR</span>
          </h2>
          
          <p className="text-sm sm:text-base text-[#2D1C13]/80 leading-relaxed font-light">
            Découvrez nos secrets de fabrication, la pureté de nos huiles botaniques et l'émotion d'un soin capillaire d'exception.
          </p>
        </div>

        {/* Main Video Frame Player */}
        <div className="relative rounded-3xl sm:rounded-[2.5rem] overflow-hidden border-2 border-[#C5A059]/30 shadow-2xl bg-[#2D1C13] group">
          
          {/* Video Container */}
          <div className="relative aspect-video w-full bg-black flex items-center justify-center overflow-hidden">
            
            {customVideoUrl ? (
              <iframe
                src={customVideoUrl.includes('youtube') ? customVideoUrl.replace('watch?v=', 'embed/') : customVideoUrl}
                title="Présentation ALBA HAIR"
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <>
                {/* Visual Poster Image / Video Simulation */}
                <img
                  src={videoPosterImg}
                  alt="Présentation ALBA HAIR"
                  className={`w-full h-full object-cover transition-transform duration-700 ${isPlaying ? 'scale-105 filter brightness-95' : 'filter brightness-90 group-hover:scale-105'}`}
                />

                {/* Overlaid Animated Video Atmosphere when Playing */}
                {isPlaying && (
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6 sm:p-10 pointer-events-none animate-fadeIn">
                    <div className="max-w-xl space-y-2 text-white">
                      <span className="px-3 py-1 bg-[#C5A059] text-white font-bold text-[10px] uppercase rounded-full tracking-wider inline-block">
                        {scenes[activeScene].badge}
                      </span>
                      <h3 className="font-serif-luxury text-xl sm:text-2xl font-bold">
                        {scenes[activeScene].title}
                      </h3>
                      <p className="text-xs sm:text-sm text-gray-200">
                        "{scenes[activeScene].description}"
                      </p>
                    </div>
                  </div>
                )}

                {/* Big Floating Play Overlay Button */}
                {!isPlaying && (
                  <button
                    onClick={handleTogglePlay}
                    className="absolute inset-0 flex items-center justify-center bg-black/30 hover:bg-black/40 transition-colors group/btn"
                    aria-label="Lancer la vidéo"
                  >
                    <div className="relative flex items-center justify-center">
                      <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[#C5A059] text-white flex items-center justify-center shadow-2xl transition-transform duration-300 group-hover/btn:scale-110">
                        <Play className="w-8 h-8 sm:w-10 sm:h-10 ml-1 fill-white" />
                      </div>
                      <span className="absolute -inset-3 rounded-full border-2 border-white/60 animate-ping opacity-75 pointer-events-none" />
                    </div>
                  </button>
                )}
              </>
            )}

            {/* Top Right Quick Controls */}
            <div className="absolute top-4 right-4 z-20 flex items-center gap-2">
              <button
                onClick={() => setShowUrlConfig(!showUrlConfig)}
                className="p-2.5 rounded-full bg-black/60 backdrop-blur-md text-white hover:bg-[#C5A059] transition-colors"
                title="Lien vidéo personnalisable (YouTube, MP4...)"
              >
                <Settings className="w-4 h-4" />
              </button>
            </div>

            {/* Bottom Custom Playbar Controls */}
            {!customVideoUrl && (
              <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 bg-gradient-to-t from-black/90 to-transparent flex items-center justify-between z-20 text-white">
                <button
                  onClick={handleTogglePlay}
                  className="p-3 rounded-full bg-white/20 hover:bg-[#C5A059] transition-colors text-white"
                >
                  {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 fill-white ml-0.5" />}
                </button>

                <div className="flex-1 mx-4 sm:mx-6 flex items-center gap-2">
                  <div className="h-1.5 flex-1 bg-white/30 rounded-full overflow-hidden cursor-pointer">
                    <div
                      className="h-full bg-[#C5A059] transition-all duration-300"
                      style={{ width: isPlaying ? `${((activeScene + 1) / 4) * 100}%` : '0%' }}
                    />
                  </div>
                  <span className="text-[11px] font-mono text-gray-300 hidden sm:inline">
                    {scenes[activeScene].time}
                  </span>
                </div>

                <button
                  onClick={handleToggleMute}
                  className="p-3 rounded-full bg-white/20 hover:bg-[#C5A059] transition-colors text-white"
                >
                  {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                </button>
              </div>
            )}

          </div>

          {/* Optional Video Link Settings Panel */}
          {showUrlConfig && (
            <div className="p-4 bg-[#3D2619] border-t border-[#C5A059]/40 text-xs text-white flex flex-col sm:flex-row items-center gap-3 animate-fadeIn">
              <span className="font-semibold text-[#C5A059] shrink-0">URL de la vidéo personnalisée :</span>
              <input
                type="text"
                placeholder="https://www.youtube.com/watch?v=... ou lien MP4"
                value={customVideoUrl}
                onChange={(e) => setCustomVideoUrl(e.target.value)}
                className="flex-1 px-3 py-1.5 rounded-lg bg-black/40 border border-[#C5A059]/30 text-white focus:outline-none focus:border-[#C5A059] w-full"
              />
              {customVideoUrl && (
                <button
                  onClick={() => setCustomVideoUrl('')}
                  className="px-3 py-1.5 rounded-lg bg-red-800 text-white font-bold hover:bg-red-700 shrink-0"
                >
                  Réinitialiser
                </button>
              )}
            </div>
          )}

        </div>

        {/* Scene Navigation Interactive Tabs */}
        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          {scenes.map((scene, idx) => (
            <button
              key={scene.id}
              onClick={() => {
                setActiveScene(idx);
                setIsPlaying(true);
              }}
              className={`p-4 rounded-2xl border text-left transition-all duration-300 flex flex-col justify-between ${
                activeScene === idx
                  ? 'bg-white border-[#C5A059] shadow-lg ring-2 ring-[#C5A059]/20 scale-102'
                  : 'bg-white/60 border-[#EAE2D5] hover:bg-white text-gray-600'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${activeScene === idx ? 'bg-[#C5A059] text-white' : 'bg-gray-100 text-gray-500'}`}>
                  Scène {scene.id}
                </span>
                <span className="text-[10px] font-mono text-gray-400">{scene.time}</span>
              </div>
              
              <h4 className="font-serif-luxury text-xs font-bold text-[#2D1C13] line-clamp-1">
                {scene.title.replace(`Scène ${scene.id} : `, '')}
              </h4>
              
              <p className="text-[11px] text-[#2D1C13]/70 line-clamp-2 mt-1 font-light">
                {scene.description}
              </p>
            </button>
          ))}
        </div>

        {/* Call to Action Button Below Video */}
        <div className="mt-10 text-center">
          <button
            onClick={onDiscoverProducts}
            className="btn-gold px-8 py-4 rounded-full text-sm font-bold uppercase tracking-widest shadow-xl hover:scale-105 transition-all duration-300 inline-flex items-center space-x-3 group"
          >
            <span>Découvrir nos soins & produits</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

      </div>
    </section>
  );
};
