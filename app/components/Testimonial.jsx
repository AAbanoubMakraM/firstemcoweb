"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";

export default function Testimonial() {

  const scrollLogosRef = useRef(null);

  const [isPaused, setIsPaused] = useState(false);

  const [isDraggingLogo, setIsDraggingLogo] = useState(false);
  const [startXLogo, setStartXLogo] = useState(0);
  const [scrollLeftStartLogo, setScrollLeftStartLogo] = useState(0);



    const scrollContainerRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeftStart, setScrollLeftStart] = useState(0);


  const logos = [

   {id:1,altSrc: "logo alt 1" , imagePath: "/logo1.png"},
   {id:2,altSrc: "logo alt 2" , imagePath: "/logo2.png"},
   {id:3,altSrc: "logo alt 3" , imagePath: "/logo3.png"},
   {id:4,altSrc: "logo alt 4" , imagePath: "/logo4.png"},
   {id:5,altSrc: "logo alt 5" , imagePath: "/logo5.png"},
   {id:6,altSrc: "logo alt 6" , imagePath: "/logo1.png"},
   {id:7,altSrc: "logo alt 7" , imagePath: "/logo2.png"},
   {id:8,altSrc: "logo alt 8" , imagePath: "/logo3.png"},
   {id:9,altSrc: "logo alt 9" , imagePath: "/logo4.png"},
   {id:10,altSrc: "logo alt 10" , imagePath: "/logo5.png"},
 


  ];




 useEffect(() => {
    const container = scrollLogosRef.current;
    if (!container) return;

    const autoScroll = setInterval(() => {
      // Scroll by one logo width (80px + gap)
      const scrollAmount = 100 ;  
      
      // If at end, scroll back to start
      if (container.scrollLeft + container.clientWidth >= container.scrollWidth) {
        container.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      }
    }, 3000);  

    return () => clearInterval(autoScroll);
  }, []);





  const slides = [
    {
      id: 1,
      image: "/MPS1.jpg",
      name: "Nouna",
      nameTitle: "Walid. Chairman",
      title: "Our long-standing partnership has been a resounding success, and we deeply value collaboration with a company that consistently fulfills our marketing and advertising requirements.",
    },
    {
      id: 2,
      image: "/MPS2.jpg",
      name: "Elwaha for dates",
      nameTitle: "",
      title: "It was a fantastic experience with a touch of creativity and a great impact on the practical level.",
    },
    {
      id: 3,
      image: "/MPS3.jpg",
      name: "land foods",
      nameTitle: " ",
      title: "We just tell them what we're looking for, and they expertly craft the marketing plan and implement successful campaigns. It's truly impressive, there's no doubt about it.",
    },
  ];

  // Mouse drag handlers
  const handleMouseDown = (e) => {
    setIsDragging(true);
    setStartX(e.pageX - scrollContainerRef.current.offsetLeft);
    setScrollLeftStart(scrollContainerRef.current.scrollLeft);
    scrollContainerRef.current.style.cursor = "grabbing";
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - scrollContainerRef.current.offsetLeft;
    const walk = (x - startX) * 1.5;
    scrollContainerRef.current.scrollLeft = scrollLeftStart - walk;
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.style.cursor = "grab";
    }
  };

  // Touch handlers for mobile
  const handleTouchStart = (e) => {
    setIsDragging(true);
    setStartX(e.touches[0].pageX - scrollContainerRef.current.offsetLeft);
    setScrollLeftStart(scrollContainerRef.current.scrollLeft);
  };

  const handleTouchMove = (e) => {
    if (!isDragging) return;
    const x = e.touches[0].pageX - scrollContainerRef.current.offsetLeft;
    const walk = (x - startX) * 1.5;
    scrollContainerRef.current.scrollLeft = scrollLeftStart - walk;
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  // Arrow scroll functions
  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({
        left: -500,
        behavior: "smooth",
      });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({
        left: 500,
        behavior: "smooth",
      });
    }
  };










 const handleMouseDownLogo = (e) => {
    setIsDraggingLogo(true);
    setStartXLogo(e.pageX - scrollLogosRef.current.offsetLeft);
    setScrollLeftStartLogo(scrollLogosRef.current.scrollLeft);
    scrollLogosRef.current.style.cursor = "grabbing";
  };

  const handleMouseMoveLogo = (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - scrollLogosRef.current.offsetLeft;
    const walk = (x - startX) * 1.5;
    scrollLogosRef.current.scrollLeft = scrollLeftStartLogo - walk;
  };

  const handleMouseUpLogo = () => {
    setIsDraggingLogo(false);
    if (scrollLogosRef.current) {
      scrollLogosRef.current.style.cursor = "grab";
    }
  };

  // Touch handlers for mobile
  const handleTouchStartLogo = (e) => {
    setIsDraggingLogo(true);
    setStartXLogo(e.touches[0].pageX - scrollLogosRef.current.offsetLeft);
    setScrollLeftStartLogo(scrollLogosRef.current.scrollLeft);
  };

  const handleTouchMoveLogo = (e) => {
    if (!isDraggingLogo) return;
    const x = e.touches[0].pageX - scrollLogosRef.current.offsetLeft;
    const walk = (x - startX) * 1.5;
    scrollLogosRef.current.scrollLeft = scrollLeftStartLogo - walk;
  };

  const handleTouchEndLogo = () => {
    setIsDraggingLogo(false);
  };

  // Arrow scroll functions
  const scrollLeftLogo = () => {
    if (scrollLogosRef.current) {
      scrollLogosRef.current.scrollBy({
        left: -500,
        behavior: "smooth",
      });
    }
  };

  const scrollRightLogo = () => {
    if (scrollLogosRef.current) {
      scrollLogosRef.current.scrollBy({
        left: 500,
        behavior: "smooth",
      });
    }
  };




  return (
    <section id="4" className="py-0 px-3 bg-[#141414] overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Header Image */}
       
       
        <Image
          src="/testimonial_button_b22311.svg"
          alt="testimonial"
          width={400}
          height={350}
          className="block px-6 py-3"
        />

       
       
       
       
       
       
        <div className="relative">
         
          {/* Scroll Container - Drag/Swipe Enabled */}
          <div
            ref={scrollContainerRef}
            className="flex overflow-x-auto gap-8 snap-x snap-mandatory scroll-smooth pb-4 hide-scrollbar cursor-grab select-none"
            style={{ scrollBehavior: "smooth" }}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            {slides.map((testimonial, index) => (
              <div
                key={index}
                className="flex shrink-0 w-screen snap-start select-none pointer-events-none  "
              >
                <div className="flex flex-row items-center justify-center pl-6 h-80 w-full bg-transparent">
                 
                 
                  {/* Circle Image */}
                  <div className="rounded-full relative h-50 w-50  flex shrink-0 overflow-hidden">
                    <Image
                      src={testimonial.image}
                      alt={testimonial.name}
                      fill
                      className="object-cover pointer-events-none"
                    />
                  </div>

                  {/* Titles */}
                  <div className="flex flex-col items-start justify-center ml-9 mr-20  ">
                    <h1 className="text-bold text-3xl font-google-sans text-white leading-tight">
                      {testimonial.title}
                    </h1>
                    <p className="transform translate-y-9 font-bold text-2xl text-white">
                      {testimonial.name}
                    </p>
                    <p className="font-semibold text-gray-400 transform translate-y-9 ">
                      {testimonial.nameTitle}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>


             {/* ARROWS  */}
        <div className="absolute  transform translate-y-5  flex items-center justify-start px-4 pointer-events-none bottom-15 right-0 gap-2">
          {/* Left Arrow */}
          <button
           onClick={scrollLeft}
               className="pointer-events-auto bg-black/30 backdrop-blur-sm hover:bg-red-500 text-white rounded-full p-4 transition-all duration-300 hover:scale-110 border border-white ml-4"
          
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* Slide Counter between arrows */}  
          {/* <div className="text-white text-lg font-medium tracking-wider">
            {currentIndex + 1} / {slides.length}
          </div> */}

          {/* Right Arrow */}
          <button
            onClick={scrollRight}
                     className="pointer-events-auto bg-black/30 backdrop-blur-sm hover:bg-red-500 text-white rounded-full p-4 transition-all duration-300 hover:scale-110 border border-white mr-4"
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

         
      
        </div>











 
 
 
       
       
       
           
        <div className="relative">
         
         
          {/* Scroll Container  */}
          <div
            ref={scrollLogosRef}
            className="flex overflow-x-auto gap-5 snap-x snap-mandatory scroll-smooth  hide-scrollbar cursor-grab select-none   "
            style={{ scrollBehavior: "smooth" }}
            onMouseDown={handleMouseDownLogo}
            onMouseMove={handleMouseMoveLogo}
            onMouseUp={handleMouseUpLogo}
            onMouseLeave={handleMouseUpLogo}
            onTouchStart={handleTouchStartLogo}
            onTouchMove={handleTouchMoveLogo}
            onTouchEnd={handleTouchEndLogo}
          
          >
            {logos.map((logo, index) => (
               <LogoCard key={index} logo={logo} />
          
          // <div
              //   key={index}
              //   className="flex shrink-0 w-auto h-auto snap-center select-none pointer-events-none  "
              // >
              //   <div className=" items-center justify-center   h-auto w-full  ">
                 
                 
              //     {/* square Image */}
              //     <div className=" relative h-60 w-60  flex shrink-0 overflow-hidden">
              //       <Image
              //         src={logo.imagePath}
              //         alt={logo.altSrc}
              //         fill
              //         className="object-contain pointer-events-none"
              //       />
              //     </div>
 
              //   </div>
              // </div>
            ))}
          </div>


          

         
      
        </div>









        
      </div>

      <style jsx>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .cursor-grab {
          cursor: grab;
        }
        .cursor-grabbing {
          cursor: grabbing;
        }
      `}</style>
    </section>
  );
}




const LogoCard = ({ logo }) => {
  const [isRolling, setIsRolling] = useState(false);

  return (
    <div
      className="flex shrink-0 snap-center"
      onMouseEnter={() => setIsRolling(true)}
      onMouseLeave={() => setIsRolling(false)}
    >
      <div className="w-60 h-60  overflow-hidden">
        <div className="relative w-full h-full">
          <div
            className="relative w-full h-full transition-transform duration-1000 ease-in-out"
            style={{
              transform: isRolling ? 'translateY(-100%)' : 'translateY(0%)'
            }}
          >
            {/* The logo - moves up */}
            <div className="absolute w-full h-full overflow-hidden">
              <Image
                src={logo.imagePath}
                alt={logo.altSrc}
                fill
                className="object-contain"
              />
            </div>
            
            {/* Same logo - comes from down */}
            <div className="absolute w-full h-full overflow-hidden" style={{ top: '100%' }}>
              <Image
                src={logo.imagePath}
                alt={logo.altSrc}
                fill
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};