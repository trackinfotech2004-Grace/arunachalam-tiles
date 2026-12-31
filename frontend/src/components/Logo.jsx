export default function Logo({ className = "h-10", inverted = false }) {
  return (
    <div className="flex items-center gap-2.5 select-none">
      <svg viewBox="0 0 110 80" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Indigo Tile Grid */}
        <polygon points="22,8 37,8 31,20 16,20" fill={inverted ? "#FFFFFF" : "#3D1EB2"} />
        <polygon points="41,8 56,8 50,20 35,20" fill="#3D1EB2" />
        <polygon points="14,24 29,24 23,36 8,36" fill="#3D1EB2" />
        <polygon points="33,24 48,24 42,36 27,36" fill="#3D1EB2" />
        <polygon points="6,40 21,40 15,52 0,52" fill="#3D1EB2" />
        <polygon points="25,40 40,40 34,52 19,52" fill="#3D1EB2" />
        {/* Charcoal Base */}
        <polygon points="2,56 48,56 60,72 14,72" fill={inverted ? "#FFFFFF" : "#3F3F44"} />
        {/* Arrow Bracket */}
        <path d="M58 10 L76 10 L58 38 L78 68 L108 68" stroke={inverted ? "#FFFFFF" : "#3D1EB2"} strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <div className="leading-none">
        <div className={`text-base md:text-lg font-extrabold tracking-tight ${inverted ? "text-white" : "text-brand-slate"}`}}>
          SRI ARUNACHALA
        </div>
        <div className={`h-[2.5px] my-0.5 rounded-full ${inverted ? "bg-white" : "bg-brand-indigo"}`}></div>
        <div className="text-[10px] md:text-[11px] font-bold tracking-[0.16em] text-brand-slate uppercase">
          Tiles & Ceramics
        </div>
      </div>
    </div>
  );
}
