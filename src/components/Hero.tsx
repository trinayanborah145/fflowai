import { Button } from "@/components/ui/button";
import flowaiLogo from "@/assets/flowai-logo.png";
import { TypeAnimation } from 'react-type-animation';
import { useEffect, useRef } from 'react';

// YouTube Player API types
declare global {
  interface Window {
    YT: any;
    onYouTubeIframeAPIReady: () => void;
  }
}

const Hero = () => {
  const videoRef = useRef<HTMLIFrameElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    // Enhanced video autoplay with YouTube Player API
    const initializeVideo = () => {
      if (window.YT && window.YT.Player && videoRef.current) {
        new window.YT.Player(videoRef.current, {
          events: {
            onReady: (event: any) => {
              event.target.playVideo();
              event.target.mute();
            }
          }
        });
      }
    };

    // Load YouTube API if not already loaded
    if (!window.YT) {
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      const firstScriptTag = document.getElementsByTagName('script')[0];
      firstScriptTag.parentNode?.insertBefore(tag, firstScriptTag);

      window.onYouTubeIframeAPIReady = initializeVideo;
    } else {
      initializeVideo();
    }

    // Fallback: reload iframe src after 1 second
    const timer = setTimeout(() => {
      if (videoRef.current) {
        videoRef.current.src = videoRef.current.src;
      }
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  // Ensure headline displays in exactly 2 lines
  useEffect(() => {
    const ensureTwoLines = () => {
      if (headlineRef.current) {
        const element = headlineRef.current;
        const computedStyle = window.getComputedStyle(element);
        const lineHeight = parseFloat(computedStyle.lineHeight);
        const fontSize = parseFloat(computedStyle.fontSize);

        // Force 2 lines by setting max-height
        if (lineHeight && fontSize) {
          element.style.maxHeight = `${lineHeight * 2.2}px`;
        }
      }
    };

    // Run after component mounts and font loads
    const timer = setTimeout(ensureTwoLines, 100);
    window.addEventListener('resize', ensureTwoLines);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', ensureTwoLines);
    };
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background via-background to-background/50 scroll-snap-align-start">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center space-y-8">
          {/* Typing Animation */}
          <div className="animate-fade-in-up opacity-0 [animation-delay:0.3s]">
            <TypeAnimation
              sequence={[
                'INTRODUCING FLOWAI.10X',
                2000,
                'Your Go-To Partner for Automations',
                2000,
                'Helping Businesses Work Smarter, Not Harder',
                2000,
                'Build Systems That Scale — Even While You Sleep',
                2000,
                'Focus on Growth, We\'ll Handle the Rest',
                2000,
              ]}
              wrapper="span"
              cursor={true}
              repeat={Infinity}
              speed={40}
              deletionSpeed={20}
              className="inline-flex items-center gap-2 text-xs sm:text-sm text-transparent uppercase tracking-wider font-semibold bg-gradient-to-r from-[#00C6FF] to-[#0072FF] bg-clip-text"
              style={{
                filter: 'drop-shadow(0 0 10px rgba(0, 198, 255, 0.5))',
                WebkitTextFillColor: 'transparent',
                background: 'linear-gradient(90deg, #00C6FF 0%, #0072FF 100%)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text'
              }}
            />
          </div>

          {/* ✅ Main Headline - Fixed */}
          <h1
            ref={headlineRef}
            className="line-clamp-2 hero-title-mobile hero-title-xs hero-title-iphone animate-fade-in-up opacity-0 [animation-delay:0.4s] font-extrabold max-w-7xl mx-auto"
            style={{
              fontSize: 'clamp(1.25rem, 4vw, 3.75rem)',
              lineHeight: '1.1',
              wordBreak: 'break-word',
              hyphens: 'auto',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              display: '-webkit-box',
              overflow: 'hidden'
            }}
          >
            Automate Your Business Systems And Scale Without Stress
          </h1>

          {/* Subheadline */}
          <p className="animate-fade-in-up opacity-0 [animation-delay:0.6s] text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
            FlowAI.10X helps coaches and service-based businesses attract consistent clients, 
            save hours every day, and scale with smart AI systems.
          </p>

          {/* CTA Button */}
          <div className="animate-fade-in-up opacity-0 [animation-delay:0.8s] flex flex-col items-center gap-4">
            <div className="relative group">
              {/* Gradient Glow Halo */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-cyan-400 to-purple-500 rounded-lg blur-md opacity-30 group-hover:opacity-50 transition-opacity duration-300 scale-110 animate-gradient-sweep" style={{backgroundSize: '200% 100%'}}></div>

              {/* Button */}
              <Button variant="hero" size="xl" asChild>
                <a href="https://calendly.com/flowai-10x/30min" target="_blank" rel="noopener noreferrer">
                  Book your free strategy call <span className="ml-2">→</span>
                </a>
              </Button>
            </div>

            {/* Trust Indicator */}
            <div className="flex items-center gap-3 text-sm">
              <div className="flex -space-x-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-accent/40 to-accent/20 border-2 border-background" />
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-accent/30 to-accent/10 border-2 border-background" />
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-accent/20 to-accent/5 border-2 border-background" />
              </div>
              <div className="text-accent text-lg">★★★★★</div>
              <span className="text-muted-foreground">Integrate 100+ apps</span>
            </div>
          </div>

          {/* Down Arrow Indicator */}
          <div className="animate-fade-in-up opacity-0 [animation-delay:1s] pt-8">
            <p className="text-sm text-muted-foreground">
              Watch the video below to learn more <span className="inline-block animate-bounce">👇</span>
            </p>
          </div>

          {/* Video Player */}
          <div className="animate-fade-in-scale opacity-0 [animation-delay:1.2s] max-w-5xl mx-auto mt-12">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10 group cursor-pointer hover:scale-[1.02] transition-transform duration-300">
              {/* YouTube Video Player */}
              <div className="relative aspect-video">
                <iframe
                  ref={videoRef}
                  src="https://www.youtube.com/embed/ZCs6jKHS4Wc?rel=0&modestbranding=1&enablejsapi=1"
                  title="FlowAI.10X Welcome Video"
                  className="w-full h-full aspect-video"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                ></iframe>
              </div>

              {/* Accent Glow */}
              <div className="absolute inset-0 bg-gradient-to-t from-accent/20 via-transparent to-transparent opacity-50 pointer-events-none" />
            </div>
          </div>

          {/* CTA Button Below Video */}
          <div className="animate-fade-in-up opacity-0 [animation-delay:1.4s] flex flex-col items-center gap-4 mt-8">
            <div className="relative group">
              {/* Gradient Glow Halo */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-cyan-400 to-purple-500 rounded-lg blur-md opacity-30 group-hover:opacity-50 transition-opacity duration-300 scale-110 animate-gradient-sweep" style={{backgroundSize: '200% 100%'}}></div>

              {/* Button */}
              <Button variant="hero" size="xl" asChild>
                <a href="#cta">
                  Book now <span className="ml-2">→</span>
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
