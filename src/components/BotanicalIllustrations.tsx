export function BotanicalSprig({ className = 'w-28 h-12' }: { className?: string }) {
  return (
    <svg viewBox="0 0 180 60" className={className} fill="none">
      <path d="M10 35 Q90 22 170 35" stroke="#6E8B7B" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M52 29 Q42 12 30 16 Q38 28 52 29 Z" fill="#A3BFA8" fillOpacity="0.45" stroke="#6E8B7B" strokeWidth="1" />
      <path d="M84 26 Q78 8 64 10 Q72 24 84 26 Z" fill="#F2B8C6" fillOpacity="0.55" stroke="#C88D9A" strokeWidth="1" />
      <path d="M112 27 Q122 10 134 14 Q126 26 112 27 Z" fill="#A3BFA8" fillOpacity="0.45" stroke="#6E8B7B" strokeWidth="1" />
      <circle cx="90" cy="26" r="5.5" fill="#F4C2CC" stroke="#C8A46B" strokeWidth="1.2" />
      <circle cx="144" cy="31" r="3.5" fill="#EBD9B4" stroke="#C8A46B" strokeWidth="1" />
      <circle cx="36" cy="31" r="3.5" fill="#EBD9B4" stroke="#C8A46B" strokeWidth="1" />
    </svg>
  );
}

export function PressedRoseCorner({ className = 'w-24 h-24' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} fill="none">
      <path d="M12 108 C22 65 55 32 108 18" stroke="#6E8B7B" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M34 74 Q14 60 18 44 Q34 52 34 74 Z" fill="#8BA896" fillOpacity="0.35" stroke="#6E8B7B" strokeWidth="1" />
      <path d="M58 50 Q48 26 64 18 Q72 36 58 50 Z" fill="#8BA896" fillOpacity="0.35" stroke="#6E8B7B" strokeWidth="1" />
      <circle cx="36" cy="76" r="10" fill="#F5C6D0" fillOpacity="0.6" stroke="#C8A46B" strokeWidth="1" />
      <circle cx="64" cy="48" r="8" fill="#F9DCE2" fillOpacity="0.8" stroke="#C8A46B" strokeWidth="1" />
      <circle cx="88" cy="28" r="5" fill="#EBD9B4" stroke="#C8A46B" strokeWidth="1" />
    </svg>
  );
}
