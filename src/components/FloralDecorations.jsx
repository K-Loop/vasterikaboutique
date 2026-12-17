export function SectionHeading({ title }) {
  return (
    <div className="flex items-center justify-center gap-3 sm:gap-5 mb-8 sm:mb-10 px-4">
      <div className="flex items-center flex-1 max-w-[180px] sm:max-w-[260px]">
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#C69A48]/50 to-[#650D28]/35" />
        <span className="text-[#C69A48] text-xs ml-2 select-none" aria-hidden="true">✦</span>
      </div>
      <h2 className="font-serif-luxury text-2xl sm:text-3xl md:text-[32px] font-semibold text-[#4A1023] tracking-tight text-center whitespace-nowrap">
        {title}
      </h2>
      <div className="flex items-center flex-1 max-w-[180px] sm:max-w-[260px]">
        <span className="text-[#C69A48] text-xs mr-2 select-none" aria-hidden="true">✦</span>
        <div className="h-[1px] w-full bg-gradient-to-l from-transparent via-[#C69A48]/50 to-[#650D28]/35" />
      </div>
    </div>
  );
}

export function HeroBotanicalLeft() {
  return (
    <svg
      viewBox="0 0 220 340"
      fill="none"
      className="pointer-events-none select-none w-36 sm:w-48 md:w-56 h-auto opacity-85"
      aria-hidden="true"
    >
      {/* Delicate stem & leaves */}
      <path
        d="M12 10 C32 70, 58 135, 36 210 C22 258, 44 300, 88 332"
        stroke="#B8707A"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.55"
      />
      <path
        d="M35 88 C62 76, 80 86, 86 102 C68 108, 48 104, 35 88Z"
        stroke="#B8707A"
        strokeWidth="1.1"
        fill="#F9DAD7"
        fillOpacity="0.45"
      />
      <path
        d="M42 145 C14 132, 4 148, 8 166 C26 168, 38 158, 42 145Z"
        stroke="#B8707A"
        strokeWidth="1.1"
        fill="#F9DAD7"
        fillOpacity="0.35"
      />
      {/* Soft rose blooms */}
      <g transform="translate(36, 255)">
        <circle cx="0" cy="0" r="24" fill="#F4B8BA" fillOpacity="0.55" />
        <circle cx="-8" cy="-6" r="14" fill="#FCECE9" fillOpacity="0.8" />
        <circle cx="8" cy="4" r="12" fill="#E8999F" fillOpacity="0.5" />
        <circle cx="0" cy="0" r="6" fill="#C69A48" fillOpacity="0.45" />
      </g>
      <g transform="translate(92, 298)">
        <circle cx="0" cy="0" r="18" fill="#F4B8BA" fillOpacity="0.5" />
        <circle cx="-5" cy="-4" r="10" fill="#FFF8F2" fillOpacity="0.75" />
        <circle cx="4" cy="3" r="5" fill="#C69A48" fillOpacity="0.4" />
      </g>
      <g transform="translate(18, 305)">
        <circle cx="0" cy="0" r="16" fill="#E8999F" fillOpacity="0.4" />
        <circle cx="3" cy="-3" r="8" fill="#FCECE9" fillOpacity="0.75" />
      </g>
    </svg>
  );
}

export function FooterFloralAccent({ className = '' }) {
  return (
    <svg
      viewBox="0 0 180 220"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <path
        d="M160 215 C120 175, 110 120, 140 65 C155 38, 130 15, 105 8"
        stroke="#F9DAD7"
        strokeWidth="1.2"
        strokeOpacity="0.28"
      />
      <path
        d="M128 135 C95 128, 76 142, 74 162 C98 164, 118 152, 128 135Z"
        stroke="#F9DAD7"
        strokeWidth="1.1"
        strokeOpacity="0.25"
      />
      <path
        d="M135 88 C102 72, 86 84, 88 104 C110 108, 126 100, 135 88Z"
        stroke="#F9DAD7"
        strokeWidth="1.1"
        strokeOpacity="0.25"
      />
      <path
        d="M148 165 C168 150, 178 162, 175 182 C158 184, 148 175, 148 165Z"
        stroke="#F9DAD7"
        strokeWidth="1.1"
        strokeOpacity="0.22"
      />
      <circle cx="105" cy="24" r="10" stroke="#C69A48" strokeOpacity="0.25" strokeWidth="1" />
      <circle cx="62" cy="186" r="14" stroke="#F9DAD7" strokeOpacity="0.2" strokeWidth="1" />
    </svg>
  );
}
