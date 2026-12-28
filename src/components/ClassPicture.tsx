import { hex, type tone } from "./ui";
type T = keyof typeof tone;
const Eyes = ({ xs, y, r }: { xs: number[]; y: number; r: number }) => <>{xs.map((x) => <g key={x} data-lid><circle cx={x} cy={y} r={r} fill="#fff" /><circle data-eye cx={x} cy={y} r={r * 0.52} fill={hex.navy} /></g>)}</>;

/** A live class, drawn from brand shapes: a mentor at the board and one learner. */
export function ClassPicture({ bg = "violet", small = "gold", className = "" }: { bg?: T; small?: T; className?: string }) {
  const window_ = "M532 312H756A32 32 0 0 1 788 344V548H564A32 32 0 0 1 532 516Z";
  return (
    <svg viewBox="0 0 800 560" role="img" aria-label="A mentor works through 2x + 3 = 11 with one learner in a live class" data-class className={`block h-auto w-full ${className}`}>
      <path d="M0 0H730A70 70 0 0 1 800 70V500H70A70 70 0 0 1 0 430Z" fill={hex[bg]} />
      <path d="M330 60H700A40 40 0 0 1 740 100V340H370A40 40 0 0 1 330 300Z" fill={bg === "navy" ? "#2A3248" : hex.navy} />
      <g fontFamily="Poppins" fontWeight="700" fill="#fff" fontSize="46"><text data-line x="385" y="142">2x + 3 = 11</text><text data-line x="446" y="212">2x = 8</text><text data-line x="468" y="282">x = 4</text></g>
      <path data-under d="M462 306Q520 296 580 305" pathLength={1} strokeDasharray="1" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
      <path d="M40 500V400A110 110 0 0 1 150 290H190A110 110 0 0 1 300 400V500Z" fill={bg === "navy" ? hex.blue : hex.navy} /><path d="M120 292H220A50 50 0 0 1 120 292Z" fill={hex.gold} />
      <path d="M84 130A86 86 0 0 1 256 130V250H84Z" fill={bg === "navy" ? hex.coral : hex.navy} /><path d="M102 160H238V206A68 68 0 0 1 102 206Z" fill="#FFD9B8" /><path d="M102 160A68 68 0 0 1 170 92H238V160Z" fill={bg === "navy" ? hex.coral : hex.navy} />
      <Eyes xs={[145, 195]} y={192} r={11} /><path d="M150 226Q170 246 192 226" fill="none" stroke={hex.navy} strokeWidth="6" strokeLinecap="round" />
      <path d="M262 380Q330 370 372 318" fill="none" stroke={bg === "navy" ? hex.blue : hex.navy} strokeWidth="34" strokeLinecap="round" /><circle cx="376" cy="312" r="19" fill="#FFD9B8" />
      <path d="M520 300H760A40 40 0 0 1 800 340V560H560A40 40 0 0 1 520 520Z" fill="#fff" /><path d={window_} fill={hex[small]} /><clipPath id="learner"><path d={window_} /></clipPath>
      <g clipPath="url(#learner)"><path d="M590 560V540A70 70 0 0 1 730 540V560Z" fill={hex.navy} /><path data-wave d="M716 540Q748 500 742 452" fill="none" stroke="#E8B48C" strokeWidth="22" strokeLinecap="round" /><rect x="608" y="384" width="104" height="110" rx="52" fill="#E8B48C" /><path d="M600 420A60 60 0 0 1 720 420V430Q690 430 670 402Q640 430 600 430Z" fill={hex.navy} /><Eyes xs={[640, 682]} y={448} r={9} /><path d="M646 472Q661 486 676 472" fill="none" stroke={hex.navy} strokeWidth="5" strokeLinecap="round" /></g>
    </svg>
  );
}
