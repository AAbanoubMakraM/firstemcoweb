
 



"use client";

import Image from "next/image";
import { motion , useInView , AnimatePresence } from "framer-motion";


import { useEffect , useRef , useState } from "react";

 import Heading from './sub/Heading'
import { pricingPlans, checkIcon } from '@/app/assets'
 




export default function Pricing() {

 const [selectedPlan, setSelectedPlan] = useState(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    plan: "",
    message: "",
  });





  const checkIcon = "✓";

  const handleOpenDialog = (planTitle) => {
    setSelectedPlan(planTitle);
    setFormData((prev) => ({ ...prev, plan: planTitle }));
    setIsDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setIsDialogOpen(false);
    setSelectedPlan(null);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Data:", formData);
    // Handle form submission here
    alert("Thank you! We will contact you shortly.");
    handleCloseDialog();
  };

































  return (
    <section  id="6" className="py-0 px-3 bg-[#141414}">




             <Image
              src="/pricing_button_b22311.svg"
              alt="About Us"
              width={400}
              height={350}
                className="block px-6"
             />


      
        <div id="pricing" className="py-15">
     
 
 
 <h2 className="text-5xl font-extrabold text-white text-center mb-12 font-google-sans">
          We offer the best pricing plan for you
        </h2>      
      
      
      
      
      
      <div className="h-full flex lg:flex-row items-stretsh justify-between gap-8 pl-20 pr-20">
        {pricingPlans.map((plan, i) => (
          <motion.div
            initial={{ y: 200, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.4, delay: i * 0.2, scale: { duration: 0.15 } }}
            key={i}
               className={`flex-1  flex flex-col gap-y-6 p-6 border border-white text-gray-600 dark:bg-[#141414]  transition-colors ${
                 i === 1 ? 'bg-white' : 'bg-zinc-50'
                 }`}
              >
          
          
          
            <h1 className="text-3xl lg:text-4xl  font-bold tracking-wide text-start dark:text-white transition-colors">
              {plan.title}
            </h1>


            <span className="text-2xl lg:text-8xl lg:font-extrabold text-start text-red-400 transition-colors">
              {plan.pricing}
            </span>




            <h1 className="text-1xl lg:text-1xl  font-bold tracking-wide text-start  transition-colors">
              {plan.duration}
            </h1>




            <ul className="flex flex-col gap-y-2">
              {plan.features.map((feature, j) => (
                <div key={j} className="flex items-center gap-x-3">
                  <span className={`text-2xl  ${i === 1 ? 'text-red-300' : 'text-yellow-500'}`}>
                    {checkIcon}
                  </span>
                  <li className="text-[15px] font-light tracking-wide dark:text-white transition-colors">
                    {feature}
                  </li>
                </div>
              ))}
            </ul>



{/* Choose Plan Button */}
        <div className="mt-auto">

 <button
                onClick={() => handleOpenDialog(plan.title)}
                className="w-full py-3 px-6 bg-red-500 hover:bg-red-600 text-white font-bold rounded-full transition-all duration-300 hover:scale-105"
              >
                Choose Plan
              </button>
        </div>

 
             


            {/* <p className="text-sm font-light text-center dark:text-gray-200 transition-colors">
              <span className="font-semibold">Ideal for:</span> {plan.recommended}
            </p>
          */}
         
         
         
         
          </motion.div>
        ))}
      </div>








  <AnimatePresence>
        {isDialogOpen && (
          <motion.div
            className="fixed inset-0 z-[999] flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Backdrop */}
            <motion.div
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleCloseDialog}
            />

            {/* Dialog Content */}
            <motion.div
              className="relative bg-[#201f1e] rounded-2xl p-8 max-w-lg w-full max-h-[90vh] overflow-y-auto border border-white/10 shadow-2xl"
              initial={{ scale: 0.9, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 20, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
            >
              {/* Close Button */}
              <button
                onClick={handleCloseDialog}
                className="absolute top-4 right-4 text-gray-400 hover:text-white text-2xl transition-colors"
              >
                ✕
              </button>

              <h2 className="text-2xl font-bold text-white mb-2">Choose Your Plan</h2>
              <p className="text-gray-400 mb-6">Fill in your details and we'll get back to you.</p>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Name */}
                <div>
                  <label className="block text-gray-300 text-sm font-medium mb-1">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    placeholder="XXXXX XXXXX"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-red-500 transition-colors"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-gray-300 text-sm font-medium mb-1">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    placeholder="XXXXXX@example.com"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-red-500 transition-colors"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-gray-300 text-sm font-medium mb-1">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    placeholder="+20 1234 567 890"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-red-500 transition-colors"
                  />
                </div>

                {/* Select Plan Dropdown */}
                <div>
                  <label className="block text-gray-300 text-sm font-medium mb-1">
                    Select Plan <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="plan"
                    value={formData.plan}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-red-500 transition-colors"
                  >
                    <option value="" className="text-gray-400">Select a plan</option>
                    {pricingPlans.map((plan, i) => (
                      <option key={i} value={plan.title} className="text-white bg-[#201f1e]">
                        {plan.title} - {plan.pricing}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-gray-300 text-sm font-medium mb-1">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows="4"
                    placeholder="Tell us about your project..."
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-red-500 transition-colors resize-none"
                  />
                </div>

                {/* Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 pt-4">
                  <button
                    type="submit"
                    className="flex-1 py-3 px-6 bg-red-500 hover:bg-red-600 text-white font-bold rounded-lg transition-all duration-300 hover:scale-105"
                  >
                    Send Message
                  </button>
                  <button
                    type="button"
                    onClick={handleCloseDialog}
                    className="flex-1 py-3 px-6 bg-white/10 hover:bg-white/20 text-white font-bold rounded-lg transition-all duration-300"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>









    </div>





 

    





    </section>
  );
}



























 