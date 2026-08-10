'use client';

export default function AnimatedPlayButton({ onClick, size = 140 }) {
  return (
    <button
      onClick={onClick}
      aria-label="Play video"
      style={{
        position: 'relative',
        width: size,
        height: size,
        border: 'none',
        background: 'transparent',
        cursor: 'pointer',
      }}
    >

      {/* rotating dashed ring
      <span
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: '50%',
          border: '2px dashed #fc0000',
          animation: 'spin 6s linear infinite',
        }}
      /> */}


      <span
       className="absolute inset-0 rounded-full border-2 border-dashed border-red-600 animate-spin"
        style={{ animationDuration: '8s' }}
      />


      {/* solid dark circle with play triangle */}
      <span
        style={{
          position: 'absolute',
          inset: '18%',
          borderRadius: '50%',
          background: 'rgba(20, 20, 20, 0.55)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <svg width="50%" height="50%" viewBox="0 0 24 24" style={{ marginLeft: 4 }}>
          <polygon points="6,4 20,12 6,20" fill="#ffffff" />
        </svg>
      </span>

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
    </button>
  );
}
