




"use client";

import Image from "next/image";
import { motion , useInView  } from "framer-motion";

import { portfolioTitles,  } from '@/app/assets'



import { useEffect , useRef , useState } from "react";


import ArrowRight from "@/app/components/sub/arrowRight"



import PortfoiloModal  from '@/app/components/sub/portfoiloModal';





export default function Portfolio() {


  const [showModal, setShowModal] = useState(false);

  const handleShowModal = () => {
    setShowModal(!showModal);
  };



  return (
    <section  id="5" className="py-0 px-3 bg-white">




             <Image
              src="/portfolio_button_b22311.svg"
              alt="About Us"
              width={400}
              height={350}
                className="block px-6"
             />


      
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 p-13   ">
  <div className="flex flex-col lg:flex-row items-start gap-8 lg:gap-10">


    {portfolioTitles.map((portfolio, index) => (
      <motion.div

        initial={{ y: 200, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        // whileHover={{ scale: 1.03 }}
        // transition={{ duration: 0.4, delay: index * 0.2, scale: { duration: 0.15 } }}
        key={index}
        className="relative flex-1 w-full pb-16 group"
      >
        {/* Image block - only top portion */}
        <div className="relative w-full h-[400px]   overflow-hidden  ">
          <Image
            src={portfolio.image}
            alt={portfolio.title}
            fill
            className="object-cover"
          />

            <div className="absolute inset-0 bg-black/0 transition-all duration-300 group-hover:bg-black/70"></div>

        </div>

        {/* Text box - overlaps bottom of image, sticks out left and below */}
        <div className="absolute left-0 -bottom-2 w-[85%] bg-[#141414] hover:bg-red-400 p-6  cursor-pointer"  onClick={handleShowModal}>
          <span className="text-xs font-semibold tracking-widest text-gray-400 group-hover:text-white duration-150 uppercase group">
            {portfolio.subTitle}
          </span>


          

          <div className="flex items-end justify-between mt-2 gap-4">
            <h1 className="text-2xl lg:text-3xl font-bold text-white leading-tight">
              {portfolio.title}
            </h1>



            <ArrowRight 
              className="w-24 h-5 relative z-10 transform translate-x-15 -translate-y-2 text-white 
            "   
            />





            <button
             
              className="flex items-center justify-center 
              transform -translate-x-15  transition-transform duration-900  group-hover:translate-x-1
              w-10 h-10 rounded-full bg-red-500 group-hover:bg-red-600  shrink-0 group"
              aria-label={`View ${portfolio.title}`}
            >

            </button>
          
          {showModal && (
                  <PortfoiloModal handleShowModal={handleShowModal} />
                )}
          
          
          
          
          </div>
        </div>
      </motion.div>
    ))}
  </div>
</div>




 

    





    </section>
  );
}



























 