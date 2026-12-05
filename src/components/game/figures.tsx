import type { CSSProperties } from "react";
import { BG_ART, FOE_ART, HERO_ART } from "./art";
import { FOE_SVG } from "./svgfoes";

type Tone = { body: string; trim: string; cloth: string; skin: string; glow: string };

const bronze: Tone = { body: "#c4893a", trim: "#8a5a28", cloth: "#1f8f86", skin: "#e6c3a1", glow: "#7ef0e4" };
const crimson: Tone = { body: "#8e2f38", trim: "#4a1c24", cloth: "#2a1216", skin: "#e7c2a4", glow: "#f0d78c" };
const violet: Tone = { body: "#3a2158", trim: "#1b1030", cloth: "#241433", skin: "#d7c4b0", glow: "#b6f27a" };
const ember: Tone = { body: "#2e4f63", trim: "#17303d", cloth: "#14343a", skin: "#efd3b4", glow: "#ffb15a" };
const moss: Tone = { body: "#6d8f4e", trim: "#2f4a28", cloth: "#1d3320", skin: "#d7e2b8", glow: "#e8ff8a" };
const tide: Tone = { body: "#6f8ea3", trim: "#2c4454", cloth: "#1a3038", skin: "#c9ddd4", glow: "#9be7ff" };
const bone: Tone = { body: "#d7d0c4", trim: "#8a8174", cloth: "#3a342c", skin: "#efe8dc", glow: "#8fd0ff" };
const ash: Tone = { body: "#5c463c", trim: "#2a1c18", cloth: "#3a201c", skin: "#e4cbb6", glow: "#ff7a4a" };
const slime: Tone = { body: "#7d6ad4", trim: "#3e2f78", cloth: "#2a2148", skin: "#d9d0ff", glow: "#c8ff6a" };
const gold: Tone = { body: "#e0b15a", trim: "#7a5418", cloth: "#2a2112", skin: "#f0e2c4", glow: "#fff1b8" };
const beast: Tone = { body: "#7fafc8", trim: "#35586a", cloth: "#1b333e", skin: "#d5e7ef", glow: "#ff5d5d" };

const stroke = { stroke: "#140e0a", strokeWidth: 3, strokeLinejoin: "round" as const };

function Biped({
  tone,
  gear,
  horns,
  crown,
  small,
}: {
  tone: Tone;
  gear?: string;
  horns?: boolean;
  crown?: boolean;
  small?: boolean;
}) {
  return (
    <svg viewBox={small ? "40 40 150 230" : "0 0 220 300"} className="figure" aria-hidden>
      <ellipse cx="112" cy="282" rx="58" ry="10" fill="rgba(0,0,0,.35)" />
      <path d="M70 118 C36 176 46 252 74 274 L132 274 C156 214 150 160 126 116 Z" fill={tone.cloth} {...stroke} />
      <path d="M90 196 L80 270 L104 270 L108 196 Z" fill={tone.trim} {...stroke} />
      <path d="M114 196 L120 270 L146 270 L132 194 Z" fill={tone.body} {...stroke} />
      <path d="M84 108 L154 122 L142 202 L88 198 Z" fill={tone.body} {...stroke} />
      <path d="M96 128 L78 168 L92 176 L112 140 Z" fill={tone.trim} {...stroke} />
      <path d="M142 128 L184 158 L172 174 L132 148 Z" fill={tone.trim} {...stroke} />
      <circle cx="126" cy="84" r="28" fill={tone.skin} {...stroke} />
      <path d="M100 74 Q126 46 156 78 L150 98 Q126 74 104 98 Z" fill={tone.trim} {...stroke} />
      <rect x="132" y="80" width="16" height="6" rx="2" fill={tone.glow} />
      {horns && (
        <>
          <path d="M108 62 L96 28 L118 58 Z" fill={tone.trim} {...stroke} />
          <path d="M140 58 L156 24 L150 66 Z" fill={tone.trim} {...stroke} />
        </>
      )}
      {crown && <path d="M104 58 L114 28 L126 52 L138 24 L150 58 Z" fill={gold.glow} {...stroke} />}
      {gear === "shield" && (
        <>
          <circle cx="176" cy="176" r="32" fill={tone.cloth} {...stroke} />
          <path d="M176 156 L188 186 L164 186 Z" fill={tone.glow} {...stroke} />
          <path d="M146 118 L210 96 L202 114 L150 134 Z" fill="#d7dde0" {...stroke} />
        </>
      )}
      {gear === "dual" && (
        <>
          <path d="M150 140 L214 118 L210 130 L148 154 Z" fill="#d9dde2" {...stroke} />
          <path d="M78 150 L20 176 L28 188 L86 164 Z" fill="#d9dde2" {...stroke} />
        </>
      )}
      {gear === "hood" && <path d="M96 92 Q126 40 160 96 L150 120 Q126 96 104 122 Z" fill={tone.cloth} {...stroke} />}
      {gear === "staff" && (
        <>
          <path d="M168 120 L184 250 L172 250 L158 126 Z" fill={tone.trim} {...stroke} />
          <circle cx="176" cy="104" r="16" fill={tone.glow} {...stroke} />
        </>
      )}
      {gear === "bow" && (
        <>
          <path d="M168 120 Q210 170 168 230" fill="none" stroke={tone.trim} strokeWidth="4" />
          <path d="M168 124 L168 226" stroke={tone.glow} strokeWidth="2" />
        </>
      )}
      {gear === "axe" && <path d="M156 116 L196 100 L208 140 L176 150 L168 210 L156 210 Z" fill="#cfd6dc" {...stroke} />}
      {gear === "trident" && <path d="M160 108 L168 230 L156 230 L150 120 L140 100 L156 112 L172 96 Z" fill="#b7c6c8" {...stroke} />}
    </svg>
  );
}

