export default function SiriLogo({ light = false }) {
  return (
    <div className="flex items-center gap-3">
      <svg
        viewBox="0 0 64 52"
        className="h-10 w-12 shrink-0"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="siriGoldTop" x1="6" y1="6" x2="58" y2="28" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F5CF74" />
            <stop offset="55%" stopColor="#D99B38" />
            <stop offset="100%" stopColor="#B8761E" />
          </linearGradient>
          <linearGradient id="siriGoldBottom" x1="8" y1="28" x2="54" y2="48" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E6B253" />
            <stop offset="100%" stopColor="#B26F1A" />
          </linearGradient>
        </defs>
        {/* Top golden swoosh */}
        <path
          d="M8 24C12 10 30 3 52 10C41 11 33 14 27 20C21 15 14 18 8 24Z"
          fill="url(#siriGoldTop)"
        />
        <path
          d="M15 21C22 12 36 9 50 13C40 14 31 18 25 23"
          stroke="#F8DC8C"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        {/* Bottom golden swoosh */}
        <path
          d="M12 33C19 44 37 47 54 36C44 40 33 40 24 35C19 37 15 35 12 33Z"
          fill="url(#siriGoldBottom)"
        />
        {/* Center SIRI wordmark inside emblem */}
        <text
          x="32"
          y="31"
          textAnchor="middle"
          fill={light ? "#FDF8F2" : "#1C1917"}
          fontSize="13.5"
          fontWeight="800"
          fontFamily="Plus Jakarta Sans, DM Sans, sans-serif"
          letterSpacing="0.5"
        >
          SIRI
        </text>
      </svg>
      <div className="leading-tight">
        <div
          className={`font-display text-xl font-extrabold tracking-tight ${
            light ? "text-white" : "text-[#1C1917]"
          }`}
        >
          SIRI
        </div>
        <div
          className={`text-[10px] font-medium tracking-wide ${
            light ? "text-white/70" : "text-[#57534E]"
          }`}
        >
          Digital Marketing Agency
        </div>
      </div>
    </div>
  );
}
