"use client";

   import SplitText from "@/components/reactbits/SplitText/SplitText";
   import { PinContainer } from "@/components/ui/3d-pin";
   import { useRef, useEffect, useState } from "react";
   import Lenis from "@studio-freight/lenis";
   import { Palette, FileText, Truck } from "lucide-react";
   import VariableProximity from "@/components/reactbits/VariableProximity/VariableProximity";
   import { CometCard } from "@/components/ui/comet-card";
   import { ScrollVelocity } from "@/components/reactbits/ScrollVelocity/ScrollVelocity";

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

   // Define texts for ScrollVelocity
   const scrollTexts = [
     "DESIGN THAT CAPTIVATES",
     "PRINTING THAT STANDS OUT",
     "DELIVERY THAT DELIVERS",
   ];

   export default function Home() {
     const mainRef = useRef<HTMLElement>(null); // Updated type
     const section2Ref = useRef<HTMLDivElement>(null);
     const section4Ref = useRef<HTMLDivElement>(null);
     const [currentIndex, setCurrentIndex] = useState(0);

     // Initialize Lenis for smooth scrolling
     useEffect(() => {
       const lenis = new Lenis({
         duration: 1.2,
         easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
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
         >
           <div className="container mx-auto px-6">
             <h1
               className="text-3xl font-bold text-center mb-16 text-gray-900"
               style={{ lineHeight: 1.2, fontFamily: "Manrope, sans-serif" }}
             >
               <VariableProximity
                 label="TAKING YOUR BUSINESS TO THE NEXT LEVEL"
                 containerRef={section2Ref}
                 radius={150}
                 falloff="gaussian"
                 fromFontVariationSettings="'wght' 600"
                 toFontVariationSettings="'wght' 800"
                 style={{ pointerEvents: "auto", zIndex: 1 }}
               />
             </h1>

             <div className="relative">
               {/* Mobile Carousel */}
               <div className="md:hidden relative overflow-hidden h-[600px] flex items-center">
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
                         <div className="flex flex-col items-center justify-center w-[280px] h-[400px] rounded-xl bg-gradient-to-r from-[#AD37F2] to-[#530084] text-white shadow-lg p-6 text-center">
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
                   ◀
                 </button>
                 <button
                   onClick={nextSlide}
                   className="absolute top-1/2 right-2 -translate-y-1/2 bg-white shadow-md p-2 rounded-full z-10"
                 >
                   ▶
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
                       <div className="flex flex-col items-center justify-center w-[280px] h-[400px] rounded-xl bg-gradient-to-r from-[#AD37F2] to-[#530084] text-white shadow-lg p-6 text-center">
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

         {/* Stats Section with CometCard */}
         <section className="py-20 bg-gradient-to-br from-purple-200 via-purple-100 to-blue-100 relative z-10">
           <div className="max-w-6xl mx-auto px-6">
             <h1
               className="text-3xl font-bold text-center mb-12 text-black"
               style={{ lineHeight: 1.2, fontFamily: "Manrope, sans-serif" }}
             >
               <VariableProximity
                 label="WE'RE GOOD WITH NUMBERS"
                 containerRef={mainRef}
                 radius={150}
                 falloff="gaussian"
                 fromFontVariationSettings="'wght' 600"
                 toFontVariationSettings="'wght' 800"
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

         {/* Fourth Section with Top Small Text + Bottom ScrollVelocity + Divider */}
<section
  ref={section4Ref}
  className="pt-8 pb-32 bg-white relative z-10 w-full flex flex-col justify-between min-h-[100vh]"
>
  {/* Top-left small descriptive text - moved further left and up */}
  <div className="pl-0 pr-2 md:pl-2 md:pr-6 lg:pl-4 lg:pr-12 max-w-3xl -mt-4">
    <p className="text-sm md:text-base text-gray-500 leading-relaxed">
      Everything you need, delivered seamlessly. You tell us your goals, vision,
      and audience, and we handle the rest. Our creative team crafts bespoke,
      attention-grabbing designs that capture your message perfectly. Once
      approved, we ensure high-quality printing that brings your ideas to life
      with precision and clarity. Finally, our expert distribution team
      strategically delivers your leaflets to the right places, maximizing reach
      and impact. From concept to completion, we make your campaign effortless,
      effective, and impactful.
    </p>
  </div>

  {/* Bottom ScrollVelocity text with increased gap */}
  <div className="w-full overflow-hidden mt-56">
    <ScrollVelocity
      scrollContainerRef={mainRef}
      texts={[
        "DESIGN • PRINT • DELIVERED",
        "DESIGN • PRINT • DELIVERED",
      ]}
      velocity={40}
      className="text-black"
      damping={60}
      stiffness={300}
      numCopies={6}
      velocityMapping={{ input: [0, 1000], output: [0, 3] }}
      parallaxClassName="w-full overflow-hidden"
      scrollerClassName="flex whitespace-nowrap font-sans text-3xl md:text-6xl font-semibold tracking-tight"
      parallaxStyle={{ background: "transparent" }}
      scrollerStyle={{ color: "#000000" }}
    />

    {/* Thin divider below scroll velocity */}
    <div className="h-1 bg-gray-800 mt-2 w-full" />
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
         `}</style>
       </main>
     );
   }