import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const Testimonials = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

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

  const testimonials = [
    {
      quote: "I used to spend hours every day replying to DMs and chasing leads who never showed up. It felt like I was stuck — After setting up FlowAI, everything changed. Now, leads come in automatically, follow-ups happen on their own, and my calendar stays booked with serious clients. Finally, I can focus on delivering real results",
      name: "Rohit",
      role: "Business Consultant, E-Commerce Brand Owner",
      initials: "RB",
    },
    {
      quote: "Earlier, I had to message every customer and manage orders manually. Now everything runs automatically — from lead capture to follow-ups, and I’m getting more sales with less effort. My RTO has reduced by 15%, and the FlowAI system follows up with my clients automatically, so I can finally focus on growing my brand.",
      name: "E-Commerce Brand Owner",
      role: "Client",
      initials: "EO",
    },
    {
      quote: "I was handling everything by myself — calls, leads, and client follow-ups. Now it’s all automated! and have more time to work on my business instead of in it.",
      name: "Local Business Owner",
      role: "Client",
      initials: "LO",
    },
    {
      quote: "We used to struggle with empty tables and last-minute cancellations. Now we’re getting confirmed bookings every day, and our follow-ups run automatically. I finally have time to focus on giving a better experience to customers.",
      name: "Restaurant Owner",
      role: "Client",
      initials: "RO",
    },
    {
      quote: "Before, I wasted so much time messaging leads and managing bookings. Now I’m getting qualified clients and automatic appointment bookings, so I can focus fully on delivering results to my clients. This system changed my business!",
      name: "Online Fitness Coach",
      role: "Client",
      initials: "FC",
    },
    {
      quote: "Best investment we've made. The ROI has been phenomenal!",
      name: "Emma Davis",
      role: "Marketing Director",
      initials: "ED",
    },
  ];

  const nextTestimonial = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    setTimeout(() => setIsAnimating(false), 300);
  };

  const prevTestimonial = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    setTimeout(() => setIsAnimating(false), 300);
  };

  const goToTestimonial = (index: number) => {
    if (isAnimating || index === currentIndex) return;
    setIsAnimating(true);
    setCurrentIndex(index);
    setTimeout(() => setIsAnimating(false), 300);
  };

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="py-16 sm:py-20 md:py-28 lg:py-32 px-4 sm:px-6 lg:px-8 bg-[#0B0B0B] scroll-snap-align-start"
      style={{ backgroundColor: '#0B0B0B' }}
    >
      <div className="container mx-auto max-w-4xl">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16">
          <span className="inline-block text-xs sm:text-sm text-green-400 uppercase tracking-wider font-semibold">
            SUCCESS STORIES
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white">
            What Our Clients Say
          </h2>
        </div>

        {/* Testimonial Slider */}
        <div className="relative flex items-center justify-center">
          {/* Navigation Arrow - Left */}
          <button
            onClick={prevTestimonial}
            className="absolute left-2 sm:left-0 top-1/2 -translate-y-1/2 z-10 p-2 sm:p-3 rounded-full bg-white/10 hover:bg-white/20 transition-all duration-300 hover:scale-110"
            disabled={isAnimating}
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
          </button>

          {/* Main Testimonial Card */}
          <div
            className={`bg-[#111] rounded-3xl p-6 sm:p-8 md:p-12 shadow-2xl transition-all duration-500 hover:shadow-green-500/20 border border-white/10 max-w-full ${
              isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
            } ${isAnimating ? "opacity-50 scale-95" : ""}`}
            style={{ backgroundColor: '#111' }}
          >
            <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-8">
              {/* Profile Initials */}
              <div className="flex-shrink-0">
                <div
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center text-white font-bold text-lg sm:text-xl shadow-lg"
                  style={{ backgroundColor: '#1A2A1A' }}
                >
                  {testimonials[currentIndex].initials}
                </div>
              </div>

              <div className="flex-1 text-center sm:text-left space-y-4 min-w-0">
                {/* Client Info */}
                <div>
                  <h4 className="text-white font-semibold text-lg break-words">
                    {testimonials[currentIndex].name}
                  </h4>
                  <p className="text-green-400 text-sm font-medium break-words">
                    {testimonials[currentIndex].role}
                  </p>
                </div>

                {/* Quote */}
                <blockquote className="text-white text-base sm:text-lg md:text-xl font-medium italic leading-relaxed sm:leading-relaxed md:leading-relaxed max-w-full break-words hyphens-auto">
                  "{testimonials[currentIndex].quote}"
                </blockquote>

                {/* Green accent line */}
                <div
                  className="w-12 h-0.5 mx-auto sm:mx-0"
                  style={{ backgroundColor: '#22C55E' }}
                />
              </div>
            </div>
          </div>

          {/* Navigation Arrow - Right */}
          <button
            onClick={nextTestimonial}
            className="absolute right-2 sm:right-0 top-1/2 -translate-y-1/2 z-10 p-2 sm:p-3 rounded-full bg-white/10 hover:bg-white/20 transition-all duration-300 hover:scale-110"
            disabled={isAnimating}
          >
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
          </button>
        </div>

        {/* Pagination Indicators */}
        <div className="flex justify-center items-center gap-2 mt-8">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => goToTestimonial(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 hover:scale-125 ${
                index === currentIndex
                  ? "bg-green-500 shadow-lg"
                  : "bg-white/30 hover:bg-white/50"
              }`}
              style={{
                backgroundColor: index === currentIndex ? '#22C55E' : undefined
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
