
'use client';
import Image from 'next/image';

import { MdEmail, MdPublic, MdAccessTime } from 'react-icons/md';




export default function Contact() {



const features = [
    {
      icon: MdEmail,  
      title: "LET'S TALK",
      iconColor: "#ff6f08",
      bgColor: "#ffc9a2",
          description: ["Phone: 0123456789", "Email: info@emco-eg.com"],
    },
    {
      icon: MdPublic, 
      title: "VISITING HERE",
      iconColor: "#3b82f6",
     
      bgColor: "#cee0fd",
     
            description: ["16 Gabr abn hayaan , Nasr City"],

   
      },
    {
      icon: MdAccessTime,  
      title: "TIMING",
        iconColor: "#0dff29", 
     bgColor: "#c3ffca",
    
             description: ["Sun - Thu: 9 am to 5 pm",],
     
      },
  ];















  return (
    <section id="7" className="  bg-white  ">
      
      
      <div>
           <Image
              src="/contact_button_b22311.svg"
              alt="skill"
              width={400}
              height={350}
                className="block px-6"
             />



        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-start ">




             
             
             
             
             
             
             

             
                 <div className="lg:w-1/2 px-15 py-5">
                         <div 
                         
                           className="overflow-hidden "
                         
                         >
                           <Image
                             src="/building2.png"
                             alt="About Us"
                             width={500}
                             height={1000}
                             className="object-cover w-110 h-auto  "
                              style={{ height: 'auto' }}    
                           />
                         </div>
                       </div>
             
             

        
        
        
        
        
        
        
        
        
        
        
        
        
               <div className="lg:w-1/2 space-y-6 py-5 ">
      


          




           <h3 className=" text-5xl font-extrabold text-black">
          Let’s start Working
          </h3>
          
          {/* Description */}
          <p className="text-gray-600 leading-normal text-2xl">
           Because they are hard, because that goal will serve to organize and measure the best of our energies and skills, because that challenge is one that we are willing to accept one we are.
          </p>


        {/* Contact Form with clean text fields */}
       <div className="max-w-2xl mx-auto">
        <form className="space-y-5">
          {/* NAME with icon */}
          <div className="flex items-center border-b border-gray-300 focus-within:border-black transition-colors">
            <input
              type="text"
              placeholder="NAME"
        className="w-full py-4 text-xl font-light outline-none bg-transparent placeholder-gray-600 text-black"
            />
                   
             <span className="text-gray-600 text-xl pr-3">👤</span>

          </div>

          {/* EMAIL with icon */}
          <div className="flex items-center border-b border-gray-300 focus-within:border-black transition-colors">
            <input
              type="email"
              placeholder="EMAIL"
        className="w-full py-4 text-xl font-light outline-none bg-transparent placeholder-gray-600 text-black"
            />
        
                    <span className="text-gray-600 text-xl pr-3">✉</span>

        
          </div>

          {/* MESSAGE with icon */}
          <div className="flex items-start border-b border-gray-300 focus-within:border-black transition-colors">
            <textarea
              placeholder="MESSAGE"
              rows={3}
        className="w-full py-4 text-xl font-light outline-none bg-transparent placeholder-gray-600 text-black"
            />
        
                    <span className="text-gray-600 text-xl pr-3 pt-4">✏</span>

        
        
          </div>

          <button
            type="submit"
            className="mt-6 px-10 py-3 bg-black text-white text-lg hover:bg-transparent border-white border transition-colors"
          >
            SEND
          </button>
        </form>
      </div>







             
             
             
             </div>







    
    
    
    
    
    
    
    
    
    
    
         </div>












        {/* Features Grid */}
        <div   className="grid grid-cols-1 md:grid-cols-3 ">
         
         
         
      
       
       
       {features.map((feature, index) => {
        
        
        const Icon = feature.icon;


        return (
   
   
   <div  key={index} className="bg-transparent  p-20   group relative ">
    
    
    
   <div className="flex items-center gap-8 mb-6">
  {/* Icon Container */}
  <div className="relative w-20 h-20 flex-shrink-0">
    <div className="absolute inset-0 flex items-center justify-center">
      <Icon 
        className="w-13 h-13 absolute group-hover:text-white transition-colors duration-300 z-10" 
        style={{ color: feature.iconColor }}
      />
    </div>
    
    <div 
      style={{ backgroundColor: feature.bgColor }} 
      className="absolute inset-0 w-20 h-20 rounded-full transition-all duration-500 ease-out group-hover:translate-x-0 group-hover:translate-y-0 translate-x-5 -translate-y-5 "
    />
  </div>
  


   <div className='flex flex-col'>


 {/* Title */}
  <h3 
    style={{ color: feature.iconColor }} 
    className="text-2xl font-bold transition-colors duration-300"
  >
    {feature.title}
  </h3>



      {/* Description */}
      <p className="text-gray-400 leading-relaxed py-4 ">
        {feature.description.map((line,index)=>(
          <span key={index}>
            {line}
            {index < feature.description.length - 1 && <br />}

          </span>
        ))}
      </p>


   </div>


 










</div>









    





 


 

   





</div>
  );
})}
       
       
        </div>
      
      
      
      
      






         
         
          <div className='w-6xl h-60 bg-transparent absolute transform -translate-y-20 translate-x-20  overflow-hidden '>


               <div className='absolute inset-0'>
 


               <Image
              src="/bars.png"
              alt="subscribe"
                 fill
                className="object-cover"
                
               />

               </div>














          <div className='flex flex-row items-center justify-around p-10'>




            
              <div className="relative z-10  font-extrabold text-[#141414] text-5xl leading-relaxed">
            Subscribe To Get<br/>Information
             </div>





            <div className='flex flex-col'>


  <div className="relative z-10 flex items-center border-b border-gray-300 focus-within:border-black transition-colors">
            <input
              type="email"
              placeholder="EMAIL"
        className="w-full py-4 text-xl font-light outline-none bg-transparent placeholder-gray-600 text-black"
            />
        
                    <span className="text-gray-600 text-xl pr-3">✉</span>

        
          </div>

          
          
          
          <div className="relative z-10  text-white text-1xl  font-light leading-relaxed">
            Trusted by 200+ Clients
             </div>



            </div>



              


          </div>







 

             

          </div>









         <div className='w-full h-180 bg-[#141414]'>



               
         <div className="max-w-6xl mx-auto pt-65">

            <div className="text-center mb-8">
          <a 
            href="mailto:hi@azota.com" 
            className="underline  text-3xl md:text-5xl font-light tracking-wide hover:text-gray-300 transition-colors"
          >
            info@emco-eg.com
          </a>
        </div>


        
<div className="flex flex-col items-center">
   <div className="w-0.5 h-30 bg-white"></div>
  
   <div className="w-200 h-0.5 bg-white"></div>
</div>





         <div className="flex justify-center items-center gap-6 mb-8 p-15">


  <a href="#" className="w-15 h-15 rounded-full bg-transparent border-white border hover:bg-gray-700 transition-colors flex items-center justify-center text-2xl text-white hover:text-white">
    f
  </a>
  <a href="#" className="w-15 h-15 rounded-full bg-transparent border-white border hover:bg-gray-700 transition-colors flex items-center justify-center text-2xl text-white">
    🐦
  </a>
  <a href="#" className="w-15 h-15 rounded-full bg-transparent border-white border hover:bg-gray-700 transition-colors flex items-center justify-center text-2xl text-white">
    📷
  </a>
  <a href="#" className="w-15 h-15 rounded-full bg-transparent border-white border hover:bg-gray-700 transition-colors flex items-center justify-center text-2xl text-white">
    📊
  </a>
  <a href="#" className="w-15 h-15 rounded-full bg-transparent border-white border hover:bg-gray-700 transition-colors flex items-center justify-center text-2xl text-white">
    in
  </a>
  <a href="#" className="w-15 h-15 rounded-full bg-transparent border-white border hover:bg-gray-700 transition-colors flex items-center justify-center text-2xl text-white">
    Bé
  </a>
  <a href="#" className="w-15 h-15 rounded-full bg-transparent border-white border hover:bg-gray-700 transition-colors flex items-center justify-center text-2xl text-white">
    🌐
  </a>
        </div>





        {/*  copyright */}
        <div className="text-center text-gray-400 text-sm">
          © 2026 EMCO by XABANOUB
        </div>


        
         </div>







         </div>








        </div>
      
       
      
      
      
      
      
{/*       
      <div className="max-w-7xl mx-auto">





       




        <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
          Contact Us
        </h2>
        <div className="max-w-2xl mx-auto bg-white dark:bg-gray-900 p-8 rounded-xl shadow-lg">
          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Name
              </label>
              <input
                type="text"
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-transparent border-white border"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Email
              </label>
              <input
                type="email"
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-transparent border-white border"
                placeholder="your@email.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Message
              </label>
              <textarea
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-transparent border-white border"
                placeholder="Your message..."
              />
            </div>
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Send Message
            </button>
          </form>
        </div>
      </div> */}












    </section>
  );
}