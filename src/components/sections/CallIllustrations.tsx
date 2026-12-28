import { Check, Phone, PhoneIncoming, MessageSquareText } from "lucide-react";
import styles from "./Offer.module.css";

const bars = [5, 12, 8, 19, 33, 21, 10, 15, 9, 5, 12, 18, 31, 44, 22, 35, 15, 8, 14, 5, 9, 13, 25, 19, 29, 38, 15, 8, 14, 8, 5, 9, 14, 8, 4];

function Rays({ x, y }: { x: number; y: number }) {
  return (
    <path transform={`translate(${x} ${y})`} d="M0 0 Q2 -6 2 -13 M9 4 L21 -8 M14 13 L25 12"
      stroke="#e89c0d" strokeWidth="3.5" strokeLinecap="round" fill="none" />
  );
}

export function Pickup() {
  return (
    <svg viewBox="0 0 400 268" fill="none">
      {[98, 124, 150, 176].map((r) => (
        <circle key={r} cx="200" cy="134" r={r} stroke="#cbded2" />
      ))}
      <g className={styles.paper} transform="rotate(-4 200 134)">
        <rect x="70" y="56" width="260" height="156" rx="20" fill="white" />
        <circle cx="115" cy="102" r="24" fill="var(--pine)" />
        <PhoneIncoming x="103" y="90" size="24" stroke="white" />
        <text x="153" y="100" className={styles.title}>Call answered</text>
        <text x="153" y="120" className={styles.small}>Oak Lane Heating</text>
        <path d="M92 142H308" stroke="#dce7e1" />
        {bars.map((height, index) => (
          <path key={index} d={`M${94 + index * 5} ${175 - height / 2}v${height}`}
            stroke={index < 23 ? "#14755a" : "#bdd6ca"} strokeWidth="3" strokeLinecap="round" />
        ))}
        <text x="276" y="180">0:12</text>
        <Rays x={327} y={51} />
      </g>
    </svg>
  );
}

export function Booking() {
  return (
    <svg viewBox="0 0 400 268" fill="none">
      <g transform="rotate(-5 188 130)" className={styles.paper}>
        <rect x="60" y="43" width="252" height="175" rx="16" fill="#e4dcca" />
        <rect x="60" y="38" width="252" height="175" rx="16" fill="white" />
        <path d="M60 83V54Q60 38 76 38H296Q312 38 312 54V83Z" fill="var(--pine)" />
        <text x="80" y="68" className={styles.light}>May</text>
        {[90, 282].map((x) => (
          <path key={x} d={`M${x} 30v16`} stroke="#b2c7bc" strokeWidth="6" strokeLinecap="round" />
        ))}
        {["M", "T", "W", "T", "F", "S", "S"].map((day, index) => (
          <g key={index} transform={`translate(${90 + index * 32} 0)`} textAnchor="middle">
            <text y="107" className={styles.small}>{day}</text>
            <text y="137">{index + 6}</text>
            <text y="168">{index + 13}</text>
            <text y="198">{index + 20}</text>
          </g>
        ))}
        <path d="M133 150C115 140 96 173 119 178C141 182 148 147 119 149" stroke="#f6ae1e" strokeWidth="3" strokeLinecap="round" />
      </g>
      <g className={styles.paper} transform="rotate(3 253 190)">
        <rect x="152" y="155" width="203" height="68" rx="14" fill="white" />
        <circle cx="183" cy="189" r="16" fill="#ffbf3d" />
        <Check x="173" y="179" size="20" stroke="var(--pine)" strokeWidth="2.6" />
        <text x="210" y="186">Tue 14 May, 3 pm</text>
        <text x="210" y="205" className={styles.small}>Booking confirmed</text>
      </g>
    </svg>
  );
}

export function Transfer() {
  return (
    <svg viewBox="0 0 400 268" fill="none">
      <g transform="rotate(6 240 154)" className={styles.paper}>
        <rect x="139" y="32" width="197" height="329" rx="35" fill="#1a2727" stroke="#687573" strokeWidth="3" />
        <rect x="145" y="38" width="185" height="317" rx="30" fill="#154c40" />
        <rect x="207" y="46" width="61" height="14" rx="7" fill="#0a201d" />
        <g textAnchor="middle">
          <text x="238" y="91" className={styles.light}>Incoming call</text>
          <text x="238" y="119" className={`${styles.title} ${styles.light}`}>Answervio</text>
        </g>
        <circle cx="278" cy="217" r="24" fill="#6bdba1" />
        <Phone x="267" y="206" size="22" stroke="#103d34" fill="#103d34" />
        <Rays x={323} y={33} />
      </g>
      <g className={styles.paper} transform="rotate(-4 141 180)">
        <rect x="35" y="143" width="208" height="86" rx="15" fill="white" />
        <MessageSquareText x="53" y="159" size="19" stroke="var(--pine)" fill="#ffbf3d" />
        <text x="81" y="174">Urgent call</text>
        <text x="53" y="198" className={styles.small}>Boiler leaking in kitchen</text>
        <text x="53" y="215" className={styles.small}>LS6 2AB</text>
      </g>
    </svg>
  );
}
