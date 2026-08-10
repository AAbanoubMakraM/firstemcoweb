"use client";



import AnimatedPlayButton from '@/app/components/sub/AnimatedPlayButton';

import { useEffect, useRef, useState } from "react";

import Image from "next/image";


import VideoSkillsDialog from '@/app/components/sub/videoSkills'

import {aboutData} from '@/app/assets'

import Achievements from '@/app/components/sub/achievements'


import { useMotionValue, useTransform, motion, useSpring } from 'framer-motion'



export default function Process(){


  const [windowOffset, setWindowOffset] = useState({ innerWidth: 0, innerHeight: 0 })
  const [mouseMove, setMouseMove] = useState(false)
  const [buttonHover, setButtonHover] = useState(false)
  const x = useMotionValue(0)
  const y = useMotionValue(0)

const [mousePos, setMousePos] = useState({ x: 50, y: 50 })

  const handleMouseMove = (e) => {
  const rect = e.currentTarget.getBoundingClientRect()
  const x = ((e.clientX - rect.left) / rect.width) * 100
  const y = ((e.clientY - rect.top) / rect.height) * 100
  setMousePos({ x, y })
}

//  const handleMouseMove = (e) => {
//     const { clientX, clientY } = e
//     x.set(clientX)
//     y.set(clientY)
//   }

  const handleMouseEnter = () => {
    setWindowOffset({ innerWidth: window.innerWidth, innerHeight: window.innerHeight })
    setMouseMove(true)
  }

  const { innerWidth, innerHeight } = windowOffset

  const xSpring = useSpring(x, { stiffness: 200, damping: 10 })
  const ySpring = useSpring(y, { stiffness: 200, damping: 10 })

  const rotateY = useTransform(xSpring, [0, innerWidth], [-10, 10])
  const rotateX = useTransform(ySpring, [0, innerHeight], [10, -10])






const stats = [
  { value: '256', label: 'Project completed' },
  { value: '860', label: 'Cups consumed' },
  { value: '200', label: 'Satisfied clients' },
  { value: '80', label: 'Expert available' },
];




  

 const [showModal, setShowModal] = useState(false);

  const handleShowModal = () => setShowModal((prev) => !prev);

    const [skills, setSkills] = useState({
    productDevelopment: 0,
    digitalMarketing: 0,
    businessConsulting: 0,

  });




 const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const animationTimerRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        
        if (entry.isIntersecting) {
          // Start animation when visible
          setIsVisible(true);
          startAnimation();
        } else {
          // Reset when not visible
          setIsVisible(false);
          setSkills({
            productDevelopment: 0,
            digitalMarketing: 0,
            businessConsulting: 0
          });
          
          // Clear any running animation
          if (animationTimerRef.current) {
            clearInterval(animationTimerRef.current);
            animationTimerRef.current = null;
          }
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
      if (animationTimerRef.current) {
        clearInterval(animationTimerRef.current);
      }
    };
  }, []);

  const startAnimation = () => {
    // Clear any existing animation
    if (animationTimerRef.current) {
      clearInterval(animationTimerRef.current);
      animationTimerRef.current = null;
    }

    // Reset to 0 first
    setSkills({
      productDevelopment: 0,
      digitalMarketing: 0,
      businessConsulting: 0
    });

    const targetProduct = 80;
    const targetDigital = 90;
    const targetBusinessConsulting = 75;
    const duration = 1500;
    const steps = 30;
    const interval = duration / steps;
    let currentStep = 0;

    animationTimerRef.current = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;
      
      setSkills({
        productDevelopment: Math.min(Math.round(targetProduct * progress), targetProduct),
        digitalMarketing: Math.min(Math.round(targetDigital * progress), targetDigital),
        businessConsulting : Math.min(Math.round(targetBusinessConsulting * progress) , targetBusinessConsulting),
      });

      if (currentStep >= steps) {
        clearInterval(animationTimerRef.current);
        animationTimerRef.current = null;
        setSkills({
          productDevelopment: targetProduct,
          digitalMarketing: targetDigital,
          businessConsulting : targetBusinessConsulting,
        });
      }
    }, interval);
  };

  
  // const sectionRef = useRef(null);
  // const [hasAnimated, setHasAnimated] = useState(false);

  // useEffect(() => {
  //   const observer = new IntersectionObserver(
  //     (entries) => {
  //       const [entry] = entries;
  //       if (entry.isIntersecting && !hasAnimated) {
  //         setHasAnimated(true);
          
  //         // Animate to target values
  //         const targetProduct = 80;
  //         const targetDigital = 90;
  //         const duration = 1500; // 1.5 seconds
  //         const steps = 30;
  //         const interval = duration / steps;
  //         let currentStep = 0;

  //         const timer = setInterval(() => {
  //           currentStep++;
  //           const progress = currentStep / steps;
            
  //           setSkills({
  //             productDevelopment: Math.min(targetProduct * progress, targetProduct),
  //             digitalMarketing: Math.min(targetDigital * progress, targetDigital)
  //           });

  //           if (currentStep >= steps) {
  //             clearInterval(timer);
  //             setSkills({
  //               productDevelopment: targetProduct,
  //               digitalMarketing: targetDigital
  //             });
  //           }
  //         }, interval);

  //         return () => clearInterval(timer);
  //       }
  //     },
  //     { threshold: 0.3 } // Trigger when 30% of section is visible
  //   );

  //   if (sectionRef.current) {
  //     observer.observe(sectionRef.current);
  //   }

  //   return () => {
  //     if (sectionRef.current) {
  //       observer.unobserve(sectionRef.current);
  //     }
  //   };
  // }, [hasAnimated]);




  return(








    <section id="3"  className="bg-white pb-50 ">



          <Image
              src="/process_button_b22311.svg"
              alt="skill"
              width={400}
              height={350}
                className="block px-6"
             />







         
         <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-start ">




             
             
       
             
             
             
             

             
                 {/* <div 
                 
                 className="lg:w-1/2 px-25 py-5">
                         <div className="overflow-hidden ">
                           <Image
                             src="/building.png"
                             alt="About Us"
                             width={700}
                             height={1500}
                             className="object-cover w-full h-400  "
                              style={{ height: '1050px' }}    
                           />
                         </div>
                       </div>
              */}
             

        
        
        
        
        
        
        
        
        
        
        
        
        
        
                <div

      id="home"
      className="lg:w-1/2 px-15 py-5"
      onMouseMove={handleMouseMove}
      // onMouseEnter={handleMouseEnter}
    >
      <div>
        <motion.div
         
          className="flex flex-col items-center justify-center gap-y-3 font-light capitalize"
        >
          <motion.div
            className="flex items-center justify-center"
            style={{
              rotateX: mouseMove ? rotateX : 0,
              rotateY: mouseMove ? rotateY : 0,
              transition: '0.1s',
            }}
          >
            <Image
             src="/building.png"
                             alt="About Us"
                             width={700}
                             height={1500}
                             className="object-cover w-full h-400  "
                              style={{ height: '1050px' }}    
            />
           
          </motion.div>
       
                </motion.div>

      </div>
                </div>
        
        
        
        
        
        
        
        
        
        
        
        
               <div className="lg:w-1/2 space-y-6 py-3 ">
      


          <h1 className="text-sm md:text-2xl font-semibold text-gray-900 uppercase">
            Our Award Winning Methodology
          </h1>





           <h3 className="text-9xl md:text-5xl font-extrabold text-gray-800">
            Our clients work<br/>with us because<br/>we are their<br/><span className='uppercase text-gray-900'>partners, <br/></span>with a process
          </h3>
          
          {/* Description */}
          <p className="text-gray-600 leading-relaxed text-2xl">
            First the thinking. We get the right people in the room so we all understand all project stakeholder requirements. We then plan the actions and assign responsibility before we start.
          </p>



           <p className="text-gray-600 leading-relaxed text-2xl">
             Then we start creating. We sketch and collaborate with you before we start to lock down the final solutions, be they strategic or creative, we are all about the collaboration.
           </p>


           <p className="text-gray-600 leading-relaxed text-2xl">
                Before we produce anything concludes once we have finally produced the work - be it in code, paper, steel or a presentation deck to the CEO. We work the process for you, from pre-brief to production.
          </p>



             {/* Skill Bars */}
          <div  ref={sectionRef} className="space-y-10 pt-4">
           
           
           
            {/* Product Development */}
            <div>
              <div className="flex justify-between items-center mb-1">
                <span className="text-gray-800 font-medium">PRODUCT DEVELOPMENT</span>
                <span className="text-gray-800 font-bold">{Math.round(skills.productDevelopment)}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2.5">
                <div 
                  className="bg-red-600 h-2.5 rounded-full" 
                  style={{ width: `${skills.productDevelopment}%` }}
                ></div>
              </div>
            </div>
            
            {/* Digital Marketing */}
            <div>
              <div className="flex justify-between items-center mb-1">
                <span className="text-gray-800 font-medium">DIGITAL MARKETING</span>
                <span className="text-gray-800 font-bold">{Math.round(skills.digitalMarketing)}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2.5">
                <div 
                  className="bg-red-600 h-2.5 rounded-full" 
                  style={{ width: `${skills.digitalMarketing}%` }}
                ></div>
              </div>
            </div>
        
        
        <div>
              <div className="flex justify-between items-center mb-1">
                <span className="text-gray-800 font-medium">BUSINESS CONSULTING</span>
                <span className="text-gray-800 font-bold">{Math.round(skills.businessConsulting)}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2.5">
                <div 
                  className="bg-red-600 h-2.5 rounded-full" 
                  style={{ width: `${skills.businessConsulting}%` }}
                ></div>
              </div>
            </div>
        
        
        
          </div>
        








             
             
             
             </div>







    
    
    
    
    
    
    
    
    
    
    
         </div>



   <div className="relative w-full py-8">
 
  <Image
    src="/background.png"
    alt="BackGroundSkills"
    width={800}
    height={800}
    className="w-full h-auto"
  />
  
   
  <div className="absolute top-0 left-0 right-0 py-50  flex items-start justify-center flex-col text-white px-20">
  
  
    <div className='flex-row flex gap-40'>

    <h2 className="text-3xl md:text-7xl font-extrabold">Mission is to Protect<br/>your Businesses &<br/>Much More</h2>

     <div >
      <AnimatedPlayButton  onClick={handleShowModal} />


            {showModal && <VideoSkillsDialog handleShowModal={handleShowModal} />}


     </div>





  



    </div>
  
 




 
 
    <div className="py-30  items-start flex-col ">

<           button className="
              absolute
              bg-transparent     
              rounded-full
              border-2 border-white 
              hover:bg-red-500          
              hover:text-white           
              transition-all 
              duration-300 
              px-15 
              py-5 
              font-bold 
              text-3xl 
              tracking-wider
              flex
              flex-col
              items-center
              gap-2
            ">
            
              <p className="text-white text-xl font-medium group-hover:text-white">
                  CHECK OUT PLAN
               </p>
            </button>





          
 
    </div>
   

   

    {/* ///// height */}
    <div className='h-15'></div>




   
   
   <div className='bg-[#fc0000] z-30 w-full h-45 flex-col items-center'>

     <div className="bg-white h-[170px]">

         <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-gray-100">
            
             {stats.map((stat , index) => (
                <div key={stat.label} className="text-center py-10 px-4 text-red-900 group">
                    <div className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">
                 
                 
                   <Achievements key={index} title={stat.label} amount={stat.value}>
                    </Achievements>
                
                
                
                </div>
                <div className="text-xs md:text-lg tracking-widest text-gray-500 uppercase group-hover:text-red-500 transition-colors duration-300 ">
                  {stat.label}
                </div>
                </div>
                
            ) )}



{/* 
    {aboutData.map((item, i) => (
          <Achievements key={i} title={item.title} amount={item.amount}>
            {item.icon}
          </Achievements>
        ))} */}



         </div>



        



       
     </div>

     </div>










   
   
   
   
   </div>



         

     <div className='absolute h-60 w-full flex pt-30 items-center justify-between pl-20 pr-20  bg-white  '>


           <h1 className='font-bold text-black text-4xl md:text-5xl'>
               Do you have any ideas?</h1>

          < button className="
               cursor-pointer
               bg-transparent
              rounded-full
              border-2 border-black
              hover:bg-red-500
              hover:text-white
               transition-all
                duration-300
                px-10
              py-4
              flex
              items-center
              gap-2
      
     
    
      
            ">
            
    <p className="text-black text-sm font-semibold tracking-widest group-hover:text-white">
                  CONTACT US
               </p>
            </button>



    </div>







</div>










        
    </section>



  );


}