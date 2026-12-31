import type { Outfit } from "../data/guide";

// The painted face is tilted 22° in the original hero. Dress it in local coordinates.
function Accessories({ look }: { look: Outfit }) {
  switch (look) {
    case "builder":
      return <>
        <path d="M23 51Q29 -12 104 -13Q168 -13 181 57Z" fill="url(#pip-gold)" stroke="#8f460e" strokeWidth="3" />
        <path d="M70 35Q71 0 105 -14M129 -9Q150 5 152 39" fill="none" stroke="#ba650c" strokeWidth="7"/>
        <path d="M76 34Q73 5 105 -14M126 -9Q146 6 146 39" fill="none" stroke="#ffdf54" strokeWidth="7"/>
        <path d="M16 41Q70 31 144 41L182 50Q191 60 177 63Q88 47 12 55Q-1 48 16 41" fill="url(#pip-gold)" stroke="#a64c0b" strokeWidth="3"/>
        <path d="M28 44Q81 37 138 44M46 24Q52 14 63 10" stroke="#fff4b1" strokeLinecap="round" strokeWidth="5" fill="none"/>
      </>;
    case "dj":
      return <>
        <path d="M12 98C5 -28 206 -34 202 102" stroke="#141321" strokeWidth="18" fill="none"/>
        <path d="M13 70C41 -28 195 -11 202 87" stroke="#afa5e7" strokeWidth="5" fill="none"/>
        {[12,192].map(x => <g key={x} transform={`translate(${x} 100)`}>
          <rect x="-15" y="-33" width="33" height="66" rx="14" fill="url(#pip-ink)" stroke="#0a0912" strokeWidth="3"/>
          <ellipse rx="12" ry="26" fill="url(#pip-violet)"/>
          <path d="M-5 -5V7M0 -12V11M5 -3V5" stroke="#251431" strokeWidth="3" strokeLinecap="round"/>
        </g>)}
        <path d="M21 81H122L186 88" stroke="#100e17" strokeWidth="10" fill="none"/>
        {[56,125].map(x => <g key={x} transform={`translate(${x} 95)`}>
          <circle r="31" fill="url(#pip-ink)" stroke="#090811" strokeWidth="6"/>
          <path d="M-19 -8Q-12 -23 4 -21M-10 -3L-3 -10" stroke="#fff" opacity=".76" strokeWidth="5" fill="none" strokeLinecap="round"/>
        </g>)}
      </>;
    case "formal":
      return <>
        <path d="M52 33L44 -24Q98 -44 158 -23L147 33Z" fill="url(#pip-ink)" stroke="#a595c0" strokeWidth="3"/>
        <path d="M50 6Q94 -4 152 8L149 27H52Z" fill="url(#pip-violet)"/>
        <ellipse cx="100" cy="32" rx="76" ry="12" fill="url(#pip-ink)" stroke="#867d9c" strokeWidth="2"/>
        <path d="M87 165Q39 128 47 167Q42 199 87 176Q134 202 129 164Q136 130 87 165" fill="url(#pip-violet)" stroke="#0a0910" strokeWidth="4"/>
        <rect x="77" y="156" width="23" height="25" rx="6" fill="url(#pip-ink)" />
      </>;
    case "grad":
      return <>
        <path d="M47 8V50Q88 29 159 51V9" fill="url(#pip-ink)" stroke="#0f0f16" strokeWidth="4"/>
        <path d="M-3 7L101 -29L204 6L100 37Z" fill="url(#pip-violet)" stroke="#24193b" strokeWidth="5"/>
        <path d="M101 3L183 22V68" stroke="#ffd444" strokeWidth="7" fill="none"/>
        <path d="M183 47L170 82Q184 91 196 82Z" fill="url(#pip-gold)" />
      </>;
    case "lab":
      return <>
        <path d="M14 86L180 84L201 95" stroke="#363144" strokeWidth="17" fill="none"/>
        <path d="M41 56Q-1 123 46 130H72Q84 130 91 114Q98 130 110 130H140Q165 130 159 83Q157 52 140 54Z" fill="#1fead9" fillOpacity=".25" stroke="#162126" strokeWidth="13"/>
        <path d="M41 56Q-1 123 46 130H72Q84 130 91 114Q98 130 110 130H140Q165 130 159 83Q157 52 140 54Z" fill="none" stroke="#befe34" strokeWidth="6"/>
        <path d="M45 77L55 68M114 80L127 67M129 79L140 68" stroke="white" strokeWidth="6" strokeLinecap="round"/>
        <path d="M174 79H201V114H174Z" fill="url(#pip-violet)" stroke="#24193b" strokeWidth="5"/>
      </>;
    case "pilot":
      return <>
        <path d="M32 40Q93 -8 173 41L174 69L29 65Z" fill="url(#pip-ink)" />
        <path d="M20 62Q96 46 177 68L158 111Q148 131 108 122L91 110L73 124Q34 132 26 108Z" fill="url(#pip-shield)" stroke="#141423" strokeWidth="8" />
        <path d="M41 79L84 75M105 75L151 79" stroke="#fff" strokeWidth="6" strokeLinecap="round"/>
        <path d="M11 71L18 126M179 77L174 130" stroke="#c3ff2a" strokeWidth="12" strokeLinecap="round"/>
      </>;
    case "plain":
      return null;
  }
}

export function Pip({ look }: { look: Outfit }) {
  return (
    <svg className="pip-face" viewBox="0 0 216 216" aria-hidden="true">
      <defs>
        <linearGradient id="pip-gold" x2=".9" y2=".4">
          <stop stopColor="#fff9b7"/><stop offset=".38" stopColor="#ffd427"/><stop offset="1" stopColor="#ef880b"/>
        </linearGradient>
        <linearGradient id="pip-violet" x2=".8" y2=".6">
          <stop stopColor="#efe3ff"/><stop offset=".5" stopColor="#bf9cff"/><stop offset="1" stopColor="#7947e5"/>
        </linearGradient>
        <linearGradient id="pip-ink" x2=".9" y2=".45">
          <stop stopColor="#151422"/><stop offset=".34" stopColor="#494957"/><stop offset=".65" stopColor="#12121a"/><stop offset="1" stopColor="#060608"/>
        </linearGradient>
        <linearGradient id="pip-shield" x2=".2" y2="1">
          <stop stopColor="#fff"/><stop offset=".3" stopColor="#41f7ff"/><stop offset=".62" stopColor="#4b42cb"/><stop offset="1" stopColor="#c893ff"/>
        </linearGradient>
        <clipPath id="pip-crop"><path d="M0 0H216V186H123L121 212H0Z"/></clipPath>
      </defs>
      <image clipPath="url(#pip-crop)" href="/images/opt/thapendra-air.webp" crossOrigin="anonymous" x="-975" y="-38" width="1254" height="1254"/>
      <g transform="rotate(-22 108 100)">
        <g key={look} className="pip-outfit"><Accessories look={look} /></g>
      </g>
    </svg>
  );
}
