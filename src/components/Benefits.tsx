import { Sliders, ShieldCheck, Target } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const Benefits = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const benefits = [
    {
      icon: Sliders,
      title: "Personalized Solutions",
      description:
        "FlowAI.10X is personalized to your profile, so you know you're getting the exact strategy to reach your goals.",
    },
    {
      icon: ShieldCheck,
      title: "60-Day Results Guarantee",
      description:
        "Get real, trackable results from FlowAI within 60 days.",
    },
    {
      icon: Target,
      title: "Qualified Clients Per Month Strategy",
      description:
        "FlowAI.10X will give you everything you need to scale your e-commerce business to consistent qualified clients.",
    },
  ];

  return (
    <section
      id="benefits"
      ref={sectionRef}
      className="py-20 sm:py-28 md:py-32 px-4 sm:px-6 lg:px-8 bg-background scroll-snap-align-start"
    >
      <div className="container mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16">
          <span className="inline-block text-xs sm:text-sm text-muted-foreground uppercase tracking-wider font-semibold">
            BENEFITS
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight max-w-4xl mx-auto">
            FlowAI.10X Will Get You The Results You Need Within 60 Days.
          </h2>
        </div>

        {/* Benefits Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div
                key={index}
                className={`bg-card border border-white/10 rounded-2xl p-8 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:border-white/20 card-glow ${
                  isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold">{benefit.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Benefits;
