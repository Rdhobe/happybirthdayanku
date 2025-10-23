import React, {useState, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Heart, Sparkles, Calendar, Gift, Star, Cake, Play } from "lucide-react";

export default function Home() {
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.8]);

  // Mix of photos and videos for Ankita (replace these with her actual media)
  // For videos, use {type: 'video', url: '...'}
  // For images, use {type: 'image', url: '...'}
  const ankitaPhotos = [
    { type: 'image', url: "/images/ankita01.jpg" },
    { type: 'image', url: "/images/ankita02.jpg" },
    { type: 'image', url: "/images/ankita03.jpg" },
    { type: 'image', url: "/images/ankita04.jpg" },
    { type: 'image', url: "/images/ankita05.jpg" },
    { type: 'image', url: "/images/ankita06.jpg" },
    { type: 'image', url: "/images/ankita07.jpg" },
    { type: 'image', url: "/images/ankita08.jpg" },
    { type: 'image', url: "/images/ankita09.jpg" },
    { type: 'image', url: "/images/ankita10.jpg" },
    { type: 'image', url: "/images/ankita11.jpg" },
    { type: 'image', url: "/images/ankita12.jpg" },
    { type: 'image', url: "/images/ankita13.jpg" },
    { type: 'image', url: "/images/ankita14.jpg" },
    { type: 'image', url: "/images/ankita15.jpg" },
    { type: 'image', url: "/images/ankita16.jpg" },
    { type: 'image', url: "/images/ankita17.jpg" },
    { type: 'image', url: "/images/ankita18.jpg" },
    { type: 'video', url: "/images/ankita19.mp4" }, // Example video 1
    { type: 'video', url: "/images/ankita20.mp4" }, // Example video 2
    { type: 'video', url: "/images/ankita21.mp4" }, // Example video 3
    { type: 'video', url: "/images/ankita22.mp4" }, // Example video 4
    { type: 'video', url: "/images/ankita23.mp4" }, // Example video 5
    { type: 'video', url: "/images/ankita24.mp4" }, // Example video 6
    { type: 'video', url: "/images/ankita25.mp4" }, // Example video 7
    { type: 'video', url: "/images/ankita26.mp4" }, // Example video 8
    { type: 'video', url: "/images/ankita27.mp4" }, // Example video 9
    { type: 'video', url: "/images/ankita28.mp4" }, // Example video 10
    { type: 'video', url: "/images/ankita29.mp4" }, // Example video 11
    { type: 'video', url: "/images/ankita30.mp4" }, // Example video 12
  ];

  // For background image - first photo
  const backgroundImage = ankitaPhotos[0].url;

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-rose-50">
      {/* Hero Section with Background Image */}
      <motion.section 
        style={{ opacity, scale }}
        className="min-h-screen flex items-center justify-center relative overflow-hidden px-4"
      >
        {/* Background Image Overlay */}
        <div className="absolute inset-0">
          <img 
            src={backgroundImage} 
            alt="Ankita" 
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-pink-100/80 via-purple-100/80 to-rose-100/80"></div>
        </div>

        {/* Floating hearts animation */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute text-pink-300"
              initial={{ 
                x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
                y: (typeof window !== 'undefined' ? window.innerHeight : 1000) + 100,
                opacity: 0
              }}
              animate={{
                y: -100,
                opacity: [0, 0.6, 0],
              }}
              transition={{
                duration: Math.random() * 10 + 15,
                repeat: Infinity,
                delay: Math.random() * 5,
              }}
            >
              <Heart className="w-6 h-6" fill="currentColor" />
            </motion.div>
          ))}
        </div>

        <div className="text-center z-10 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="mb-6"
          >
            <Sparkles className="w-12 h-12 mx-auto text-pink-400 mb-4" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-6xl md:text-8xl lg:text-9xl font-bold mb-6"
            style={{
              background: "linear-gradient(135deg, #ec4899 0%, #8b5cf6 50%, #f43f5e 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Happy Birthday
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="text-4xl md:text-6xl font-bold text-purple-900 mb-8"
          >
            Ankita ✨
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="text-xl md:text-2xl text-gray-700 italic font-light"
          >
            My Beautiful WIFE
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="mt-12"
          >
            <p className="text-gray-500 animate-bounce">Scroll to explore ↓</p>
          </motion.div>
        </div>

        {/* Decorative gradient orbs */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-rose-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-4000"></div>
      </motion.section>

      {/* Love Message Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-white/70 backdrop-blur-lg rounded-3xl p-8 md:p-12 shadow-2xl border border-pink-100"
          >
            <div className="flex justify-center mb-6">
              <Heart className="w-16 h-16 text-rose-500" fill="currentColor" />
            </div>
            <h3 className="text-3xl md:text-4xl font-bold text-center mb-6 text-purple-900">
              To My Everything
            </h3>
            <p className="text-lg md:text-xl text-gray-700 leading-relaxed text-center">
              You are the most beautiful thing that has ever happened to me in my entire life. 
              Every moment with you is a treasure, every smile of yours lights up my world. 
              I love you more than words can express, and I miss you with every beat of my heart.
            </p>
            <div className="mt-8 text-center">
              <p className="text-2xl font-semibold text-pink-600">Forever Yours ❤️</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Diamond Photo Gallery Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-purple-50 to-pink-50 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h3 className="text-4xl md:text-5xl font-bold text-purple-900 mb-4">
              My Beautiful Ankita
            </h3>
            <p className="text-lg text-gray-600">
              Every picture captures your beauty ✨
            </p>
          </motion.div>

          {/* Diamond Grid Gallery */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-12 max-w-5xl mx-auto">
            {ankitaPhotos.map((media, index) => (
              <DiamondMediaItem key={index} media={media} index={index} />
            ))}
          </div>

          {/* Scrolling Diamond Carousel with Videos */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            viewport={{ once: true }}
            className="mt-20 relative"
          >
            <h4 className="text-2xl md:text-3xl font-bold text-center mb-12 text-purple-900">
              More Precious Moments 💕
            </h4>
            <p className="text-center text-gray-600 mb-8 text-sm">
              Hover or long-press to play videos ▶️
            </p>
            
            <div className="relative h-64 md:h-80 overflow-hidden">
              {/* Scrolling container */}
              <motion.div
                animate={{
                  x: [0, -1200],
                }}
                transition={{
                  x: {
                    repeat: Infinity,
                    repeatType: "loop",
                    duration: 25,
                    ease: "linear",
                  },
                }}
                className="flex gap-8 absolute"
              >
                {[...ankitaPhotos, ...ankitaPhotos].map((media, index) => (
                  <CarouselMediaItem key={index} media={media} index={index} />
                ))}
              </motion.div>
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            viewport={{ once: true }}
            className="text-center mt-12 text-gray-500 italic"
          >
            Replace these with Ankita's real photos & videos when you deploy 💕
          </motion.p>
        </div>
      </section>

      {/* Creative Wishes Section */}
      <section className="py-20 px-4 relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute top-10 left-10 w-40 h-40 bg-pink-200 rounded-full opacity-20 blur-2xl"
          />
          <motion.div
            animate={{
              scale: [1.2, 1, 1.2],
              rotate: [360, 180, 0],
            }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute bottom-10 right-10 w-60 h-60 bg-purple-200 rounded-full opacity-20 blur-2xl"
          />
        </div>

        <div className="max-w-6xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center"
          >
            {/* Floating decorative elements */}
            <div className="flex justify-center gap-6 mb-8">
              <motion.div
                animate={{ y: [0, -10, 0], rotate: [0, 5, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <Gift className="w-12 h-12 text-pink-400" />
              </motion.div>
              <motion.div
                animate={{ y: [0, -15, 0], rotate: [0, -5, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
              >
                <Cake className="w-12 h-12 text-purple-400" />
              </motion.div>
              <motion.div
                animate={{ y: [0, -10, 0], rotate: [0, 5, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: 1 }}
              >
                <Sparkles className="w-12 h-12 text-rose-400" />
              </motion.div>
            </div>

            {/* Main wish card with 3D effect */}
            <motion.div
              initial={{ rotateY: 0 }}
              whileInView={{ rotateY: [0, 5, -5, 0] }}
              transition={{ duration: 2, delay: 0.3 }}
              viewport={{ once: true }}
              className="relative"
              style={{ perspective: "1000px" }}
            >
              <div className="bg-gradient-to-br from-pink-500 via-purple-500 to-rose-500 rounded-3xl p-1 shadow-2xl">
                <div className="bg-white rounded-3xl p-8 md:p-16 relative overflow-hidden">
                  {/* Decorative stars */}
                  <div className="absolute inset-0 overflow-hidden">
                    {[...Array(20)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute"
                        style={{
                          left: `${Math.random() * 100}%`,
                          top: `${Math.random() * 100}%`,
                        }}
                        animate={{
                          scale: [0, 1, 0],
                          opacity: [0, 1, 0],
                          rotate: [0, 180, 360],
                        }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          delay: Math.random() * 3,
                        }}
                      >
                        <Star className="w-4 h-4 text-yellow-400" fill="currentColor" />
                      </motion.div>
                    ))}
                  </div>

                  <div className="relative z-10">
                    <motion.div
                      animate={{ rotate: [0, 360] }}
                      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    >
                      <Calendar className="w-20 h-20 mx-auto mb-6 text-purple-600" />
                    </motion.div>
                    
                    <h3 className="text-4xl md:text-6xl font-bold mb-8 bg-gradient-to-r from-pink-600 via-purple-600 to-rose-600 bg-clip-text text-transparent">
                      My Birthday Wishes For You
                    </h3>

                    <div className="space-y-8 mb-10">
                      {[
                        { icon: "🎉", text: "May this year bring you endless joy and laughter" },
                        { icon: "✨", text: "May all your dreams come true, my love" },
                        { icon: "🌟", text: "May your smile always shine as bright as the stars" },
                        { icon: "💫", text: "May every day be filled with love and magic" },
                        { icon: "💑", text: "May we create countless more beautiful memories together" },
                      ].map((wish, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: -50 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.5, delay: index * 0.2 }}
                          viewport={{ once: true }}
                          className="flex items-center gap-4 bg-gradient-to-r from-pink-50 to-purple-50 rounded-2xl p-4 md:p-6 shadow-md hover:shadow-xl transition-all duration-300"
                        >
                          <span className="text-4xl">{wish.icon}</span>
                          <p className="text-lg md:text-xl text-gray-700 font-medium flex-1 text-left">
                            {wish.text}
                          </p>
                        </motion.div>
                      ))}
                    </div>

                    {/* Special message */}
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      transition={{ duration: 0.5, delay: 1.2, type: "spring" }}
                      viewport={{ once: true }}
                      className="relative"
                    >
                      <div className="bg-gradient-to-r from-pink-100 via-purple-100 to-rose-100 rounded-2xl p-8 border-4 border-pink-300">
                        <div className="flex justify-center mb-4">
                          {[...Array(5)].map((_, i) => (
                            <motion.div
                              key={i}
                              animate={{ 
                                scale: [1, 1.2, 1],
                                rotate: [0, 10, -10, 0] 
                              }}
                              transition={{ 
                                duration: 2, 
                                repeat: Infinity,
                                delay: i * 0.2 
                              }}
                            >
                              <Heart className="w-6 h-6 text-rose-500" fill="currentColor" />
                            </motion.div>
                          ))}
                        </div>
                        <p className="text-2xl md:text-4xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                          I love you more than yesterday,
                        </p>
                        <p className="text-2xl md:text-4xl font-bold bg-gradient-to-r from-purple-600 to-rose-600 bg-clip-text text-transparent mt-2">
                          less than tomorrow 💖
                        </p>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stunning Footer Section */}
      <section className="relative overflow-hidden">
        {/* Gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-pink-800 to-rose-900"></div>
        
        {/* Animated overlay pattern */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }}></div>
        </div>

        {/* Floating particles */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(30)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-white rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -100, 0],
                opacity: [0, 1, 0],
                scale: [0, 1.5, 0],
              }}
              transition={{
                duration: Math.random() * 5 + 5,
                repeat: Infinity,
                delay: Math.random() * 5,
              }}
            />
          ))}
        </div>

        <div className="relative z-10 py-20 px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-5xl mx-auto text-center"
          >
            {/* Animated hearts row */}
            <div className="flex justify-center gap-3 mb-8 flex-wrap">
              {[...Array(7)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={{ 
                    scale: [1, 1.3, 1],
                    rotate: [0, 10, -10, 0]
                  }}
                  transition={{ 
                    duration: 2, 
                    repeat: Infinity,
                    delay: i * 0.2 
                  }}
                >
                  <Heart 
                    className={`w-8 h-8 md:w-12 md:h-12 ${
                      i % 3 === 0 ? 'text-rose-300' : i % 3 === 1 ? 'text-pink-300' : 'text-purple-300'
                    }`}
                    fill="currentColor" 
                  />
                </motion.div>
              ))}
            </div>

            {/* Main birthday message */}
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h2 className="text-5xl md:text-8xl font-bold mb-6 text-white drop-shadow-2xl">
                Happy Birthday
              </h2>
              <motion.h3
                animate={{ 
                  textShadow: [
                    "0 0 20px rgba(236, 72, 153, 0.8)",
                    "0 0 40px rgba(139, 92, 246, 0.8)",
                    "0 0 20px rgba(236, 72, 153, 0.8)",
                  ]
                }}
                transition={{ duration: 3, repeat: Infinity }}
                className="text-6xl md:text-9xl font-bold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-pink-200 via-purple-200 to-rose-200"
              >
                Anku! 🎂
              </motion.h3>
            </motion.div>

            {/* Romantic quote */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <p className="text-2xl md:text-4xl text-pink-100 font-light italic mb-4">
                "You make every day magical"
              </p>
              <div className="flex justify-center gap-2">
                {[...Array(5)].map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{ rotate: 360 }}
                    transition={{ 
                      duration: 3, 
                      repeat: Infinity,
                      delay: i * 0.3 
                    }}
                  >
                    <Sparkles className="w-6 h-6 text-yellow-300" />
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Love message box */}
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              transition={{ duration: 0.6, delay: 0.7, type: "spring" }}
              viewport={{ once: true }}
              className="bg-white/10 backdrop-blur-md rounded-3xl p-8 md:p-12 border-2 border-white/20 shadow-2xl mb-12"
            >
              <p className="text-xl md:text-2xl text-white leading-relaxed">
                On this special day, I want you to know that you are my world, 
                my happiness, and my forever. Thank you for being the amazing person you are. 
                Here's to celebrating you today and always! 🥂
              </p>
            </motion.div>

            {/* Final love signature */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <p className="text-2xl md:text-3xl text-pink-200 font-semibold">
                With all my love, today and forever 💕
              </p>
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="inline-block"
              >
                <p className="text-3xl md:text-5xl">❤️</p>
              </motion.div>
            </motion.div>

            {/* Decorative bottom border */}
            <div className="mt-16 pt-8 border-t border-white/20">
              <motion.p
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="text-pink-200 text-sm"
              >
                Made with 💖 for the most beautiful woman in the world
              </motion.p>
            </div>
          </motion.div>
        </div>

        {/* Bottom gradient fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/30 to-transparent"></div>
      </section>

      {/* Custom CSS for animations */}
      <style jsx>{`
        @keyframes blob {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          25% {
            transform: translate(20px, -50px) scale(1.1);
          }
          50% {
            transform: translate(-20px, 20px) scale(0.9);
          }
          75% {
            transform: translate(50px, 50px) scale(1.05);
          }
        }
        .animate-blob {
          animation: blob 20s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  );
}

// Diamond Media Item Component (for grid gallery)
function DiamondMediaItem({ media, index }) {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const longPressTimer = useRef(null);

  const playVideo = () => {
    if (media.type === 'video' && videoRef.current) {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  const pauseVideo = () => {
    if (media.type === 'video' && videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0; // Reset video to start
      setIsPlaying(false);
    }
  };

  const handleMouseEnter = () => {
    playVideo();
  };

  const handleMouseLeave = () => {
    pauseVideo();
  };

  const handleTouchStart = () => {
    if (media.type === 'video') {
      longPressTimer.current = setTimeout(() => {
        playVideo();
      }, 300); // 300ms for long-press
    }
  };

  const handleTouchEnd = () => {
    if (longPressTimer.current) {
      clearTimeout(longPressTimer.current);
    }
    pauseVideo();
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5, rotate: 45 }}
      whileInView={{ opacity: 1, scale: 1, rotate: 45 }}
      transition={{ 
        duration: 0.6, 
        delay: index * 0.15,
        type: "spring",
        stiffness: 100
      }}
      viewport={{ once: true }}
      whileHover={{ 
        scale: 1.1, 
        rotate: 50,
        zIndex: 10
      }}
      className="aspect-square relative group cursor-pointer"
      style={{ transformOrigin: "center" }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={handleTouchEnd} // Handle cases where touch is interrupted
    >
      <div className="w-full h-full relative overflow-hidden shadow-2xl">
        {media.type === 'video' ? (
          <>
            <video
              ref={videoRef}
              src={media.url}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-125"
              style={{
                transform: "rotate(-45deg) scale(1.42)",
                transformOrigin: "center",
              }}
              muted
              loop
              playsInline
            />
            {!isPlaying && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                <Play 
                  className="w-12 h-12 text-white drop-shadow-lg" 
                  fill="white"
                  style={{ transform: "rotate(-45deg)" }}
                />
              </div>
            )}
          </>
        ) : (
          <img
            src={media.url}
            alt={`Ankita ${index + 1}`}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-125"
            style={{
              transform: "rotate(-45deg) scale(1.42)",
              transformOrigin: "center",
            }}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-pink-600/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <Heart 
            className="w-12 h-12 text-white drop-shadow-lg" 
            fill="currentColor"
            style={{ transform: "rotate(-45deg)" }}
          />
        </div>
      </div>
    </motion.div>
  );
}

// Carousel Media Item Component (for scrolling carousel)
function CarouselMediaItem({ media, index }) {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const longPressTimer = useRef(null);

  const playVideo = () => {
    if (media.type === 'video' && videoRef.current) {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  const pauseVideo = () => {
    if (media.type === 'video' && videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
      setIsPlaying(false);
    }
  };

  const handleMouseEnter = () => {
    playVideo();
  };

  const handleMouseLeave = () => {
    pauseVideo();
  };

  const handleTouchStart = () => {
    if (media.type === 'video') {
      longPressTimer.current = setTimeout(() => {
        playVideo();
      }, 300);
    }
  };

  const handleTouchEnd = () => {
    if (longPressTimer.current) {
      clearTimeout(longPressTimer.current);
    }
    pauseVideo();
  };

  return (
    <motion.div
      whileHover={{ scale: 1.15, rotate: 50, zIndex: 10 }}
      className="w-48 h-48 md:w-56 md:h-56 flex-shrink-0 relative group cursor-pointer"
      style={{
        transform: "rotate(45deg)",
        transformOrigin: "center",
      }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={handleTouchEnd}
    >
      <div className="w-full h-full relative overflow-hidden shadow-2xl">
        {media.type === 'video' ? (
          <>
            <video
              ref={videoRef}
              src={media.url}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-125"
              style={{
                transform: "rotate(-45deg) scale(1.42)",
                transformOrigin: "center",
              }}
              muted
              loop
              playsInline
            />
            {!isPlaying && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                <Play 
                  className="w-8 h-8 text-white drop-shadow-lg" 
                  fill="white"
                  style={{ transform: "rotate(-45deg)" }}
                />
              </div>
            )}
          </>
        ) : (
          <img
            src={media.url}
            alt={`Ankita carousel ${index + 1}`}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-125"
            style={{
              transform: "rotate(-45deg) scale(1.42)",
              transformOrigin: "center",
            }}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-br from-pink-500/30 to-purple-500/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>
    </motion.div>
  );
}
