import React, { useState } from 'react';






interface VideoSkillsDialog {
  handleShowModal: () => void;
}

const VideoSkillsDialog = ({ handleShowModal }: VideoSkillsDialog) => {
  const [isPlaying, setIsPlaying] = useState(false);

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
          {/* Video block */}
          <div className="relative w-full aspect-video rounded-lg overflow-hidden bg-black mb-6">
            {isPlaying ? (
              <video
                src="/backVid.mp4"
                controls
                autoPlay
                className="w-full h-full object-cover"
              />
            ) : (
              <button
                onClick={() => setIsPlaying(true)}
                aria-label="Play video"
                className="absolute inset-0 w-full h-full"
                style={{
                  backgroundImage: "url('/background.png')",
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              >
                {/* dimmer over thumbnail */}
                <span className="absolute inset-0 bg-black/30" />

                {/* animated dashed ring + play icon, centered */}
                <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[100px] h-[100px]">
                  <span
                    className="absolute inset-0 rounded-full border-2 border-dashed"
                    style={{
                      borderColor: '#fc0000',
                      animation: 'spin 6s linear infinite',
                    }}
                  />
                  <span className="absolute inset-[18%] rounded-full bg-black/55 flex items-center justify-center">
                    <svg width="30%" height="30%" viewBox="0 0 24 24" className="ml-1">
                      <polygon points="6,4 20,12 6,20" fill="#ffffff" />
                    </svg>
                  </span>
                </span>
              </button>
            )}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
};

export default VideoSkillsDialog;