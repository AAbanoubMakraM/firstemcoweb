




"use client";



import Image from "next/image";
import { motion , useInView  } from "framer-motion";


import { useEffect , useRef , useState } from "react";
import { useMotionValue, useTransform, useSpring } from 'framer-motion'
 






export default function About() {



  

   const [clipPath , setClipPath] = useState("inset(0% 100% 0% 0%)");
     const [hasRevealed, setHasRevealed] = useState(false);

   const imageRef = useRef(null);


    useEffect(() => {
    const handleScroll = () => {

      if (hasRevealed) return;

      const element = imageRef.current;
      if (!element) return;

      const rect = element.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      const visibleRatio = Math.min(1, Math.max(0, 
        1 - (rect.top / windowHeight * 0.11)
      ));
      
    
      const reveal = 100 - (visibleRatio * 100);
      setClipPath(`inset(0% ${reveal}% 0% 0%)`);

         if (visibleRatio >= 1) {
        setHasRevealed(true);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);






  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

 const features = [
  {
    icon: "/one.png",
    title: "Business Management Excellence",
    description:
      "EMCO has come a long way since its inception, striving to improve business management beyond the ordinary and living up to the highest standards. Clients from a wide range of industries rely on our solutions.",
  },
  {
    icon: "/two.png",
    title: "Innovative Marketing Solutions",
    description:
      "We specialize in delivering innovative advertising and marketing solutions using state-of-the-art networking and communication technologies to enhance the productivity of our clients' processes.",
  },
  {
    icon: "/three.png",
    title: "Boost Visibility & Profitability",
    description:
      "Our solutions boost your visibility in the market and augment the overall profitability of your businesses, making a significant impact on the management of your operations.",
  },
];












  const [windowOffset, setWindowOffset] = useState({ innerWidth: 0, innerHeight: 0 })
  const [mouseMove, setMouseMove] = useState(false)
  const [buttonHover, setButtonHover] = useState(false)
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const handleMouseMove = (e) => {
    const { clientX, clientY } = e
    x.set(clientX)
    y.set(clientY)
  }

  const handleMouseEnter = () => {
    setWindowOffset({ innerWidth: window.innerWidth, innerHeight: window.innerHeight })
    setMouseMove(true)
  }

  const { innerWidth, innerHeight } = windowOffset

  const xSpring = useSpring(x, { stiffness: 100, damping: 10 })
  const ySpring = useSpring(y, { stiffness: 100, damping: 10 })

  const rotateY = useTransform(xSpring, [0, innerWidth], [-30, 30])
  const rotateX = useTransform(ySpring, [0, innerHeight], [10, -50])




  return (
    <section className="py-0 px-3 bg-white">



             <Image
              src="/about.svg"
              alt="About Us"
              width={400}
              height={350}
                className="block px-6"
             />


      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
      

          {/* Left Side - Content */}
          <div className="lg:w-1/2">
          

            {/* Main Heading */}
            <h2 className="py-12  text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-6">
              Ultimate Experiences with story, emotion and purpose
             
            </h2>

           

            {/* Buttons */}
            {/* <div className="flex flex-wrap gap-4">
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-300">
                Read More
              </button>
              <button className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-300">
                Contact Us
              </button>
            </div> */}
          </div>



             {/* Right Side - Content */}
          <div className="lg:w-1/2">
            
            {/* Description */}
            <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-8">
             Since its foundation in the year 1993, EMCO, a marketing and advertising provider, has been working together with its clients to meet the challenges of the fast-evolving world of marketing and advertising. We help our clients’ enterprises to function more efficiently and effectively by giving them better control over the entire spectrum of their operations through our innovative business and marketing designed to meet their needs in an evolving marketplace.
            </p>
 
          </div>

        
        
        
        
        
        </div>
      </div>






      <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">




          <div className="lg:w-[calc(50%-10px)] px-15">
            <div 
              ref={imageRef}
              className="overflow-hidden rounded-lg"
              style={{
                clipPath: clipPath,
                transition: "clip-path 0.1s ease-out"
              }}
            >
              <Image
                src="/im4.jpg"
                alt="About Us"
                width={700}
                height={500}
                className="object-cover w-full h-full  "
                 style={{ height: 'auto' }}    
              />
            </div>
          </div>





            
            
            
            
            
            
            
               <section className="py-20 bg-white">
                 <div className="flex flex-col max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">         
             
              {/* <div className="text-6xl text-blue-600 mb-4">"</div> */}


               <p className="text-2xl font-google-sans  md:text-9xl lg:text-4xl font-light text-gray-800 leading-relaxed mb-8">
             <span  className="text-6xl text-red-600 mb-4" >"</span> <span className="text-red-600 ">Our mission</span> is to produce<br/>the highest quality work for<br/>every clients, 
              on every project<br/>with full of energy we have   <span  className="text-6xl text-red-600 mb-4" >"</span> 
            </p>


               <div className=" items-center">
              <h4 className="text-2xl font-bold text-gray-900">
                Nader Azab
              </h4>
              <p className="text-lg text-red-600 font-semibold font-google-sans">
                DIRECTOR
              </p>
            </div>
 
 


            </div>
           </section>









       














        </div>



           

  <section className=" bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
        <div ref={ref} className="grid grid-cols-1 md:grid-cols-3 gap-15">
          {features.map((feature, index) => (
          
          
          
          <motion.div
              key={index}
              className="bg-white   p-8  "
              // initial={{ opacity: 0, y: 30 }}
              // animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              // transition={{ duration: 0.6, delay: index * 0.2 }}
              // whileHover={{ y: -8 }}
            >
              {/* Icon */}
              {/* <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6"> */}
                <Image
                  src={feature.icon}
                  alt={feature.title}
                  width={50}
                  height={200}
                  className="w-40 h-45"
                />
              {/* </div> */}

              {/* Title */}
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>









    </section>
  );
}


































// "use client";

// import Image from "next/image";
// import { motion } from "framer-motion";






// export default function About() {
//   return (
//     <section className="   bg-white  ">
 



//   <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20"></div>
    
//           <div >
//             <Image
//               src="/about.svg"
//               alt="About Us"
//               width={400}
//               height={350}
//                 className="block"
//              />
//           </div>



   


//      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
//           {/* Left Side - Image */}
//           <div className="lg:w-1/2">
//             <div className="relative">
//               <Image
//                 src="/about-image.jpg" // Replace with your image
//                 alt="About Us"
//                 width={600}
//                 height={500}
//                 className="rounded-lg object-cover w-full h-[400px] lg:h-[500px]"
//               />
//               {/* Optional: Decorative element */}
//               <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-blue-600 rounded-lg -z-10"></div>
//               <div className="absolute -top-4 -right-4 w-24 h-24 bg-blue-200 rounded-lg -z-10"></div>
//             </div>
//           </div>

//           {/* Right Side - Content */}
//           <div className="lg:w-1/2">
//             {/* Small Heading */}
//             <h3 className="text-blue-600 font-semibold text-lg mb-2 tracking-wider uppercase">
//               ABOUT
//             </h3>

//             {/* Main Heading */}
//             <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-6">
//               Ultimate Experiences with <br />
//               <span className="text-blue-600">story, emotion and purpose</span>
//             </h2>

//             {/* Description */}
//             <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-8">
//               Commodo, hendrerit tellus gravida ultrices tortor augue
//               malesuada. Sit tempus laoreet suspendisse ullamcorper viverra
//               tellus, ac. Dui sit sem enim in sed malesuada velit, lorem massa.
//               Purus mattis vel sit interdum sollicitudin. Ut integer fringilla
//               commodo turpis nisl. Ante ut volutpat sapien, nisi viverra eu
//               nisl. Fringilla id accumsan nisl eu non, placerat malesuada.
//             </p>

//             {/* Buttons */}
//             <div className="flex flex-wrap gap-4">
//               <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-300">
//                 Read More
//               </button>
//               <button className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-300">
//                 Contact Us
//               </button>
//             </div>
//           </div>

//         </div>
//       </div>


//       </div>
 

 
 
//     </section>

    
//   );
// }







































// export default function About() {
//   return (
//     <section className="py-20 bg-white">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex flex-col lg:flex-row-reverse items-center gap-12 lg:gap-20">
//           {/* Image - Now on the right */}
//           <div className="lg:w-1/2">
//             <Image
//               src="/about-image.jpg"
//               alt="About Us"
//               width={600}
//               height={500}
//               className="rounded-lg"
//             />
//           </div>
          
//           {/* Content - Now on the left */}
//           <div className="lg:w-1/2">
//             <h3 className="text-blue-600 font-semibold text-lg mb-2 tracking-wider uppercase">
//               ABOUT
//             </h3>
//             <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-6">
//               Ultimate Experiences with <br />
//               <span className="text-blue-600">story, emotion and purpose</span>
//             </h2>
//             <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-8">
//               {/* Your text */}
//             </p>
//             <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors">
//               Read More
//             </button>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }






// export default function About() {
//   return (
//     <section className="py-20 relative">
//       {/* Background with overlay */}
//       <div className="absolute inset-0 bg-cover bg-center bg-fixed" 
//            style={{ backgroundImage: "url('/about-bg.jpg')" }}>
//       </div>
//       <div className="absolute inset-0 bg-white/90"></div>
      
//       <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Content */}
//         <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
//           {/* Left side - Image */}
//           <div className="lg:w-1/2">
//             <Image
//               src="/about-image.jpg"
//               alt="About Us"
//               width={600}
//               height={500}
//               className="rounded-lg shadow-2xl"
//             />
//           </div>
          
//           {/* Right side - Content */}
//           <div className="lg:w-1/2">
//             <h3 className="text-blue-600 font-semibold text-lg mb-2 tracking-wider uppercase">
//               ABOUT
//             </h3>
//             <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-6">
//               Ultimate Experiences with <br />
//               <span className="text-blue-600">story, emotion and purpose</span>
//             </h2>
//             <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-8">
//               {/* Your text here */}
//             </p>
//             <div className="flex flex-wrap gap-4">
//               <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors">
//                 Read More
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }
















// export default function About() {
//   return (
//     <section className="py-20 bg-white">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
//           {/* Left Side - Image */}
//           <div className="lg:w-1/2">
//             <div className="relative">
//               <Image
//                 src="/about-image.jpg" // Replace with your image
//                 alt="About Us"
//                 width={600}
//                 height={500}
//                 className="rounded-lg object-cover w-full h-[400px] lg:h-[500px]"
//               />
//               {/* Optional: Decorative element */}
//               <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-blue-600 rounded-lg -z-10"></div>
//               <div className="absolute -top-4 -right-4 w-24 h-24 bg-blue-200 rounded-lg -z-10"></div>
//             </div>
//           </div>

//           {/* Right Side - Content */}
//           <div className="lg:w-1/2">
//             {/* Small Heading */}
//             <h3 className="text-blue-600 font-semibold text-lg mb-2 tracking-wider uppercase">
//               ABOUT
//             </h3>

//             {/* Main Heading */}
//             <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-6">
//               Ultimate Experiences with <br />
//               <span className="text-blue-600">story, emotion and purpose</span>
//             </h2>

//             {/* Description */}
//             <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-8">
//               Commodo, hendrerit tellus gravida ultrices tortor augue
//               malesuada. Sit tempus laoreet suspendisse ullamcorper viverra
//               tellus, ac. Dui sit sem enim in sed malesuada velit, lorem massa.
//               Purus mattis vel sit interdum sollicitudin. Ut integer fringilla
//               commodo turpis nisl. Ante ut volutpat sapien, nisi viverra eu
//               nisl. Fringilla id accumsan nisl eu non, placerat malesuada.
//             </p>

//             {/* Buttons */}
//             <div className="flex flex-wrap gap-4">
//               <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-300">
//                 Read More
//               </button>
//               <button className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-300">
//                 Contact Us
//               </button>
//             </div>
//           </div>

//         </div>
//       </div>
//     </section>
//   );
// }

// "use client";



// import Achievements from '@/app/components/achievements'
// import { aboutData } from '@/app/assets'


// export default function About() {
//   return (
//     <section id="about" className="py-20 px-4 bg-gray-50 dark:bg-gray-800">
//       <div className="max-w-7xl mx-auto">
//         <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-8">
//           About Us
//         </h2>
//         <div className="grid md:grid-cols-2 gap-12">
//           <div>
//             <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-4">
//               Our Story
//             </h3>
//             <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
//               We are a team of passionate developers creating amazing web experiences.
//               Our mission is to build beautiful, performant, and accessible websites.
//             </p>
//           </div>
//           <div>
//             <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-4">
//               Our Values
//             </h3>
//             <ul className="space-y-3 text-gray-600 dark:text-gray-400">
//               <li>✓ Innovation</li>
//               <li>✓ Quality</li>
//               <li>✓ Customer Focus</li>
//             </ul>
//           </div>
//         </div>
//       </div>




//    <div className="mt-20 w-full flex flex-wrap items-center justify-between gap-x-7 gap-y-10">
//         {aboutData.map((item, i) => (
//           <Achievements key={i} title={item.title} amount={item.amount}>
//             {item.icon}
//           </Achievements>
//         ))}
//       </div>


//     </section>
//   );
// }