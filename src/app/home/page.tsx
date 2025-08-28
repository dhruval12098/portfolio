"use client";

import SplitText from "@/components/reactbits/SplitText/SplitText";
import { PinContainer } from "@/components/ui/3d-pin";
import { useRef, useEffect, useState } from "react";
import Lenis from "@studio-freight/lenis";
import { Palette, FileText, Truck, ArrowRight, ArrowLeft } from "lucide-react";
import VariableProximity from "@/components/reactbits/VariableProximity/VariableProximity";
import { CometCard } from "@/components/ui/comet-card";
import { TextScroll } from "@/components/ui/text-scroll";
import ImageCursorTrail from "@/components/ui/image-cursortrail";
import HoverExpand from "@/components/ui/hover-expand";

// Define slide data with PinContainer content
const slides = [
  {
    title: "Bold Designing",
    description:
      "We create eye-catching, impactful designs that capture your brand's essence and grab attention instantly.",
    icon: <Palette size={48} strokeWidth={1.5} />,
  },
  {
    title: "Precision Printing",
    description:
      "We bring your designs to life with crisp details, vibrant colors, and superior quality that commands attention.",
    icon: <FileText size={48} strokeWidth={1.5} />,
  },
  {
    title: "Unmatched Delivery",
    description:
      "With smart door-to-door distribution strategies, we ensure your leaflets reach the right audience with maximum impact.",
    icon: <Truck size={48} strokeWidth={1.5} />,
  },
];

// Define images for HoverExpand component
const images = [
  "https://images.pexels.com/photos/30082445/pexels-photo-30082445.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
  "https://images.unsplash.com/photo-1692606743169-e1ae2f0a960f?q=80&w=3560&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://assets.lummi.ai/assets/QmQLSBeCFHUwCv7WBpGr7T3P67UXaAw8B2vvmtKimyinrL?auto=format&w=1500",
  "https://assets.lummi.ai/assets/QmXe6v7jBF5L2R7FCio8KQdXwTX2uqzRycUJapyjoXaTqd?auto=format&w=1500",
  "https://assets.lummi.ai/assets/QmNfwUDpehZyLWzE8to7QzgbJ164S6fQy8JyUWemHtmShj?auto=format&w=1500",
  "https://images.unsplash.com/photo-1706049379414-437ec3a54e93?q=80&w=1200&auto=format",
  "https://assets.lummi.ai/assets/Qmb2P6tF2qUaFXnXpnnp2sk9HdVHNYXUv6MtoiSq7jjVhQ?auto=format&w=1500",
  "https://images.unsplash.com/photo-1508873881324-c92a3fc536ba?q=80&w=1200&auto=format",
  "https://images.pexels.com/photos/30082445/pexels-photo-30082445.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
  "https://images.unsplash.com/photo-1692606743169-e1ae2f0a960f?q=80&w=3560&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
];

// Define stats data for CometCard
const stats = [
  {
    number: "20",
    label: "Years Of Experience",
  },
  {
    number: "100M+",
    label: "Leaflets Delivered",
  },
  {
    number: "250",
    label: "Valued Clients",
  },
];

