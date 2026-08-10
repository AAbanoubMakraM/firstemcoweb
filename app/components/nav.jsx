"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

import { motion, AnimatePresence } from "framer-motion";





const Navbar = ({ id }) =>  {


    const slides = [
    {
      id: 1,
      image: "/firstwcReal.jpeg",
      title: "WITH UNIQUE IDEAS",
      highlight: "UNIQUE",
      buttonText: "HAVE A PROJECT?",
      subtitle: "We Can Help",
    },
    {
      id: 2,
      image: "/gemmafirst0.jpg.jpeg", 
      title: "WITH CREATIVE MINDS",
      highlight: "CREATIVE",
      buttonText: "START YOUR JOURNEY",
      subtitle: "Let's Create Together",
    },
    {
      id: 3,
      image: "/pirelli 1.jpg",  
      title: "WITH INNOVATIVE SOLUTIONS",
      highlight: "INNOVATIVE",
      buttonText: "EXPLORE NOW",
      subtitle: "We Have Solutions",
    },
  ];


  const [isScrolled , setIsScrolled] = useState(false)
    const [isOpen, setIsOpen] = useState(false);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0); 

  const [isAutoPlaying, setIsAutoPlaying] = useState(true);


  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      setDirection(1);
      setCurrentIndex((prevIndex) => (prevIndex + 1) % slides.length);
    }, 8000);  

    return () => clearInterval(interval);
  }, [isAutoPlaying, slides.length]);

    const nextSlide = () => {
    setDirection(1);
    setCurrentIndex((prevIndex) => (prevIndex + 1) % slides.length);
  };

  const prevSlide = () => {
    setDirection(-1);
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? slides.length - 1 : prevIndex - 1
    );
  };

  const currentSlide = slides[currentIndex];



  const isActive = (linkId) => {

      console.log('Checking active for:', linkId, 'Current:', currentIndex);

    return Number(id) === Number(linkId);
  };



  const handleLinkClick = (e, sectionId) => {


  if (sectionId === '0') {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
    if (isOpen) setIsOpen(false);
    return;
  }

    e.preventDefault();

    

    
    const section = document.getElementById(sectionId);
    if (section) {
      const offsetTop = section.offsetTop - 80; 
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth',
      });
    }
    if (isOpen) setIsOpen(false);
  };

  


    useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

    


  return (
   <div>
  




  
  
   {/* Navbar - Fixed at top */}
      <nav   
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-[#141414] backdrop-blur-md shadow-lg"
            : "bg-transparent"
        }`}
      >
       
       
       
       
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center ${isScrolled ? h-20 h-30}">
            {/* Logo */}
            <Link href="/" className="flex items-center">
              <Image
                src="/logo.svg"
                alt="Logo"
                width={isScrolled ? 180 : 250}
                height={isScrolled ? 100 : 200}
                className={`h-${isScrolled ? '20' : '25'} w-auto transition-all duration-300`}
                  loading="eager"
                fetchPriority="high"
                  preload={true} 
              />
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              <Link
               onClick={(e) => handleLinkClick(e, '0')}
                href="#home"
                className={`   font-bold text-base transition-colors relative duration-200 
                  ${isActive(0) 
                    ? 'text-red-600' 
                    : 'text-white hover:text-red-600'
                  }
                  
                `}
              >
                HOME
              </Link>
              
              
              {/* ABOUT - id: 1 */}
              <Link
                href="#about"
                onClick={(e) => handleLinkClick(e, '1')}
                className={`
                  font-bold text-base transition-colors relative duration-200
                  ${isActive(1) 
                    ? 'text-red-600' 
                    : 'text-white hover:text-red-600'
                  }
            
                  
                `}
              >
                ABOUT
              </Link>

             
             
              {/* SERVICES - id: 2 */}
              <Link
                href="#services"
                onClick={(e) => handleLinkClick(e, '2')}
                className={`
                  font-bold text-base transition-colors relative duration-200
                  ${isActive(2) 
                    ? 'text-red-600' 
                    : 'text-white hover:text-red-600'
                  }
                `}
              >
                SERVICES
              </Link>

             
             
             
             
             
               {/* PROCESS */}
                 <Link
              href="#process"
              onClick={(e) => handleLinkClick(e, '3')}
              className={`
                font-bold text-base transition-colors relative duration-200
                ${isActive(3) 
                  ? 'text-red-600' 
                  : 'text-white hover:text-red-600'
                }
              `}
            >
              
              PROCESS
            </Link>

             
             
             
             
             
             
             
             
             
              <Link
                href="#testimonial"
                   onClick={(e) => handleLinkClick(e, '4')}
                className={`
                  font-bold text-base transition-colors relative duration-200
                  ${isActive(4) 
                    ? 'text-red-600' 
                    : 'text-white hover:text-red-600'
                  }
               
                 
                `}
              >
                TESTIMONIAL
              </Link>






              <Link
                href="#portifolio"
                onClick={(e)=> handleLinkClick(e , '5')}
                className={`             
                  font-bold text-base transition-colors relative duration-200
                  ${
                   isActive(5) ? 
                    "text-white"
                    : 'text-white hover:text-red-600'
                
                }  `}
              >
                PORTIFOLIO
              </Link>






                <Link
                href="#pricing"
                onClick={(e)=> handleLinkClick(e , '6')}
                className={`
                font-bold text-base transition-colors relative duration-200
                  ${
                   isActive(6)
                    ?"text-white"
                    : 'text-white hover:text-red-600'
                }`}
              >
                PRICING
              </Link>



                {/* <Link
                href="#team"
                className={`${
                   "text-white"
                } hover:text-red-600 font-bold text-base  transition-colors`}
              >
                TEAM
              </Link> */}


{/* 
                <Link
                href="#news"
                className={`${
                   "text-white"
                } hover:text-red-600 font-bold text-base  transition-colors`}
              >
                NEWS
              </Link> */}




                <Link
                href="#contact"
                onClick={(e)=> handleLinkClick(e , '7')}
                className={`
                font-bold text-base transition-colors relative duration-200
                  ${
                   isActive(7)
                    ?"text-white"
                    : 'text-white hover:text-red-600'
                }`}
                >
                CONTACT
                </Link>


              {/* <button
                className={`${
                  isScrolled
                    ? "bg-blue-600 text-white hover:bg-blue-700"
                    : "bg-white/20 text-white hover:bg-white/30 backdrop-blur-sm"
                } px-5 py-2 rounded-lg transition-colors`}
              >
                Get Started
              </button> */}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`md:hidden p-2 rounded-lg transition-colors ${
                isScrolled
                  ? "text-gray-700 hover:bg-gray-100"
                  : "text-white hover:bg-white/10"
              }`}
              aria-label="Toggle menu"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isOpen ? (
                  <path d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
        
          </div>
        </div>

    
    
    
    
    
    
        {/* Mobile Menu */}
        {isOpen && (
          <div
            className={`md:hidden ${
              isScrolled
                ? "bg-white/95 backdrop-blur-md border-gray-200"
                : "bg-black/80 backdrop-blur-md border-white/10"
            } border-t`}
          >
            <div className="flex flex-col px-4 py-6 space-y-4">
              <Link
                href="#home"
                onClick={handleLinkClick}
                className={`${
                  isScrolled ? "text-gray-700" : "text-white"
                } hover:text-blue-600 font-medium text-lg transition-colors`}
              >
                Home
              </Link>
              <Link
                href="#about"
                onClick={handleLinkClick}
                className={`${
                  isScrolled ? "text-gray-700" : "text-white"
                } hover:text-blue-600 font-medium text-lg transition-colors`}
              >
                About
              </Link>
              <Link
                href="#services"
                onClick={handleLinkClick}
                className={`${
                  isScrolled ? "text-gray-700" : "text-white"
                } hover:text-blue-600 font-medium text-lg transition-colors`}
              >
                Services
              </Link>
              <Link
                href="#contact"
                onClick={handleLinkClick}
                className={`${
                  isScrolled ? "text-gray-700" : "text-white"
                } hover:text-blue-600 font-medium text-lg transition-colors`}
              >
                Contact
              </Link>
              <button
                className={`${
                  isScrolled
                    ? "bg-blue-600 text-white hover:bg-blue-700"
                    : "bg-white/20 text-white hover:bg-white/30"
                } px-5 py-3 rounded-lg transition-colors w-full`}
              >
                Get Started
              </button>
            </div>
          </div>
        )}
     
     
     
     
     
     
     
      </nav>

     
     
          

           
 
     
     
     
     
     
     
     
     
     
     
     
     
     
      {/* Hero Section with Background Image */}
      <section className="relative h-screen overflow-hidden">


    

      
       <AnimatePresence mode="wait">
      
        <motion.div
          key={currentIndex}
          className="absolute inset-0 bg-cover bg-center bg-no-repeat animate-zoom-slow"
          style={{ backgroundImage: `url('${currentSlide.image}')` }}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.1 }}
          transition={{ duration: 0.8 }}
        />
      </AnimatePresence>
      
        {/* Background Image */}
        {/* <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat animate-zoom-slow "
          style={{
            backgroundImage: "url('/ig1.jpeg')",
          }}
        /> */}






        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/40" />

        {/* Hero Content */}
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-white px-4">
          {/* <h1 className="text-5xl md:text-6xl font-bold text-center">
            Welcome to Our Website
          </h1> */}


{/* 
         <p className="text-8xl mt-20  animate-fade-slide-down">
              WITH <span className="font-extrabold rounded ">UNIQUE</span> IDEAS
         </p> */}

     
     
     
     
     
   





     
          {/* Heading with Animation */}
        <AnimatePresence mode="wait">
          <motion.p 
            key={`title-${currentIndex}`}
            className="text-7xl md:text-8xl mt-20 font-bold text-center"
            initial={{ opacity: 0, y: -80 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 80 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
          >
            {currentSlide.title.split(currentSlide.highlight)[0]}
            <span className="font-extrabold bg-gradient-to-r from-red-400 to-purple-400 bg-clip-text text-transparent">
              {currentSlide.highlight}
            </span>
            {currentSlide.title.split(currentSlide.highlight)[1] || ""}
          </motion.p>
        </AnimatePresence>
     
         {/* <motion.p className="text-8xl mt-20"
            initial={{ opacity: 0, y: -80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ 
          duration: 0.8, 
          ease: "easeOut",
          delay: 0.2   
        }}
         >
              WITH <span className="font-extrabold rounded ">UNIQUE</span> IDEAS
         </motion.p>
 */}




          {/* <p className="text-xl md:text-2xl mt-4 text-center max-w-2xl">
            Scroll down to see the navbar change
          </p> */}
     
     
     
          {/* <button className="mt-8 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg text-lg font-semibold transition-colors">
            Get Started
          </button> */}





     {/* ARROWS  */}
        <div className="absolute inset-0 flex items-center justify-between px-4 pointer-events-none">
          {/* Left Arrow */}
          <button
            onClick={prevSlide}
               className="pointer-events-auto bg-black/30 backdrop-blur-sm hover:bg-red-500 text-white rounded-full p-4 transition-all duration-300 hover:scale-110 border border-white/20 ml-4"
          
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
            onClick={nextSlide}
                     className="pointer-events-auto bg-black/30 backdrop-blur-sm hover:bg-red-500 text-white rounded-full p-4 transition-all duration-300 hover:scale-110 border border-white/20 mr-4"
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>





  {/* Button with Animation */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`button-${currentIndex}`}
            className="flex flex-col items-center gap-2 mt-10"
            initial={{ opacity: 0, x: direction === 1 ? -80 : 80 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction === 1 ? 80 : -80 }}
            transition={{ duration: 0.2, ease: "easeOut", delay: 0.4 }}
          >
            <button className="
              group
              bg-transparent     
              rounded-full
              border-2 border-white 
              hover:bg-red-500          
              hover:text-white           
              transition-all 
              duration-300 
              px-10 
              py-2 
              font-bold 
              text-3xl 
              tracking-wider
              flex
              flex-col
              items-center
              gap-2
            ">
              {currentSlide.buttonText}
              <p className="text-white text-base font-medium group-hover:text-white">
                {currentSlide.subtitle} &#62;
              </p>
            </button>
          </motion.div>
        </AnimatePresence>


        {/* <motion.div
        
        className="flex flex-col items-center gap-2 mt-10"
        initial ={{opacity :0 , x: -80}}
        animate={{opacity: 1 , x:0}}
        transition={{
          duration: 0.8,
          ease: "easeOut",
          delay: 2.0,
          stiffness: 100,
          damping: 15

        }}
        
        >

             <button className="
            bg-transparent     
           rounded-full
            border-2
             border-white 
             hover:bg-red-500          
    hover:text-white           
            transition-colors duration-200 px-15 py-5 font-bold text-3xl tracking-wider ">
             
             HAVE A PROJECT?
               <p className="text-white  mx-2 font-medium mt-5
               text-2xl
               
               "> We Can Help &#62;</p>

          </button>
          </motion.div>
          */}
     

     
     


      {/* Navigation Arrows */}
        <div className="absolute bottom-10 left-0 right-0 flex justify-center gap-6">
       

          {/* Slide Indicators */}
          <div className="flex items-center gap-3">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setDirection(index > currentIndex ? 1 : -1);
                  setCurrentIndex(index);
                }}
                className={`transition-all duration-300 rounded-full ${
                  index === currentIndex 
                    ? "w-12 h-3 bg-white" 
                    : "w-3 h-3 bg-white/40 hover:bg-white/60"
                }`}
              />
            ))}
          </div>
 
        </div>
      
     
     
        </div>
     
     
     
     
     
     
     
     
     
     
      </section>


  
  
  
  















 
  
  
  





  
   </div>
  );
}



export default Navbar;