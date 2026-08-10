// MoreService.tsx
import React from 'react';


import Image from 'next/image';



import { FaLightbulb,         } from "react-icons/fa";




interface PortfoiloModalProps {
  handleShowModal: () => void;
}




const PortfoiloModal = ({ handleShowModal }: PortfoiloModalProps) => {
  // Prevent click on modal content from closing it
  const handleModalClick = (e: React.MouseEvent) => {
    e.stopPropagation();
  };





  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center backdrop-filter backdrop-brightness-75 bg-black/50"
      onClick={handleShowModal}
    >
      {/* Modal Container */}
      <div 
        className="bg-white rounded-xl max-w-4xl w-screen mx-4 max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={handleModalClick}
      >
        {/* Close Button */}
        <div className="flex justify-end p-4">
          <button
            onClick={handleShowModal}
            className="text-gray-500 hover:text-gray-700 transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Modal Content */}
        <div className="px-8 pb-8">



             < div className="relative w-full h-100 mb-6">
   
           <Image
            src='/port3.png'
            alt='image'
            fill
            className='w-full'
           />
        


 
                </div>




         <h3    className="text-3xl font-extrabold text-black">
               Developing A Small Finance Framework

           </h3>

 

         
        </div>
      </div>
    </div>
  );
};

export default PortfoiloModal;