function Wolf({ tone, spikes, bulky }: { tone: Tone; spikes?: boolean; bulky?: boolean }) {
  const y = bulky ? 20 : 40;
  return (
    <svg viewBox="0 0 280 220" className="figure" aria-hidden>
      <ellipse cx="140" cy="200" rx="90" ry="12" fill="rgba(0,0,0,.35)" />
      <path d="M40 150 L70 80 L150 70 L210 96 L230 150 L180 168 L70 170 Z" fill={tone.body} {...stroke} transform={`translate(0 ${y - 40})`} />
      <path d="M200 96 L250 70 L236 120 Z" fill={tone.trim} {...stroke} transform={`translate(0 ${y - 40})`} />
      <path d="M226 108 L268 124 L240 132 Z" fill={tone.skin} {...stroke} transform={`translate(0 ${y - 40})`} />
      <circle cx="236" cy={92 + (y - 40)} r="5" fill={tone.glow} />
      <path d="M48 120 C20 100 16 150 46 156 Z" fill={tone.cloth} {...stroke} transform={`translate(0 ${y - 40})`} />
      {[70, 110, 160, 200].map((x) => (
        <path key={x} d={`M${x} 160 L${x - 8} 198 L${x + 14} 198 L${x + 10} 160 Z`} fill={tone.trim} {...stroke} />
      ))}
      {spikes && (
        <path d="M90 78 L100 40 L112 78 L130 36 L142 80 L160 44 L168 86" fill="none" stroke={tone.glow} strokeWidth="6" />
      )}
    </svg>
  );
}

function Plant({ tone }: { tone: Tone }) {
  return (
    <svg viewBox="0 0 220 300" className="figure" aria-hidden>
      <ellipse cx="110" cy="282" rx="50" ry="10" fill="rgba(0,0,0,.35)" />
      <path d="M110 270 C70 220 60 160 90 120 C70 150 50 140 40 110 C80 120 90 90 110 70 C130 90 150 120 180 108 C160 150 150 150 130 120 C160 170 150 230 110 270 Z" fill={tone.body} {...stroke} />
      <circle cx="110" cy="150" r="28" fill={tone.trim} {...stroke} />
      <path d="M90 150 Q110 132 130 150 Q110 168 90 150 Z" fill="#1a120e" />
      <circle cx="122" cy="146" r="4" fill={tone.glow} />
    </svg>
  );
}

function Beetle({ tone, teeth }: { tone: Tone; teeth?: boolean }) {
  return (
    <svg viewBox="0 0 240 200" className="figure" aria-hidden>
      <ellipse cx="120" cy="178" rx="70" ry="10" fill="rgba(0,0,0,.35)" />
      <ellipse cx="120" cy="110" rx="78" ry="52" fill={tone.body} {...stroke} />
      <path d="M120 62 L120 160" stroke="#140e0a" strokeWidth="3" />
      <circle cx="70" cy="100" r="16" fill={tone.trim} {...stroke} />
      <circle cx="168" cy="96" r="8" fill={tone.glow} />
      <circle cx="148" cy="96" r="8" fill={tone.glow} />
      {teeth && <path d="M150 120 L160 146 L170 120 L180 146 L190 118" fill="none" stroke="#f4efe4" strokeWidth="4" />}
      {[40, 70, 150, 190].map((x) => (
        <path key={x} d={`M${x} 140 L${x - 6} 176 L${x + 16} 176 Z`} fill={tone.trim} {...stroke} />
      ))}
    </svg>
  );
}

function Wisp() {
  return (
    <svg viewBox="0 0 160 180" className="figure" aria-hidden>
      <ellipse cx="80" cy="150" rx="28" ry="8" fill="rgba(0,0,0,.25)" />
      <path d="M80 40 C110 50 120 90 100 120 C90 150 70 150 60 120 C40 90 50 50 80 40 Z" fill="#d6f27a" stroke="#140e0a" strokeWidth="3" />
      <circle cx="80" cy="86" r="10" fill="#143018" />
      <circle cx="84" cy="84" r="3" fill="#f7ffd4" />
    </svg>
  );
}

function Blob({ tone }: { tone: Tone }) {
  return (
    <svg viewBox="0 0 220 200" className="figure" aria-hidden>
      <ellipse cx="110" cy="176" rx="70" ry="12" fill="rgba(0,0,0,.3)" />
      <path d="M40 140 Q30 70 90 60 Q120 20 160 64 Q200 70 186 140 Q150 180 70 170 Z" fill={tone.body} {...stroke} />
      <circle cx="90" cy="100" r="10" fill="#1a1028" />
      <circle cx="130" cy="96" r="10" fill="#1a1028" />
      <circle cx="134" cy="94" r="3" fill={tone.glow} />
      <path d="M96 126 Q112 140 132 124" fill="none" stroke="#1a1028" strokeWidth="3" />
    </svg>
  );
}

