export default function SiriLogo({ light = false }) {
  return (
    <div className="flex items-center gap-3">
      <div
        className={`shrink-0 ${
          light ? "rounded-xl bg-[#FDF8F2] px-2 py-1 shadow-sm" : ""
        }`}
      >
        <img
          src="/images/siri-logo.png"
          alt="SIRI Logo"
          className="h-11 w-auto object-contain"
        />
      </div>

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
            light ? "text-white/75" : "text-[#57534E]"
          }`}
        >
          Digital Marketing Agency
        </div>
      </div>
    </div>
  );
}
