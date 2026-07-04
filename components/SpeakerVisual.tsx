"use client";

export default function SpeakerVisual({ className = "" }: { className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <div className="speaker-spin">
        <svg
          viewBox="0 0 600 760"
          className="w-full h-full drop-shadow-[0_40px_80px_rgba(0,0,0,0.7)]"
        >
          <defs>
            <radialGradient id="cabinetGrad" cx="35%" cy="30%" r="80%">
              <stop offset="0%" stopColor="#6b4630" />
              <stop offset="55%" stopColor="#4a2f21" />
              <stop offset="100%" stopColor="#241511" />
            </radialGradient>
            <radialGradient id="woofer1" cx="40%" cy="35%" r="70%">
              <stop offset="0%" stopColor="#2b2b2b" />
              <stop offset="70%" stopColor="#0d0d0d" />
              <stop offset="100%" stopColor="#000000" />
            </radialGradient>
            <radialGradient id="woofer2" cx="40%" cy="35%" r="70%">
              <stop offset="0%" stopColor="#3a3a3a" />
              <stop offset="75%" stopColor="#141414" />
              <stop offset="100%" stopColor="#000000" />
            </radialGradient>
            <linearGradient id="rimLight" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#E5B97E" stopOpacity="0.9" />
              <stop offset="40%" stopColor="#B38752" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0" />
            </linearGradient>
            <radialGradient id="domeGrad" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#f0d9b5" />
              <stop offset="100%" stopColor="#8a6636" />
            </radialGradient>
          </defs>

          {/* cabinet body */}
          <rect x="60" y="20" width="480" height="720" rx="28" fill="url(#cabinetGrad)" />
          <rect x="60" y="20" width="480" height="720" rx="28" fill="none" stroke="url(#rimLight)" strokeWidth="3" />

          {/* baffle inset */}
          <rect x="95" y="55" width="410" height="650" rx="14" fill="#1a0f0a" opacity="0.45" />

          {/* tweeter */}
          <circle cx="300" cy="150" r="58" fill="url(#woofer2)" stroke="#3a2418" strokeWidth="6" />
          <circle cx="300" cy="150" r="34" fill="url(#domeGrad)" />
          <circle cx="300" cy="150" r="58" fill="none" stroke="url(#rimLight)" strokeWidth="1.5" />

          {/* midrange */}
          <circle cx="300" cy="380" r="105" fill="url(#woofer1)" stroke="#3a2418" strokeWidth="8" />
          <circle cx="300" cy="380" r="70" fill="none" stroke="#2a2a2a" strokeWidth="2" />
          <circle cx="300" cy="380" r="46" fill="#050505" />
          <circle cx="300" cy="380" r="105" fill="none" stroke="url(#rimLight)" strokeWidth="1.5" />

          {/* woofer */}
          <circle cx="300" cy="610" r="135" fill="url(#woofer1)" stroke="#3a2418" strokeWidth="10" />
          <circle cx="300" cy="610" r="95" fill="none" stroke="#2a2a2a" strokeWidth="2" />
          <circle cx="300" cy="610" r="58" fill="#050505" />
          <circle cx="300" cy="610" r="135" fill="none" stroke="url(#rimLight)" strokeWidth="2" />

          {/* bronze badge */}
          <rect x="272" y="690" width="56" height="8" rx="4" fill="#B38752" opacity="0.85" />
        </svg>
      </div>

      <style jsx>{`
        .speaker-spin {
          animation: spin 26s linear infinite;
          transform-style: preserve-3d;
        }
        @keyframes spin {
          0% {
            transform: perspective(1400px) rotateY(-14deg);
          }
          50% {
            transform: perspective(1400px) rotateY(14deg);
          }
          100% {
            transform: perspective(1400px) rotateY(-14deg);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .speaker-spin {
            animation: none;
            transform: perspective(1400px) rotateY(-8deg);
          }
        }
      `}</style>
    </div>
  );
}
