"use client";

import { motion } from "framer-motion";
import { useState, useRef, useEffect } from 'react'


import Image from "next/image";

import NavBar from "@/app/components/nav"

import Hero from "@/app/components/Hero";

import About from "@/app/components/About";
import Services from "@/app/components/Services";

import Contact from "@/app/components/Contact";
import Footer from "@/app/components/Footer";
import Experience from "@/app/components/Experience"
import Review from "@/app/components/Reviews"

import TestPage from"@/app/components/testPage"

import Process from "@/app/components/Process"

import Testimonial from "@/app/components/Testimonial"

import Portofilio from "@/app/components/portfoilo" 
import Pircing from "@/app/components/Pricing"

export default function Home() {

     const [id, setId] = useState(0)
   const compsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {


    if (!compsRef.current) return;
    if (!compsRef.current.children) return;
    if (compsRef.current.children.length === 0) return;


    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setId(Number(entry.target.id))
          }
        })
      },
      { 
        threshold: 0.3,
        rootMargin: '-80px 0px 0px 0px'
      }
    )

    const compsArr = Array.from(compsRef.current.children)
    compsArr.forEach((comp) => {
      observer.observe(comp)
    })

    
 
    return () => {
      observer.disconnect()
    }



    
  }, [])




   return (


//   <div className="h-screen justify-around "><Hero/></div>



   <main
   className="min-h-screen
    bg-transparent "
   >

        <section className="h-screen relative">
        {/* Background image or gradient */}
        <div className="absolute inset-0 bg-transparent" />
        <div className="relative z-10">
          <NavBar  id={id} />
 

       <div ref={compsRef}>
    
    
    
                <section id="0" className="h-0 w-0 overflow-hidden"></section>


 



    <section id="1">
      <About />
    </section>
    
   
   
   
   
   
    <section id="2">
      <Services />
    </section>
    





    <section id="3">
     <Process />
    </section>

 
 
 





      <section id="4">
       <Testimonial />
      </section>
  
 





 
    <section id="5">
      <Portofilio/>
    </section>






    <section id="6">
     <Pircing/>
    </section>
 







    <section id="7">
      <Contact /> 
    </section>
 

  


  





       
         </div>



      


        </div>
      </section>
      
   

     {/* <Hero/> */}

     


{/*

   

      <Experience/>

      <Review/>

 



      <Footer /> */}
      
   

   </main>


   )



}







 



// export default function EmcoMainWeb() {

//   return (

//   <main className="min-h-screen bg-[#f5f5f5]">

//   <nav  className="broder-b  border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-white backdrop-blur-sm sticky top-0 z-50">

//   <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="flex justify-between items-center h-25">
      
      
//             <div className="flex items-center gap-4">


//                 <Image
//                 alt="logo"
//                 width={200}
//                 height={100}
//                 src={'/MediumScaleLogo.svg'}
                
//                 /> 

//               {/* <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
//                 EMCO
//               </span>
//               <span className="text-gray-400 text-sm hidden sm:inline">egyptian maeketing company</span> */}
//             </div>
//             <div className="flex items-center gap-4">
//               <button className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white px-3 py-2 rounded-lg text-sm font-medium transition-colors">
//                 Products
//               </button>
//               <button className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white px-3 py-2 rounded-lg text-sm font-medium transition-colors">
//                 About
//               </button>
//               <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
//                 Get Started
//               </button>
//             </div>
//           </div>
//         </div>


//   </nav>



//   </main>


//    )


// }