function Serpent({ tone }: { tone: Tone }) {
  return (
    <svg viewBox="0 0 300 220" className="figure" aria-hidden>
      <ellipse cx="150" cy="200" rx="100" ry="12" fill="rgba(0,0,0,.35)" />
      <path d="M30 160 C80 120 40 80 110 90 C160 98 140 150 200 130 C250 112 230 70 270 60" fill="none" stroke={tone.body} strokeWidth="36" strokeLinecap="round" />
      <path d="M30 160 C80 120 40 80 110 90 C160 98 140 150 200 130 C250 112 230 70 270 60" fill="none" stroke="#140e0a" strokeWidth="40" strokeLinecap="round" opacity=".35" />
      <circle cx="262" cy="58" r="28" fill={tone.body} {...stroke} />
      <circle cx="274" cy="52" r="6" fill={tone.glow} />
      <path d="M250 40 L262 18 L274 42" fill={tone.trim} {...stroke} />
      <path d="M246 66 L270 78 L250 74 Z" fill="#f4efe4" />
    </svg>
  );
}

function Golem({ tone }: { tone: Tone }) {
  return (
    <svg viewBox="0 0 220 300" className="figure" aria-hidden>
      <ellipse cx="110" cy="284" rx="60" ry="10" fill="rgba(0,0,0,.35)" />
      <path d="M58 120 L162 110 L176 250 L44 250 Z" fill={tone.body} {...stroke} />
      <rect x="78" y="52" width="70" height="58" rx="8" fill={tone.trim} {...stroke} />
      <rect x="96" y="74" width="34" height="8" fill={tone.glow} />
      <path d="M40 140 L20 210 L48 214 L70 150 Z" fill={tone.trim} {...stroke} />
      <path d="M160 140 L196 200 L176 214 L150 156 Z" fill={tone.trim} {...stroke} />
      <path d="M70 150 L110 170 L150 148" fill="none" stroke={tone.glow} strokeWidth="4" />
    </svg>
  );
}

function Wraith({ tone }: { tone: Tone }) {
  return (
    <svg viewBox="0 0 220 300" className="figure" aria-hidden>
      <ellipse cx="110" cy="282" rx="50" ry="10" fill="rgba(0,0,0,.35)" />
      <path d="M70 120 C60 200 50 250 80 280 L110 240 L140 280 C180 240 168 180 150 120 Z" fill={tone.cloth} {...stroke} />
      <circle cx="112" cy="108" r="32" fill={tone.trim} {...stroke} />
      <path d="M86 96 L104 52 L116 90 L128 44 L146 100 Z" fill={gold.body} {...stroke} />
      <rect x="96" y="102" width="34" height="8" fill={tone.glow} />
      <path d="M150 150 L196 186 L176 196 L142 164 Z" fill={tone.body} {...stroke} />
    </svg>
  );
}

