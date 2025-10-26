import { Check } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const Features = () => {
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

  const features = [
    "AI-Powered Website or Funnel",
    "WhatsApp Automation + Chatbot",
    "Smart CRM & Booking System",
    "Meta Ads Funnel for Consistent Leads",
    "Complete Client Acquisition Automation",
  ];

  return (
    <section
      id="features"
      ref={sectionRef}
      className="py-20 sm:py-28 md:py-32 px-4 sm:px-6 lg:px-8 bg-[hsl(var(--background-dark))] scroll-snap-align-start"
    >
      <div className="container mx-auto max-w-4xl">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16">
          <span className="inline-block text-xs sm:text-sm text-muted-foreground uppercase tracking-wider font-semibold">
            WHAT WE BUILD FOR YOU
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
            Everything You Need to Scale Fully Automated.
          </h2>
        </div>

        {/* Features List */}
        <div className="space-y-6 mb-12">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`flex items-start gap-4 text-xl sm:text-2xl md:text-3xl font-semibold transition-all duration-500 ${
                isVisible
                  ? "opacity-100 translate-x-0"
                  : "opacity-0 -translate-x-8"
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <Check className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-accent flex-shrink-0 mt-1" />
              <span>{feature}</span>
            </div>
          ))}
        </div>

        {/* Bottom Statement */}
        <div
          className={`text-center mt-16 transition-all duration-700 ${
            isVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-8"
          }`}
          style={{ transitionDelay: "1000ms" }}
        >
          <p className="text-lg sm:text-xl md:text-2xl font-bold leading-relaxed max-w-3xl mx-auto">
            Everything connected — everything automated. So you can focus on growing 
            your business, not chasing leads.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Features;
