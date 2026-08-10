"use client"



import Image from "next/image"

import { useMotionValue } from "framer-motion"

import { motion } from "framer-motion"
import { useState, useEffect } from 'react';


export default function TestPage() {


   const images = [
    '/ig1.jpeg',
    '/im2.jpg', 
  '/im3.jpg', 
    '/im4.jpg', 
      '/im5.jpg', 
  ];

    const x = useMotionValue(0)
    const y = useMotionValue(0)


    const handleMouse = e => {

        const { clientX , clientY} = e

        

    }


    const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);




return (

   <div  className="h-screen grid place-items-center ">
   
   
 
       
       
       <div className="absolute inset-0 bg-black/50"></div>


    {/* LEFT ARROW BUTTON */}
      <button
        onClick={() => setCurrentIndex((prev) => (prev - 1 + images.length) % images.length)}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 
          bg-white/10 hover:bg-white/30 
          backdrop-blur-sm
          text-white text-3xl sm:text-4xl 
          w-12 h-12 sm:w-14 sm:h-14 
          rounded-full 
          flex items-center justify-center
          transition-all duration-300
          hover:scale-110
          border border-white/20"
        aria-label="Previous slide"
      >
        ‹
      </button>

      {/* RIGHT ARROW BUTTON */}
      <button
        onClick={() => setCurrentIndex((prev) => (prev + 1) % images.length)}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 
          bg-white/10 hover:bg-white/30 
          backdrop-blur-sm
          text-white text-3xl sm:text-4xl 
          w-12 h-12 sm:w-14 sm:h-14 
          rounded-full 
          flex items-center justify-center
          transition-all duration-300
          hover:scale-110
          border border-white/20"
        aria-label="Next slide"
      >
        ›
      </button>


   <div className="relative w-full h-screen overflow-hidden">
      {images.map((image, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-transform duration-1000 ease-in-out ${
            index === currentIndex ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <Image
            src={image}
            alt={`Slide ${index + 1}`}
            fill
            className="object-cover"
          />
        </div>
      ))}
      
      {/* Navigation Dots */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2 z-10">
        {images.map((_, index) => (
          <button
            key={index}
            className={`w-3 h-3 rounded-full transition-all ${
              index === currentIndex ? 'bg-white w-8' : 'bg-white/50'
            }`}
            onClick={() => setCurrentIndex(index)}
          />
        ))}
      </div>
    </div>



{/* 
       <Image
       src="/im4.jpg"
        alt="Hero Image"
      fill
      className="object-cover"
      priority
       
       
       /> */}



  <div className="absolute inset-0 flex flex-col items-center justify-center text-white px-4">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl sm:text-5xl lg:text-6xl font-bold text-center"
        >
        EMCO
        </motion.h1>
        
        
        {/* <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-lg sm:text-xl lg:text-2xl text-center max-w-2xl mt-4 text-gray-200"
        >
          We help brands grow with innovative marketing solutions
        </motion.p> */}









        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-8 flex gap-4"
        >



<div className="text-center">
  <button className="bg-transparent 
    text-white-600 
    rounded-full
    px-20 
    py-10 
    border-2
    border-white-600
    hover:bg-white-600
    hover:text-white
    transition-all
    duration-200">
    HAVE A PROJECT?
     <p className="text-white-600 
     mt-4 text-sm">
    We can help
  </p>
  </button>
 
</div>

          {/* <a
            href="#products"
            className="px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            Get Started
          </a> */}
          {/* <a
            href="#about"
            className="px-8 py-3 bg-white/20 backdrop-blur-sm text-white rounded-lg font-semibold hover:bg-white/30 transition-colors"
          >
            Learn More
          </a> */}
        </motion.div>
 




     {/* <Image
     
     src={'/MediumScaleLogo.svg'}

     width={400}

     height={400}
     
     alt="Person Image"
     className="h-auto w-[160px]"
     
     /> */}
     


   
   </div>


</div>

)

    
}


// import Image from "next/image"

// import { useMotionValue } from "framer-motion"

// import { motion } from "framer-motion"


// export default function TestPage() {


//     const x = useMotionValue(0)
//     const y = useMotionValue(0)


//     const handleMouse = e => {

//         const { clientX , clientY} = e

        

//     }





// return (

//    <div  className="h-screen grid place-items-center">
   
   

//        <video
//         autoPlay
//         muted
//         loop
//         playsInline
//         className="absolute top-0 left-0 w-full h-full object-cover"
//       >

//          <source src="/hero.mp4" type="video/mp4" />
//         {/* <source src="/videos/hero-video.webm" type="video/webm" /> */}
//         Your browser does not support the video tag.
      
//       </video>

       
       
//        <div className="absolute inset-0 bg-black/50"></div>



//   <div className="absolute inset-0 flex flex-col items-center justify-center text-white px-4">
//         <motion.h1
//           initial={{ opacity: 0, y: 30 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8 }}
//           className="text-4xl sm:text-5xl lg:text-6xl font-bold text-center"
//         >
//           Welcome to EMCO
//         </motion.h1>
        
        
//         <motion.p
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.3, duration: 0.8 }}
//           className="text-lg sm:text-xl lg:text-2xl text-center max-w-2xl mt-4 text-gray-200"
//         >
//           We help brands grow with innovative marketing solutions
//         </motion.p>

//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.6, duration: 0.8 }}
//           className="mt-8 flex gap-4"
//         >
//           <a
//             href="#products"
//             className="px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
//           >
//             Get Started
//           </a>
//           <a
//             href="#about"
//             className="px-8 py-3 bg-white/20 backdrop-blur-sm text-white rounded-lg font-semibold hover:bg-white/30 transition-colors"
//           >
//             Learn More
//           </a>
//         </motion.div>
 




//      {/* <Image
     
//      src={'/MediumScaleLogo.svg'}

//      width={400}

//      height={400}
     
//      alt="Person Image"
//      className="h-auto w-[160px]"
     
//      /> */}
     


   
//    </div>


// </div>

// )

    
// }