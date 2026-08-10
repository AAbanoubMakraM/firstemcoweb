// MoreService.tsx
import React from 'react';






import { FaLightbulb,         } from "react-icons/fa";




interface MoreServiceProps {
  handleShowModal: () => void;
}

const MoreService = ({ handleShowModal }: MoreServiceProps) => {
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
        className="bg-white rounded-xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto shadow-2xl"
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



  <div className="relative w-30 h-30 mb-6">
   
        <div className="absolute inset-0 flex items-center justify-center">
          <FaLightbulb className="w-20 h-20  absolute  group-hover:text-white transition-colors duration-300  z-10"   />
        </div>
        

        <div   className="absolute inset-0 w-30 h-30   rounded-full transition-all duration-500 ease-out group-hover:translate-x-0 group-hover:translate-y-0 translate-x-9 -translate-y-10">
        </div>
      </div>





          <h2 className="text-3xl font-bold text-center mb-8">Services</h2>

          {/* Digital Marketing Card */}
          <div className="border rounded-lg p-6 mb-6">
            <div className="flex items-start">
              <div className="mr-4">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold mb-2">Digital Marketing</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Commodo, hendrerit tellus gravida ultrices tortor augue malesuada. Sit tempus 
                  laoreet suspendisse ullamcorper viverra tellus. Dui sit sem enim in sed malesuada 
                  velit. Lorem ipsum dolor sit, amet consectetur adipisicing elit.
                </p>
              </div>
            </div>
          </div>

          {/* Creative Strategy Card */}
          <div className="border rounded-lg p-6">
            <div className="flex items-start">
              <div className="mr-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a1 1 0 01-1 1h-2a1 1 0 01-1-1v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold mb-2">Creative Strategy</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Quaerat, repellat porro praesentium excepturi non facere modi facilis alias, 
                  accusamus dolorum minus cum vitae quidem esse corporis! Temporibus suscipit 
                  nobis necessitatibus itaque id. Ea quos cum rerum quaerat iste voluptate.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MoreService;