export default function Home() {
  const mainRef = useRef<HTMLElement>(null);
  const section2Ref = useRef<HTMLDivElement>(null);
  const section3Ref = useRef<HTMLDivElement>(null);
  const section4Ref = useRef<HTMLDivElement>(null);
  const section5Ref = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Initialize Lenis for smoother scrolling
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.8,
      easing: (t) => 1 - Math.pow(1 - t, 4),
      smoothWheel: true,
      wheelMultiplier: 0.8,
      touchMultiplier: 1.0,
      lerp: 0.05,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  return (
    <main ref={mainRef} className="min-h-screen">
      {/* First Section (Hero) */}
      <div className="relative flex flex-col items-start justify-center min-h-screen px-8 md:px-16 lg:px-24 bg-gradient-to-br from-purple-200 via-purple-100 to-blue-100 z-10">
        <div className="max-w-4xl mt-20">
          <h1
            className="text-4xl md:text-5xl lg:text-6xl font-bold leading-none text-left mb-6"
            style={{ fontFamily: "Manrope, sans-serif", lineHeight: "0.9" }}
          >
            <span className="text-black">YOUR </span>
            <span className="text-purple-600">MESSAGE</span>
            <span className="text-black">,</span>
            <br />
            <span className="text-black">OUR </span>
            <span className="text-purple-600">MISSION</span>
            <span className="text-black">,</span>
            <br />
            <span className="text-black">DELIVERED </span>
            <span className="text-purple-600">WITH </span>
            <span className="text-purple-600">IMPACT</span>
          </h1>

          <p className="text-gray-700 text-base md:text-lg max-w-2xl leading-relaxed mb-8">
            At A&J Leaflet Distribution, we don&apos;t just deliver leaflets - we
            amplify your brand&apos;s voice. With creative design, quality
            printing, and smart distribution, your message reaches the right
            people and leaves a lasting impact. From campaigns to sales to brand
            building, we turn your vision into results. We don&apos;t just deliver
            leaflets - we deliver success.
          </p>

          <div className="bg-white/80 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-sm border border-white/30 flex items-center space-x-2 w-fit">
            <div className="flex -space-x-2">
              <div className="w-8 h-8 rounded-full bg-gray-400 border-2 border-white"></div>
              <div className="w-8 h-8 rounded-full bg-gray-600 border-2 border-white"></div>
              <div className="w-8 h-8 rounded-full bg-gray-300 border-2 border-white"></div>
            </div>
            <div className="text-xs">
              <div className="font-semibold text-gray-800">1K + Reviews</div>
              <div className="flex text-yellow-400">★★★★★</div>
            </div>
          </div>
        </div>
      </div>

      {/* Second Section with Carousel and Grid */}
      <section
        ref={section2Ref}
        className="min-h-screen flex flex-col justify-center py-20 bg-gray-50 relative z-10"
        style={{ height: "120vh" }}
      >
        <div className="container mx-auto px-6">
          <h1
            className="section-title mb-24 text-gray-900"
          >
            <VariableProximity
              label="TAKING YOUR BUSINESS TO THE NEXT LEVEL"
              containerRef={section2Ref}
              radius={150}
              falloff="gaussian"
              fromFontVariationSettings="'wght' 800"
              toFontVariationSettings="'wght' 900"
              style={{ pointerEvents: "auto", zIndex: 1 }}
            />
          </h1>

          <div className="relative">
            {/* Mobile Carousel */}
            <div className="md:hidden relative overflow-hidden h-[700px] flex items-center">
              <div
                className="flex transition-transform duration-700 ease-in-out"
                style={{
                  transform: `translateX(-${currentIndex * 100}%)`,
                  width: `${slides.length * 100}%`,
                }}
              >
                {slides.map((slide, i) => (
                  <div
                    key={i}
                    className="w-full flex-shrink-0 flex justify-center px-4"
                    style={{ minWidth: "100%" }}
                  >
                    <PinContainer
                      title={slide.title}
                      href="#"
                      className="[&>*]:!bg-gray-100 [&>*]:!shadow-[0_4px_12px_rgb(0_0_0/0.08)] [&>*]:!border-gray-200/60"
                    >
                      <div className="flex flex-col items-center justify-center w-[320px] h-[480px] rounded-xl bg-gradient-to-r from-[#AD37F2] to-[#530084] text-white shadow-lg p-6 text-center">
                        <div className="mb-4">{slide.icon}</div>
                        <h3 className="text-xl font-bold mb-2">{slide.title}</h3>
                        <p className="text-sm text-gray-100">
                          {slide.description}
                        </p>
                      </div>
                    </PinContainer>
                  </div>
                ))}
              </div>

              {/* Controls */}
              <button
                onClick={prevSlide}
                className="absolute top-1/2 left-2 -translate-y-1/2 bg-white shadow-md p-2 rounded-full z-10"
              >
                <ArrowLeft size={24} strokeWidth={1.5} />
              </button>
              <button
                onClick={nextSlide}
                className="absolute top-1/2 right-2 -translate-y-1/2 bg-white shadow-md p-2 rounded-full z-10"
              >
                <ArrowRight size={24} strokeWidth={1.5} />
              </button>

              {/* Dot Indicators */}
              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-2">
                {slides.map((_, i) => (
                  <div
                    key={i}
                    className={`w-3 h-3 rounded-full transition-all ${
                      i === currentIndex
                        ? "bg-purple-600 scale-110"
                        : "bg-gray-300"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Grid for Larger Screens */}
            <div className="hidden md:grid grid-cols-1 md:grid-cols-3 gap-8">
              {slides.map((slide, i) => (
                <div key={i} className="flex justify-center">
                  <PinContainer
                    title={slide.title}
                    href="#"
                    className="[&>*]:!bg-gray-100 [&>*]:!shadow-[0_4px_12px_rgb(0_0_0/0.08)] [&>*]:!border-gray-200/60"
                  >
                    <div className="flex flex-col items-center justify-center w-[320px] h-[480px] rounded-xl bg-gradient-to-r from-[#AD37F2] to-[#530084] text-white shadow-lg p-6 text-center">
                      <div className="mb-4">{slide.icon}</div>
                      <h3 className="text-xl font-bold mb-2">{slide.title}</h3>
                      <p className="text-sm text-gray-100">
                        {slide.description}
                      </p>
                    </div>
                  </PinContainer>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Third Section - Stats */}
      <section 
        ref={section3Ref}
        className="py-20 bg-gradient-to-br from-purple-200 via-purple-100 to-blue-100 relative z-10"
      >
        <div className="max-w-6xl mx-auto px-6">
          <h1 className="section-title mb-12 text-black">
            <VariableProximity
              label="WE'RE GOOD WITH NUMBERS"
              containerRef={section3Ref}
              radius={150}
              falloff="gaussian"
              fromFontVariationSettings="'wght' 800"
              toFontVariationSettings="'wght' 900"
              style={{ pointerEvents: "auto", zIndex: 1 }}
            />
          </h1>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {stats.map((stat, i) => (
              <div key={i} className="flex justify-center">
                <CometCard
                  rotateDepth={17.5}
                  translateDepth={20}
                  className="rounded-[16px] bg-transparent shadow-none border-none"
                >
                  <button
                    type="button"
                    className="flex w-[280px] cursor-pointer flex-col items-stretch rounded-[16px] border-0 p-4 shadow-lg"
                    style={{
                      backgroundColor: '#2B083F',
                      transformStyle: "preserve-3d",
                      transform: "none",
                      opacity: 1,
                    }}
                    aria-label={`View stat ${stat.label}`}
                  >
                    <div className="flex flex-1 items-center justify-center">
                      <div className="text-4xl md:text-5xl font-bold text-white">
                        {stat.number}
                      </div>
                    </div>
                    <div className="mt-2 flex flex-shrink-0 items-center justify-between p-4 font-mono text-white">
                      <div className="text-xs">{stat.label}</div>
                      <div className="text-xs text-gray-300 opacity-50">#{i + 1}</div>
                    </div>
                  </button>
                </CometCard>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fourth Section - Original Fifth Section Content */}
      <section
        ref={section4Ref}
        className="relative min-h-[70vh] bg-white pt-8 pb-24 z-10"
      >
        <p className="absolute top-8 left-8 max-w-2xl text-sm text-gray-700 leading-relaxed z-50">
          Everything you need, delivered seamlessly. You tell us your goals, vision,
          and audience, and we handle the rest. Our creative team crafts bespoke,
          attention-grabbing designs that capture your message perfectly. Once
          approved, we ensure high-quality printing that brings your ideas to life
          with precision and clarity. Finally, our expert distribution team
          strategically delivers your leaflets to the right places, maximizing reach
          and impact. From concept to completion, we make your campaign effortless,
          effective, and impactful.
        </p>

        <button
          className="absolute top-8 right-8 text-sm text-white leading-relaxed flex items-center gap-2 px-3 py-1.5 bg-black rounded-full border border-gray-800 hover:bg-gray-800 hover:border-gray-600 transition-colors z-50"
          aria-label="View more details"
        >
          View More
          <ArrowRight size={14} strokeWidth={1.5} color="white" />
        </button>

        <ImageCursorTrail
          items={[
            "https://images.unsplash.com/photo-1558655146-d09347e92766?w=400&h=500&fit=crop",
            "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=400&h=500&fit=crop",
            "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400&h=500&fit=crop",
            "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop",
            "https://images.unsplash.com/photo-1618383395339-a5ca2d39abdf?w=400&h=500&fit=crop",
            "https://images.unsplash.com/photo-1553484771-371a605b060b?w=400&h=500&fit=crop",
            "https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?w=400&h=500&fit=crop",
            "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=400&h=500&fit=crop",
            
          ]}
          className="absolute inset-0 w-full h-full bg-transparent z-10"
          imgClass="w-32 h-40 md:w-40 md:h-48 opacity-75 shadow-lg"
          distance={30}
          maxNumberOfImages={5}
          fadeAnimation={true}
        />

        <div className="absolute bottom-0 left-0 w-full overflow-hidden pointer-events-none z-30">
          <div className="h-px bg-gray-500 mb-4 w-full" />
          
          <TextScroll
            text="DESIGN • PRINT • DELIVERED"
            default_velocity={5}
            className="text-black text-3xl md:text-6xl font-semibold tracking-tight font-sans"
          />

          <div className="h-px bg-gray-600 mt-2 w-full" />
        </div>
      </section>

      {/* Fifth Section - Areas We Cover */}
      <section 
        ref={section5Ref}
        className="min-h-[50vh] bg-gradient-to-br from-purple-200 via-purple-100 to-blue-100 relative z-10 py-12"
      >
        <div className="max-w-6xl mx-auto px-6">
          <h1 className="section-title mb-16 text-gray-900">
            <VariableProximity
              label="AREAS WE COVER"
              containerRef={section5Ref}
              radius={150}
              falloff="gaussian"
              fromFontVariationSettings="'wght' 800"
              toFontVariationSettings="'wght' 900"
              style={{ pointerEvents: "auto", zIndex: 1 }}
            />
          </h1>
          
          <div className="flex justify-center">
            <HoverExpand
              images={images}
              initialSelectedIndex={0}
              thumbnailHeight={400}
              modalImageSize={600}
              maxThumbnails={10}
              thumbnailOverlayText={(index) => `Area ${index + 1}`} // Add vertical text overlay
              thumbnailClass="relative" // Enable relative positioning for overlay
            />
          </div>
        </div>
      </section>

      {/* Custom CSS */}
      <style jsx>{`
        :global(.group\\/pin .absolute.left-1\\/2.top-1\\/2.flex) {
          background-color: #f3f4f6 !important;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08) !important;
          border-color: rgba(209, 213, 219, 0.6) !important;
        }
        
        :global([data-testid="comet-card"]) {
          background: transparent !important;
          box-shadow: none !important;
          border: none !important;
        }
        
        html {
          scroll-behavior: smooth;
        }

        /* Style for vertical text overlay on non-expanded thumbnails */
        :global(.group.w-6::after, .group.w-8::after, .group.w-10::after, .group.w-14::after) {
          content: attr(data-overlay-text);
          position: absolute;
          top: 50%;
          left: 8px;
          transform: translateY(-50%) rotate(-90deg);
          transform-origin: left center;
          color: white;
          font-size: 12px;
          font-weight: bold;
          background: rgba(0, 0, 0, 0.5);
          padding: 4px 8px;
          border-radius: 4px;
          white-space: nowrap;
          pointer-events: none;
          z-index: 10;
        }
      `}</style>
    </main>
  );
}