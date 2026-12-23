/** Original poster drawings for the hero. All share a 320 x 320 canvas. */
function Canvas({ children }: { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 320 320"
      className="size-full"
      fill="none"
      stroke="#000"
      strokeWidth="7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {children}
    </svg>
  );
}

function CrabClaw() {
  return (
    <>
      <path d="M82 190 C52 186 38 166 44 138" strokeWidth="26" />
      <path
        d="M82 190 C52 186 38 166 44 138"
        stroke="var(--poster-orange)"
        strokeWidth="13"
      />
      <path
        d="M50 144 C18 138 8 98 32 66 C36 84 42 92 52 98 C56 82 66 70 82 64 C96 98 84 138 50 144 Z"
        fill="var(--poster-orange)"
      />
    </>
  );
}

function CrabLegs() {
  return (
    <path d="M92 226 L54 226 L34 252 M98 244 L66 254 L52 282 M112 258 L92 274 L86 298" />
  );
}

export function Crab() {
  const mirrored = "translate(320 0) scale(-1 1)";
  return (
    <Canvas>
      <CrabLegs />
      <g transform={mirrored}>
        <CrabLegs />
      </g>
      <CrabClaw />
      <g transform={mirrored}>
        <CrabClaw />
      </g>
      <path d="M132 160 L126 122 M188 160 L194 122" strokeWidth="9" />
      <path
        d="M72 208 C72 166 112 146 160 146 C208 146 248 166 248 208 C248 248 208 270 160 270 C112 270 72 248 72 208 Z"
        fill="var(--poster-orange)"
      />
      <circle cx="124" cy="108" r="24" fill="#fff" />
      <circle cx="196" cy="108" r="24" fill="#fff" />
      <circle cx="131" cy="111" r="9" fill="#000" stroke="none" />
      <circle cx="189" cy="111" r="9" fill="#000" stroke="none" />
      <path d="M130 214 Q160 246 190 214 Z" fill="#fff" />
      <path
        d="M98 196 L108 186 M104 212 L118 198 M222 196 L212 186 M216 212 L202 198"
        strokeWidth="4"
      />
    </Canvas>
  );
}

function Cube({ x, y, fill }: { x: number; y: number; fill: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M0 -52 L46 -26 L0 0 L-46 -26 Z" fill="#fff" />
      <path d="M-46 -26 L0 0 L0 52 L-46 26 Z" fill={fill} />
      <path d="M46 -26 L0 0 L0 52 L46 26 Z" fill="#000" />
    </g>
  );
}

export function Blocks() {
  return (
    <Canvas>
      <path d="M84 98 L236 160 L104 232" strokeWidth="26" />
      <path
        d="M84 98 L236 160 L104 232"
        stroke="#fff"
        strokeWidth="11"
        strokeDasharray="1 22"
      />
      <Cube x={84} y={90} fill="var(--poster-orange)" />
      <Cube x={236} y={158} fill="var(--poster-blue)" />
      <Cube x={104} y={236} fill="var(--poster-red)" />
    </Canvas>
  );
}

export function Terminal() {
  return (
    <Canvas>
      <path d="M126 236 L118 284 M194 236 L202 284 M92 286 L228 286" strokeWidth="12" />
      <rect x="40" y="48" width="240" height="190" fill="#fff" />
      <rect x="60" y="86" width="200" height="132" fill="#000" />
      <circle cx="64" cy="67" r="5" fill="#000" stroke="none" />
      <circle cx="82" cy="67" r="5" fill="#000" stroke="none" />
      <g stroke="var(--poster-yellow)" strokeWidth="11">
        <path d="M94 122 L116 140 L94 158" />
        <path d="M226 122 L204 140 L226 158" />
        <path d="M134 186 L186 186" />
      </g>
    </Canvas>
  );
}

export function Website() {
  return (
    <Canvas>
      <rect x="36" y="58" width="248" height="196" fill="#fff" />
      <path d="M36 98 L284 98" />
      <circle cx="58" cy="78" r="5" fill="#000" stroke="none" />
      <circle cx="76" cy="78" r="5" fill="#000" stroke="none" />
      <path d="M104 78 L262 78" strokeWidth="13" />
      <rect x="58" y="120" width="92" height="66" fill="var(--poster-blue)" />
      <path d="M62 182 L94 148 L112 166 L124 154 L146 182 Z" fill="#000" strokeWidth="4" />
      <path d="M176 126 L260 126 M176 148 L244 148" strokeWidth="11" />
      <rect x="174" y="168" width="62" height="22" fill="var(--poster-yellow)" />
      <path d="M60 212 L152 212 M60 232 L128 232" />
      <path
        d="M212 180 L212 268 L233 248 L248 280 L266 271 L251 241 L280 239 Z"
        fill="var(--poster-orange)"
      />
    </Canvas>
  );
}