const ol = { stroke: "#120c0a", strokeWidth: 3, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

function GroundShadow({ rx = 64 }: { rx?: number }) {
  return <ellipse cx="112" cy="284" rx={rx} ry="9" fill="rgba(0,0,0,.4)" />;
}

/** Араш — Страж: тяжёлая броня, рогатый шлем, башенный щит с клыком. */
function GuardHero() {
  return (
    <svg viewBox="0 0 220 300" className="figure" aria-hidden>
      <defs>
        <linearGradient id="gd-steel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#d3dce2" />
          <stop offset="1" stopColor="#6a7782" />
        </linearGradient>
        <linearGradient id="gd-bronze" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#eab257" />
          <stop offset="1" stopColor="#965f28" />
        </linearGradient>
        <linearGradient id="gd-cloth" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#27ada0" />
          <stop offset="1" stopColor="#10514b" />
        </linearGradient>
      </defs>
      <GroundShadow rx={70} />
      <path d="M86 116 C42 168 36 240 60 272 L110 264 L114 132 Z" fill="url(#gd-cloth)" {...ol} />
      <path d="M86 202 L84 270 L113 270 L115 206 Z" fill="url(#gd-bronze)" {...ol} />
      <path d="M119 206 L121 270 L151 270 L145 202 Z" fill="url(#gd-bronze)" {...ol} />
      <path d="M78 268 L117 268 L119 281 L74 281 Z" fill="#3a2a1c" {...ol} />
      <path d="M119 268 L157 268 L162 281 L117 281 Z" fill="#3a2a1c" {...ol} />
      <path d="M80 112 L152 110 L162 168 L148 212 L86 214 L72 168 Z" fill="url(#gd-bronze)" {...ol} />
      <path d="M94 126 L140 124 L146 162 L116 190 L90 162 Z" fill="#7a4d22" opacity=".5" />
      <rect x="84" y="198" width="66" height="14" rx="4" fill="#3a2a1c" {...ol} />
      <rect x="108" y="198" width="18" height="14" rx="3" fill="#f0cf7a" {...ol} />
      <path d="M104 134 L130 134 L117 174 Z" fill="#f4e8c0" {...ol} />
      <path d="M72 126 L54 170 L74 180 L92 138 Z" fill="url(#gd-bronze)" {...ol} />
      <path d="M58 172 L30 112 L42 106 L76 166 Z" fill="#e3eaee" {...ol} />
      <rect x="50" y="164" width="30" height="8" rx="3" fill="#3a2a1c" {...ol} transform="rotate(-24 65 168)" />
      <ellipse cx="80" cy="118" rx="22" ry="17" fill="url(#gd-steel)" {...ol} />
      <ellipse cx="152" cy="116" rx="22" ry="17" fill="url(#gd-steel)" {...ol} />
      <path d="M97 70 C78 58 74 36 88 22 C88 42 100 52 110 60 Z" fill="#f1e7cd" {...ol} />
      <path d="M135 66 C156 56 162 34 148 20 C148 40 138 50 126 58 Z" fill="#f1e7cd" {...ol} />
      <circle cx="116" cy="86" r="27" fill="url(#gd-steel)" {...ol} />
      <rect x="100" y="80" width="40" height="10" rx="4" fill="#0b1514" />
      <rect x="123" y="82" width="14" height="5" rx="2" fill="#7ef0e4" />
      <path d="M178 118 L212 130 L210 194 L178 244 L146 194 L144 130 Z" fill="url(#gd-cloth)" stroke="#eab257" strokeWidth="6" strokeLinejoin="round" />
      <path d="M178 118 L212 130 L210 194 L178 244 L146 194 L144 130 Z" fill="none" {...ol} />
      <circle cx="178" cy="172" r="15" fill="#f0cf7a" {...ol} />
      <path d="M170 160 L186 160 L178 186 Z" fill="#8a5a28" {...ol} />
      <path d="M146 128 L158 166 L174 160 L160 120 Z" fill="url(#gd-bronze)" {...ol} />
    </svg>
  );
}

/** Лиара — Жрец: светлые одежды, нимб, булава и парящий огонёк исцеления. */
function PriestHero() {
  return (
    <svg viewBox="0 0 220 300" className="figure" aria-hidden>
      <defs>
        <linearGradient id="pr-robe" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f4ecd6" />
          <stop offset="1" stopColor="#b5a584" />
        </linearGradient>
        <radialGradient id="pr-halo" cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#fff3b0" stopOpacity=".85" />
          <stop offset="1" stopColor="#fff3b0" stopOpacity="0" />
        </radialGradient>
      </defs>
      <GroundShadow rx={60} />
      <ellipse cx="116" cy="70" rx="46" ry="46" fill="url(#pr-halo)" />
      <path d="M90 112 L146 112 L170 276 L58 276 Z" fill="url(#pr-robe)" {...ol} />
      <path d="M116 120 L116 276" stroke="#8a7a58" strokeWidth="3" opacity=".6" />
      <path d="M88 150 L146 150 L142 164 L92 164 Z" fill="#3f7fa6" {...ol} />
      <path d="M62 262 L170 262" stroke="#e6b64a" strokeWidth="6" />
      <path d="M96 124 L70 160 L80 174 L102 142 Z" fill="url(#pr-robe)" {...ol} />
      <path d="M140 124 L176 150 L170 168 L148 154 L132 138 Z" fill="url(#pr-robe)" {...ol} />
      <circle cx="174" cy="164" r="9" fill="#e6bf93" {...ol} />
      <rect x="170" y="100" width="8" height="178" rx="4" fill="#7a4d22" {...ol} />
      <circle cx="174" cy="92" r="17" fill="#f0cf7a" {...ol} />
      <path d="M174 80 L174 104 M162 92 L186 92" stroke="#7a4d22" strokeWidth="4" strokeLinecap="round" />
      <circle cx="116" cy="88" r="23" fill="#e6bf93" {...ol} />
      <path d="M94 82 C96 62 136 62 138 82 C130 74 102 74 94 82 Z" fill="#d9c9a0" {...ol} />
      <ellipse cx="116" cy="54" rx="26" ry="8" fill="none" stroke="#f0cf7a" strokeWidth="5" />
      <circle cx="126" cy="90" r="3.2" fill="#2a3c4a" />
      <circle cx="107" cy="90" r="3.2" fill="#2a3c4a" />
      <path d="M108 100 Q116 105 124 100" fill="none" stroke="#7a4d22" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="50" cy="120" r="9" fill="#fff3b0" {...ol} />
      <circle cx="34" cy="160" r="6" fill="#ffffff" {...ol} />
    </svg>
  );
}

/** Кай — Охотник: капюшон, зелёный плащ, длинный лук и колчан. */
function HunterHero() {
  return (
    <svg viewBox="0 0 220 300" className="figure" aria-hidden>
      <defs>
        <linearGradient id="hn-cloak" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4e8a4a" />
          <stop offset="1" stopColor="#1f3d24" />
        </linearGradient>
        <linearGradient id="hn-leather" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a8703a" />
          <stop offset="1" stopColor="#5e3a1c" />
        </linearGradient>
      </defs>
      <GroundShadow rx={62} />
      <path d="M92 110 C56 150 50 230 66 274 L112 266 L114 126 Z" fill="url(#hn-cloak)" {...ol} />
      <rect x="64" y="104" width="16" height="70" rx="6" fill="url(#hn-leather)" {...ol} transform="rotate(-18 72 140)" />
      <path d="M70 100 L74 84 M76 102 L84 86" stroke="#e8d8a8" strokeWidth="4" strokeLinecap="round" />
      <path d="M96 200 L92 272 L118 272 L120 206 Z" fill="#3a2a1c" {...ol} />
      <path d="M124 206 L128 272 L156 272 L148 200 Z" fill="#3a2a1c" {...ol} />
      <path d="M86 268 L120 268 L122 281 L82 281 Z" fill="#1a110a" {...ol} />
      <path d="M124 268 L160 268 L164 281 L122 281 Z" fill="#1a110a" {...ol} />
      <path d="M92 112 L142 112 L148 172 L142 208 L98 208 L90 170 Z" fill="url(#hn-leather)" {...ol} />
      <rect x="96" y="190" width="46" height="12" rx="4" fill="#2a1a0c" {...ol} />
      <path d="M98 126 L136 126 L120 168 Z" fill="#7a4d22" opacity=".5" />
      <path d="M140 122 L178 140 L186 152 L172 158 L152 148 L134 138 Z" fill="#d9ad84" {...ol} />
      <path d="M100 124 L78 156 L96 168 L110 140 Z" fill="url(#hn-leather)" {...ol} />
      <path d="M176 60 C214 100 214 190 176 236" fill="none" stroke="#7a4d22" strokeWidth="9" strokeLinecap="round" />
      <path d="M176 60 C214 100 214 190 176 236" fill="none" stroke="#120c0a" strokeWidth="3" strokeLinecap="round" opacity=".5" />
      <path d="M176 62 L176 234" stroke="#e8e2c8" strokeWidth="2" />
      <path d="M118 150 L206 148" stroke="#c8c2a8" strokeWidth="3" strokeLinecap="round" />
      <path d="M200 142 L214 148 L200 154 Z" fill="#dfe6ea" {...ol} />
      <path d="M92 76 C88 46 144 44 140 76 L136 96 L96 96 Z" fill="url(#hn-cloak)" {...ol} />
      <path d="M100 76 C100 62 132 62 132 76 L130 94 L102 94 Z" fill="#0f1a10" />
      <circle cx="124" cy="82" r="14" fill="#e0b78e" {...ol} />
      <path d="M108 76 C112 66 134 66 138 76 L136 80 L108 80 Z" fill="#1f3d24" {...ol} />
      <circle cx="129" cy="84" r="3" fill="#2a1a0c" />
      <path d="M126 46 L134 22 L142 50" fill="#c84c3c" {...ol} />
    </svg>
  );
}

/** Тао — Монах: бритая голова, оранжевое одеяние, обмотанные кулаки, чётки. */
function MonkHero() {
  return (
    <svg viewBox="0 0 220 300" className="figure" aria-hidden>
      <defs>
        <linearGradient id="mk-robe" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f08a3c" />
          <stop offset="1" stopColor="#9c4a1c" />
        </linearGradient>
        <linearGradient id="mk-wrap" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f2ead2" />
          <stop offset="1" stopColor="#bfb28c" />
        </linearGradient>
      </defs>
      <GroundShadow rx={60} />
      <path d="M96 204 L84 272 L112 274 L116 208 Z" fill="#5e2e14" {...ol} />
      <path d="M122 208 L132 274 L162 270 L148 202 Z" fill="#5e2e14" {...ol} />
      <path d="M78 270 L114 272 L116 282 L74 282 Z" fill="#120c0a" {...ol} />
      <path d="M130 272 L166 268 L170 280 L128 282 Z" fill="#120c0a" {...ol} />
      <path d="M90 112 L144 112 L152 176 L146 214 L92 214 L84 176 Z" fill="url(#mk-robe)" {...ol} />
      <path d="M96 112 L128 160 L144 112" fill="#e6bf93" {...ol} />
      <rect x="88" y="188" width="60" height="14" rx="4" fill="#3a1a0a" {...ol} />
      <path d="M100 122 C84 140 96 168 116 170 C136 168 142 140 128 122" fill="none" stroke="#7a4d22" strokeWidth="3" />
      <circle cx="104" cy="138" r="3.6" fill="#7a4d22" /><circle cx="98" cy="150" r="3.6" fill="#7a4d22" /><circle cx="104" cy="162" r="3.6" fill="#7a4d22" />
      <path d="M96 126 L66 152 L58 172 L76 178 L90 160 L104 140 Z" fill="url(#mk-robe)" {...ol} />
      <circle cx="62" cy="178" r="13" fill="url(#mk-wrap)" {...ol} />
      <path d="M140 124 L176 140 L190 150 L180 164 L162 156 L136 142 Z" fill="url(#mk-robe)" {...ol} />
      <circle cx="190" cy="154" r="14" fill="url(#mk-wrap)" {...ol} />
      <path d="M52 168 L72 188 M184 144 L198 166" stroke="#8a7a58" strokeWidth="2.5" />
      <circle cx="118" cy="86" r="23" fill="#e6bf93" {...ol} />
      <path d="M96 76 C100 60 136 60 140 76 L138 82 L96 82 Z" fill="#c43c32" {...ol} />
      <circle cx="127" cy="90" r="3.2" fill="#2a1a0c" />
      <circle cx="108" cy="90" r="3.2" fill="#2a1a0c" />
      <path d="M110 102 Q118 106 126 102" fill="none" stroke="#7a4d22" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

/** Морвен — Некромант: рваная ряса, посох с зелёным черепом и парящие кости. */
function NecroHero() {
  return (
    <svg viewBox="0 0 220 300" className="figure" aria-hidden>
      <defs>
        <linearGradient id="nc-robe" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3a3d4a" />
          <stop offset="1" stopColor="#14151c" />
        </linearGradient>
        <radialGradient id="nc-glow" cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#7dff8a" stopOpacity=".8" />
          <stop offset="1" stopColor="#7dff8a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <GroundShadow rx={62} />
      <path d="M92 108 L144 108 L176 278 L52 278 L66 262 L78 280 L96 264 L114 282 L132 264 L150 280 L164 262 Z" fill="url(#nc-robe)" {...ol} />
      <path d="M116 120 L118 270" stroke="#0a0a10" strokeWidth="3" opacity=".7" />
      <path d="M94 150 L140 150 L136 164 L98 164 Z" fill="#6a2a8a" {...ol} />
      <circle cx="117" cy="157" r="6" fill="#7dff8a" {...ol} />
      <path d="M142 122 L176 148 L170 166 L150 154 L132 138 Z" fill="url(#nc-robe)" {...ol} />
      <circle cx="172" cy="164" r="9" fill="#cfd6c2" {...ol} />
      <path d="M98 122 L72 156 L82 172 L104 142 Z" fill="url(#nc-robe)" {...ol} />
      <rect x="170" y="64" width="8" height="214" rx="4" fill="#d8d2b8" {...ol} />
      <circle cx="174" cy="52" r="30" fill="url(#nc-glow)" />
      <path d="M160 52 C160 34 188 34 188 52 L186 62 L162 62 Z" fill="#e8e2c8" {...ol} />
      <circle cx="168" cy="50" r="4" fill="#0a0a10" /><circle cx="180" cy="50" r="4" fill="#0a0a10" />
      <path d="M118 36 C84 38 82 84 92 106 L144 106 C154 84 152 38 118 36 Z" fill="url(#nc-robe)" {...ol} />
      <path d="M118 52 C100 54 100 88 106 100 L132 100 C138 88 136 54 118 52 Z" fill="#0a0a10" />
      <circle cx="110" cy="80" r="4" fill="#7dff8a" /><circle cx="127" cy="80" r="4" fill="#7dff8a" />
      <circle cx="110" cy="80" r="11" fill="url(#nc-glow)" /><circle cx="127" cy="80" r="11" fill="url(#nc-glow)" />
      <path d="M50 120 C46 108 62 104 64 116 L60 128 L52 128 Z" fill="#e8e2c8" {...ol} />
      <path d="M32 164 L46 156 M36 156 L44 168" stroke="#e8e2c8" strokeWidth="5" strokeLinecap="round" />
      <circle cx="196" cy="110" r="5" fill="#7dff8a" opacity=".8" />
    </svg>
  );
}

/** Рея — Клинок: лёгкая дуэлянтка, два изогнутых сабли, длинный алый шарф. */
function BladeHero() {
  return (
    <svg viewBox="0 0 220 300" className="figure" aria-hidden>
      <defs>
        <linearGradient id="bd-red" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d0525a" />
          <stop offset="1" stopColor="#72232c" />
        </linearGradient>
        <linearGradient id="bd-steel" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8e9aa3" />
          <stop offset="1" stopColor="#eef3f6" />
        </linearGradient>
      </defs>
      <GroundShadow rx={60} />
      <path d="M102 112 C70 120 44 112 18 150 C40 140 62 150 80 146 C96 142 108 128 112 118 Z" fill="#e7584c" {...ol} />
      <path d="M100 204 L72 272 L96 278 L118 214 Z" fill="#2a1216" {...ol} />
      <path d="M120 206 L142 238 L156 276 L180 270 L158 222 L134 196 Z" fill="#2a1216" {...ol} />
      <path d="M62 270 L98 276 L96 284 L58 282 Z" fill="#120c0a" {...ol} />
      <path d="M152 272 L186 266 L190 278 L150 284 Z" fill="#120c0a" {...ol} />
      <path d="M92 112 L138 114 L142 160 L132 206 L98 206 L90 160 Z" fill="url(#bd-red)" {...ol} />
      <path d="M92 150 L140 160" stroke="#120c0a" strokeWidth="9" />
      <rect x="94" y="192" width="40" height="12" rx="4" fill="#120c0a" />
      <circle cx="114" cy="198" r="5" fill="#f0cf7a" />
      <path d="M96 124 L66 152 L58 170 L72 176 L84 160 L102 140 Z" fill="#e5bd9d" {...ol} />
      <path d="M62 170 C26 134 22 96 44 66 C40 100 52 130 78 162 Z" fill="url(#bd-steel)" {...ol} />
      <path d="M134 126 L172 138 L180 152 L166 156 L150 146 L128 140 Z" fill="#e5bd9d" {...ol} />
      <path d="M168 148 C190 128 208 100 214 64 C220 104 206 140 182 166 Z" fill="url(#bd-steel)" {...ol} />
      <rect x="160" y="146" width="20" height="8" rx="3" fill="#f0cf7a" {...ol} transform="rotate(-30 170 150)" />
      <path d="M96 78 C84 60 96 40 120 40 C142 40 150 60 142 78 Z" fill="#2b1218" {...ol} />
      <path d="M92 62 C70 56 56 72 52 96 C66 84 80 82 94 84 Z" fill="#2b1218" {...ol} />
      <circle cx="118" cy="88" r="22" fill="#e9c6a6" {...ol} />
      <path d="M96 78 C108 66 130 66 142 78 L140 88 L96 88 Z" fill="#2b1218" {...ol} />
      <rect x="96" y="84" width="46" height="9" rx="4" fill="#120c0a" />
      <rect x="122" y="86" width="14" height="4" rx="2" fill="#f5d88a" />
    </svg>
  );
}

/** Нил — Тень: капюшон, плащ, зелёные глаза, два ядовитых кинжала. */
function ShadowHero() {
  return (
    <svg viewBox="0 0 220 300" className="figure" aria-hidden>
      <defs>
        <linearGradient id="sh-cloak" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4d2e78" />
          <stop offset="1" stopColor="#1c1030" />
        </linearGradient>
        <radialGradient id="sh-glow" cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#b6f27a" stopOpacity=".9" />
          <stop offset="1" stopColor="#b6f27a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <GroundShadow rx={66} />
      <path d="M116 38 C80 40 66 84 70 118 C50 170 34 230 48 276 L70 262 L84 282 L104 264 L124 284 L142 262 L164 280 L178 232 C176 176 162 140 152 112 C160 74 148 40 116 38 Z" fill="url(#sh-cloak)" {...ol} />
      <path d="M116 56 C92 60 86 84 90 110 C102 98 132 98 144 110 C148 84 140 60 116 56 Z" fill="#0a0612" />
      <ellipse cx="104" cy="88" rx="8" ry="4" fill="#b6f27a" />
      <ellipse cx="130" cy="88" rx="8" ry="4" fill="#b6f27a" />
      <circle cx="104" cy="88" r="14" fill="url(#sh-glow)" />
      <circle cx="130" cy="88" r="14" fill="url(#sh-glow)" />
      <path d="M92 120 L140 120 L136 134 L96 134 Z" fill="#1c1030" {...ol} />
      <path d="M84 152 L150 150" stroke="#120c0a" strokeWidth="10" />
      <rect x="96" y="144" width="12" height="16" rx="3" fill="#7bd05a" {...ol} />
      <rect x="114" y="144" width="12" height="16" rx="3" fill="#b6f27a" {...ol} />
      <path d="M142 128 L176 148 L184 166 L170 170 L152 158 L134 144 Z" fill="#cdb8a2" {...ol} />
      <path d="M172 166 L206 112 L214 118 L184 176 Z" fill="#dfe8ee" {...ol} />
      <path d="M206 112 L214 118 L210 130" fill="#b6f27a" {...ol} />
      <path d="M96 130 L64 160 L58 180 L76 184 L90 164 L100 146 Z" fill="#cdb8a2" {...ol} />
      <path d="M62 182 L34 138 L44 132 L78 176 Z" fill="#dfe8ee" {...ol} />
      <path d="M34 138 L44 132 L40 122" fill="#b6f27a" {...ol} />
      <circle cx="46" cy="112" r="4" fill="#b6f27a" opacity=".8" />
      <circle cx="206" cy="100" r="4" fill="#b6f27a" opacity=".8" />
    </svg>
  );
}

/** Соль — Чародей: остроконечная шляпа, посох с орбой и три парящих огонька. */
function MageHero() {
  return (
    <svg viewBox="0 0 220 300" className="figure" aria-hidden>
      <defs>
        <linearGradient id="mg-robe" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3f7fa6" />
          <stop offset="1" stopColor="#173a52" />
        </linearGradient>
        <radialGradient id="mg-orb" cx=".4" cy=".35" r=".7">
          <stop offset="0" stopColor="#f0ffff" />
          <stop offset=".5" stopColor="#6fe4f2" />
          <stop offset="1" stopColor="#1c8ea6" />
        </radialGradient>
        <radialGradient id="mg-halo" cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#7ef0e4" stopOpacity=".6" />
          <stop offset="1" stopColor="#7ef0e4" stopOpacity="0" />
        </radialGradient>
      </defs>
      <GroundShadow rx={62} />
      <path d="M90 112 L146 112 L176 276 L52 276 Z" fill="url(#mg-robe)" {...ol} />
      <path d="M116 120 L120 276" stroke="#0f2432" strokeWidth="3" opacity=".6" />
      <path d="M92 150 L76 276 M142 150 L162 276" stroke="#0f2432" strokeWidth="3" opacity=".45" />
      <path d="M56 262 L176 262" stroke="#f0cf7a" strokeWidth="6" />
      <path d="M84 140 L150 140 L146 158 L88 158 Z" fill="#f0cf7a" {...ol} />
      <circle cx="117" cy="149" r="6" fill="#6fe4f2" {...ol} />
      <path d="M142 124 L174 152 L168 168 L150 156 L132 140 Z" fill="url(#mg-robe)" {...ol} />
      <circle cx="172" cy="164" r="9" fill="#e6bf93" {...ol} />
      <path d="M96 124 L74 156 L84 170 L104 142 Z" fill="url(#mg-robe)" {...ol} />
      <rect x="176" y="64" width="8" height="214" rx="4" fill="#7a4d22" {...ol} />
      <circle cx="180" cy="56" r="34" fill="url(#mg-halo)" />
      <circle cx="180" cy="56" r="15" fill="url(#mg-orb)" {...ol} />
      <path d="M164 70 L180 80 L196 70" fill="none" stroke="#f0cf7a" strokeWidth="5" strokeLinecap="round" />
      <circle cx="116" cy="88" r="23" fill="#e6bf93" {...ol} />
      <path d="M96 100 C100 130 132 130 136 100 C124 112 108 112 96 100 Z" fill="#f2efe6" {...ol} />
      <path d="M86 78 L112 14 L148 78 Z" fill="url(#mg-robe)" {...ol} />
      <ellipse cx="116" cy="78" rx="44" ry="10" fill="#173a52" {...ol} />
      <path d="M100 70 L128 70" stroke="#f0cf7a" strokeWidth="5" />
      <circle cx="116" cy="40" r="5" fill="#f0cf7a" {...ol} />
      <circle cx="126" cy="88" r="3.5" fill="#12323f" />
      <circle cx="108" cy="88" r="3.5" fill="#12323f" />
      <circle cx="50" cy="104" r="9" fill="#ffe46a" {...ol} />
      <circle cx="30" cy="150" r="6" fill="#ffffff" {...ol} />
      <circle cx="74" cy="60" r="7" fill="#ffe46a" {...ol} />
    </svg>
  );
}

const LOOK: Record<string, { node: "biped" | "wolf" | "plant" | "beetle" | "wisp" | "blob" | "serpent" | "golem" | "wraith"; tone: Tone; gear?: string; horns?: boolean; crown?: boolean; spikes?: boolean; bulky?: boolean; teeth?: boolean; small?: boolean }> = {
  guard: { node: "biped", tone: bronze, gear: "shield" },
  blade: { node: "biped", tone: crimson, gear: "dual" },
  shadow: { node: "biped", tone: violet, gear: "hood" },
  mage: { node: "biped", tone: ember, gear: "staff" },
  wolf: { node: "wolf", tone: moss },
  vine: { node: "plant", tone: moss },
  beetle: { node: "beetle", tone: gold },
  wisp: { node: "wisp", tone: moss },
  elite1: { node: "wolf", tone: moss, spikes: true, bulky: true },
  boss1: { node: "wolf", tone: beast, spikes: true, bulky: true },
  drown: { node: "biped", tone: tide, gear: "trident" },
  slime: { node: "blob", tone: slime },
  archer: { node: "biped", tone: bone, gear: "bow" },
  thrall: { node: "biped", tone: tide, small: true },
  elite2: { node: "biped", tone: tide, gear: "trident", crown: true },
  boss2: { node: "serpent", tone: tide },
  ash: { node: "biped", tone: ash, gear: "axe" },
  imp: { node: "biped", tone: ember, horns: true, small: true },
  golem: { node: "golem", tone: ash },
  elite3: { node: "biped", tone: ash, gear: "axe", crown: true },
  boss3: { node: "wraith", tone: gold },
  mimic: { node: "beetle", tone: gold, teeth: true },
};

export function Figure({ id, flip }: { id: string; flip?: boolean }) {
  const heroSrc = HERO_ART[id];
  if (heroSrc) {
    return (
      <div className="fig art hero">
        <img className="figure art-img" src={heroSrc} alt="" draggable={false} />
      </div>
    );
  }
  const drawn = FOE_SVG[id];
  if (drawn) {
    const big = id === "boss6" || id === "boss7" || id === "raid6" || id === "raid7" ? 1.25 : id === "elite6" || id === "elite7" ? 1.1 : 1;
    return (
      <div className={flip ? "fig art flip" : "fig art"} style={{ "--s": big } as CSSProperties}>
        {drawn()}
      </div>
    );
  }
  const art = FOE_ART[id];
  if (art) {
    return (
      <div className={art.mirror ? "fig art flip" : "fig art"} style={art.scale ? ({ "--s": art.scale } as CSSProperties) : undefined}>
        <img className="figure art-img" src={art.src} alt="" draggable={false} style={art.filter ? { filter: art.filter } : undefined} />
      </div>
    );
  }
  const look = LOOK[id] ?? LOOK.wolf!;
  const body = (() => {
    if (id === "guard") return <GuardHero />;
    if (id === "blade") return <BladeHero />;
    if (id === "shadow") return <ShadowHero />;
    if (id === "mage") return <MageHero />;
    if (id === "priest") return <PriestHero />;
    if (id === "hunter") return <HunterHero />;
    if (id === "monk") return <MonkHero />;
    if (id === "necro") return <NecroHero />;
    if (look.node === "biped") return <Biped tone={look.tone} gear={look.gear} horns={look.horns} crown={look.crown} small={look.small} />;
    if (look.node === "wolf") return <Wolf tone={look.tone} spikes={look.spikes} bulky={look.bulky} />;
    if (look.node === "plant") return <Plant tone={look.tone} />;
    if (look.node === "beetle") return <Beetle tone={look.tone} teeth={look.teeth} />;
    if (look.node === "wisp") return <Wisp />;
    if (look.node === "blob") return <Blob tone={look.tone} />;
    if (look.node === "serpent") return <Serpent tone={look.tone} />;
    if (look.node === "golem") return <Golem tone={look.tone} />;
    return <Wraith tone={look.tone} />;
  })();
  return <div className={flip ? "fig flip" : "fig"}>{body}</div>;
}

export function Scene({ act }: { act: number }) {
  const bg = BG_ART[act] ?? BG_ART[1]!;
  return (
    <div className="scene" aria-hidden>
      <div className="scene-img" style={{ backgroundImage: `url(${bg.src})`, filter: bg.filter }} />
    </div>
  );
}
