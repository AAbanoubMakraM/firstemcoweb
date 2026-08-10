"use client";

import { Feature, motion } from "framer-motion";
import Image from "next/image";

import MoreService from '@/app/components/sub/moreService';


import { useState } from "react";







import { 
  FaLaptopCode,      
  FaLightbulb,         
  FaChartLine,
  
  FaBullhorn,
  FaPalette,
  FaShareAlt,
  FaUsers,

} from "react-icons/fa";


const services = [
  { icon: "🚀", title: "Web Development", description: "Building modern web applications." },
  { icon: "🎨", title: "UI/UX Design", description: "Creating beautiful user interfaces." },
  { icon: "📱", title: "Mobile Apps", description: "Developing cross-platform mobile apps." },
  { icon: "☁️", title: "Cloud Solutions", description: "Scalable cloud infrastructure." },
];






export default function Services() {


  const [isDialogOpen, setIsDialogOpen] = useState(false);


 const [showModal, setShowModal] = useState(false);

  const handleShowModal = () => {
    setShowModal(!showModal);
  };


const features = [
    {
      icon: FaBullhorn,  
      title: "Offline Marketing",
      iconColor: "#ff6f08",
      bgColor: "#ffc9a2",
      description:
        "Billboards ( Outdoor AD’s)\nRoadshow(Bus & truck)\nRoadshow(Bus & truck)\nMarketing campaigns\nProduct awareness campaigns\nSampling campaigns\nAuxiliary sales\nMerchandising\nConference organization\nEvent Management\nGivaways",  
  
      },
    {
      icon: FaPalette, 
      title: "Branding",
      iconColor: "#3b82f6",
     
      bgColor: "#cee0fd",
      description:
        "Naming\nVisual Identity\nLiteral Identity\nSlogans\nBrand Language + Tone of voice\nBrand Management\nBrand control system\nPackging\nAnnual Reports\nPrint Design + Brochures",
   
      },
    {
      icon: FaUsers,  
      title: "Communications",
        iconColor: "#0dff29", 
     bgColor: "#c3ffca",
      description:
        "Motion Graphics\nUX & UI]\nWeb + Digital Design\nSocial media marketing\nApps",
     
      },
  ];










  return (
    <section  className="py-0 px-3 bg-[#141414]">
      <div className="max-w-7xl mx-auto">
      


        <Image 
         src="/services.svg"
              alt="Services"
              width={400}
              height={350}
                className="block px-6"
        />
      




 <section className=" bg-[#141414]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
        {/* Section Header */}
        {/* <div className="text-center mb-16">
          <h3 className="text-blue-600 font-semibold text-lg tracking-wider uppercase mb-2">
            FEATURES
          </h3>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900">
            Why Choose Us
          </h2>
          <p className="text-gray-600 text-lg mt-4 max-w-2xl mx-auto">
            We provide the best solutions for your business needs
          </p>
        </div> */}

 


        {/* Features Grid */}
        <div   className="grid grid-cols-1 md:grid-cols-3 gap-8">
         
         
         
      
       
       
       {features.map((feature, index) => {
        
        
        const Icon = feature.icon;


        return (
   
   
   <div  key={index} className="h-full flex flex-col mt-auto  bg-[#201f1e] rounded-2xl p-15 hover:shadow-2xl transition-all duration-300 group relative ">
    
    
    
      <div className="relative w-30 h-30 mb-6 py-5">
   
        <div className="absolute inset-0 flex items-center justify-center">
          <Icon className="w-20 h-20  absolute  group-hover:text-white transition-colors duration-300  z-10"  style={{ color: feature.iconColor }}/>
        </div>
        

        <div style={{backgroundColor : feature.bgColor}} className="absolute inset-0 w-30 h-30   rounded-full transition-all duration-500 ease-out group-hover:translate-x-0 group-hover:translate-y-0 translate-x-9 -translate-y-10">
        </div>
      </div>









      {/* Title */}
      <h3 style={{color: feature.bgColor}}  className="text-3xl font-extrabold transition-colors duration-300">
        {feature.title}
      </h3>

      {/* Description */}
      <p className="text-gray-400 leading-relaxed py-4 whitespace-pre-line">
        {feature.description}
      </p>








<div className="  flex items-center gap-4 relative py-4 group mt-auto "  onClick={handleShowModal}>


   


        <span className="text-white text-xl font-bold block translate-x-12 ">MORE</span>


   <div className="
   absolute
   w-10 h-10 
   rounded-full  group-hover:w-32  
    group-hover:z-10 transition-all duration-300 bg-transparent border-2 flex items-center justify-center text-white font-bold text-xl">
  </div> 
      
      




  










</div>




{/*  i have put the model here */}


 

 
{showModal && (
        <MoreService handleShowModal={handleShowModal} />
      )}


 

   





</div>
  );
})}
       
       
        </div>
      
      
      
      
      
      
      
      
      
      </div>
    </section>









      </div>
    </section>
  );
}











// export default function Services() {
//   return (
//     <section id="services" className="py-20 px-4">
//       <div className="max-w-7xl mx-auto">
//         <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
//           Our Services
//         </h2>
//         <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
//           {services.map((service, index) => (
//             <motion.div
//               key={index}
//               initial={{ opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ delay: index * 0.1 }}
//               className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow"
//             >
//               <div className="text-4xl mb-4">{service.icon}</div>
//               <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
//                 {service.title}
//               </h3>
//               <p className="text-gray-600 dark:text-gray-400">{service.description}</p>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }