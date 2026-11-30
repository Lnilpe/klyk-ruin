import type { ReactElement } from "react";

const ol = { stroke: "#120c0a", strokeWidth: 3, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const Shadow = ({ cx = 120, cy = 188, rx = 80 }: { cx?: number; cy?: number; rx?: number }) => <ellipse cx={cx} cy={cy} rx={rx} ry="9" fill="rgba(0,0,0,.4)" />;

/** Топяной жаб (и Король топи, если king). Смотрит вправо. */
function Toad({ king }: { king?: boolean }) {
  const skin = king ? ["#6fa04a", "#2f5a28"] : ["#7d8f3e", "#3d4a1c"];
  return (
    <svg viewBox="0 0 240 200" className="figure" aria-hidden>
      <defs>
        <linearGradient id={king ? "tk-b" : "tt-b"} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={skin[0]} />
          <stop offset="1" stopColor={skin[1]} />
        </linearGradient>
      </defs>
      <Shadow rx={92} />
      <path d="M52 140 C20 140 14 188 52 188 L100 188 L100 150 Z" fill={`url(#${king ? "tk-b" : "tt-b"})`} {...ol} />
      <ellipse cx="116" cy="122" rx="84" ry="58" fill={`url(#${king ? "tk-b" : "tt-b"})`} {...ol} />
      <ellipse cx="128" cy="146" rx="58" ry="32" fill="#d3d98c" opacity=".85" />
      <path d="M150 154 L168 188 L210 188 L198 160 Z" fill={`url(#${king ? "tk-b" : "tt-b"})`} {...ol} />
      <ellipse cx="178" cy="108" rx="48" ry="40" fill={`url(#${king ? "tk-b" : "tt-b"})`} {...ol} />
      <path d="M140 122 Q186 150 232 120" fill="none" stroke="#1a1208" strokeWidth="5" strokeLinecap="round" />
      <circle cx="166" cy="74" r="14" fill="#f2e04a" {...ol} />
      <circle cx="198" cy="78" r="13" fill="#f2e04a" {...ol} />
      <ellipse cx="168" cy="75" rx="3" ry="9" fill="#120c0a" />
      <ellipse cx="199" cy="79" rx="3" ry="9" fill="#120c0a" />
      {king && <ellipse cx="182" cy="62" rx="9" ry="10" fill="#c43cf2" {...ol} />}
      <circle cx="80" cy="96" r="6" fill={skin[1]} /><circle cx="104" cy="82" r="5" fill={skin[1]} /><circle cx="64" cy="120" r="5" fill={skin[1]} /><circle cx="130" cy="96" r="4" fill={skin[1]} />
      {king && <path d="M142 56 L150 28 L164 48 L178 20 L192 48 L206 30 L214 60 Z" fill="#f0cf7a" {...ol} />}
    </svg>
  );
}

/** Туманный призрак. */
function Wraith() {
  return (
    <svg viewBox="0 0 200 220" className="figure" aria-hidden>
      <defs>
        <linearGradient id="wr-b" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c9dde6" stopOpacity=".95" />
          <stop offset="1" stopColor="#5a7a8a" stopOpacity=".15" />
        </linearGradient>
      </defs>
      <Shadow cx={100} cy={206} rx={50} />
      <path d="M100 20 C52 22 36 74 44 120 C36 160 22 190 40 206 L60 188 L76 208 L96 186 L116 208 L134 186 L158 204 C174 186 160 156 156 120 C166 72 148 22 100 20 Z" fill="url(#wr-b)" {...ol} />
      <path d="M100 44 C74 46 70 78 74 96 C86 108 114 108 126 96 C130 78 126 46 100 44 Z" fill="#0c1218" />
      <ellipse cx="86" cy="80" rx="8" ry="5" fill="#9dffb0" /><ellipse cx="114" cy="80" rx="8" ry="5" fill="#9dffb0" />
      <path d="M44 120 L18 150 L34 156 L52 138 Z" fill="url(#wr-b)" {...ol} />
      <path d="M156 120 L182 150 L166 156 L148 138 Z" fill="url(#wr-b)" {...ol} />
    </svg>
  );
}

/** Тростниковый паук. */
function ReedSpider() {
  return (
    <svg viewBox="0 0 260 180" className="figure" aria-hidden>
      <Shadow cx={130} cy={170} rx={100} />
      <g stroke="#120c0a" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M110 92 L60 40 L24 120" /><path d="M116 100 L56 90 L30 160" /><path d="M120 108 L66 130 L50 170" /><path d="M126 112 L94 150 L84 172" />
        <path d="M150 92 L200 40 L236 120" /><path d="M146 100 L206 90 L232 160" /><path d="M142 108 L196 130 L212 170" /><path d="M136 112 L168 150 L178 172" />
      </g>
      <g stroke="#4a6a2a" strokeWidth="2.5" fill="none" strokeLinecap="round">
        <path d="M110 92 L60 40 L24 120" /><path d="M150 92 L200 40 L236 120" />
      </g>
      <ellipse cx="130" cy="108" rx="40" ry="36" fill="#3d4a1c" {...ol} />
      <ellipse cx="130" cy="112" rx="22" ry="18" fill="#8aa83a" opacity=".6" />
      <circle cx="130" cy="64" r="22" fill="#4f6422" {...ol} />
      <circle cx="120" cy="60" r="6" fill="#c8ff4a" /><circle cx="140" cy="60" r="6" fill="#c8ff4a" />
      <circle cx="130" cy="52" r="3.5" fill="#c8ff4a" />
      <path d="M118 78 L112 94 M142 78 L148 94" stroke="#e8e2c8" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

/** Старая гидра: три головы на длинных шеях. */
function Hydra() {
  const head = (x: number, y: number) => (
    <g>
      <ellipse cx={x} cy={y} rx="22" ry="16" fill="#2f6a5a" {...ol} />
      <path d={`M${x + 6} ${y + 6} L${x + 34} ${y + 8} L${x + 12} ${y + 16} Z`} fill="#c43c3c" {...ol} />
      <circle cx={x + 2} cy={y - 4} r="4" fill="#f2e04a" /><circle cx={x + 2} cy={y - 4} r="1.6" fill="#120c0a" />
    </g>
  );
  return (
    <svg viewBox="0 0 260 230" className="figure" aria-hidden>
      <Shadow cx={120} cy={216} rx={96} />
      <path d="M60 170 C40 120 60 80 56 44" fill="none" stroke="#120c0a" strokeWidth="22" strokeLinecap="round" />
      <path d="M60 170 C40 120 60 80 56 44" fill="none" stroke="#3f8a74" strokeWidth="15" strokeLinecap="round" />
      <path d="M110 170 C110 110 130 70 150 30" fill="none" stroke="#120c0a" strokeWidth="22" strokeLinecap="round" />
      <path d="M110 170 C110 110 130 70 150 30" fill="none" stroke="#3f8a74" strokeWidth="15" strokeLinecap="round" />
      <path d="M150 180 C180 130 200 110 220 90" fill="none" stroke="#120c0a" strokeWidth="22" strokeLinecap="round" />
      <path d="M150 180 C180 130 200 110 220 90" fill="none" stroke="#3f8a74" strokeWidth="15" strokeLinecap="round" />
      <ellipse cx="110" cy="188" rx="86" ry="34" fill="#2f6a5a" {...ol} />
      <path d="M44 196 L24 222 L58 214 Z M170 200 L196 224 L160 214 Z" fill="#245044" {...ol} />
      <ellipse cx="116" cy="198" rx="50" ry="16" fill="#8fc9a8" opacity=".5" />
      {head(70, 40)}{head(164, 28)}{head(232, 88)}
    </svg>
  );
}

/** Шпильный ястреб. */
function Hawk() {
  return (
    <svg viewBox="0 0 260 200" className="figure" aria-hidden>
      <defs>
        <linearGradient id="hk-w" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8a6a46" /><stop offset="1" stopColor="#3a2a1c" />
        </linearGradient>
      </defs>
      <Shadow cx={130} cy={190} rx={60} />
      <path d="M110 90 L40 20 L70 70 L20 50 L72 100 Z" fill="url(#hk-w)" {...ol} />
      <path d="M130 86 L150 14 L170 70 L210 30 L180 100 Z" fill="url(#hk-w)" {...ol} />
      <ellipse cx="136" cy="112" rx="50" ry="32" fill="#a87c4c" {...ol} />
      <ellipse cx="146" cy="124" rx="30" ry="18" fill="#efe2c4" />
      <path d="M96 118 L40 150 L74 140 L50 170 L104 134 Z" fill="url(#hk-w)" {...ol} />
      <circle cx="180" cy="92" r="22" fill="#a87c4c" {...ol} />
      <path d="M198 88 L234 100 L200 108 Z" fill="#f0c43a" {...ol} />
      <circle cx="184" cy="88" r="5" fill="#f2f2f2" /><circle cx="185" cy="88" r="2.4" fill="#120c0a" />
      <path d="M120 140 L112 170 M146 142 L152 172" stroke="#f0c43a" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

/** Грозовой дух. */
function StormSprite() {
  return (
    <svg viewBox="0 0 200 200" className="figure" aria-hidden>
      <defs>
        <radialGradient id="ss-g" cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#f4fbff" /><stop offset=".45" stopColor="#7fc4ff" /><stop offset="1" stopColor="#3a5cd0" stopOpacity=".1" />
        </radialGradient>
      </defs>
      <Shadow cx={100} cy={190} rx={44} />
      <circle cx="100" cy="100" r="72" fill="url(#ss-g)" />
      <circle cx="100" cy="100" r="40" fill="#dff2ff" {...ol} />
      <path d="M84 96 L94 96 M108 96 L118 96" stroke="#120c0a" strokeWidth="5" strokeLinecap="round" />
      <path d="M86 118 Q100 128 114 118" fill="none" stroke="#120c0a" strokeWidth="4" strokeLinecap="round" />
      <path d="M100 18 L88 52 L104 50 L92 84 M168 60 L140 78 L152 82 L130 100 M32 70 L62 82 L52 88 L74 104 M172 150 L146 136 L156 130 L134 118" fill="none" stroke="#fff6a8" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Горгулья. */
function Gargoyle() {
  return (
    <svg viewBox="0 0 240 240" className="figure" aria-hidden>
      <defs>
        <linearGradient id="gg-s" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9aa0a8" /><stop offset="1" stopColor="#4a4e58" />
        </linearGradient>
      </defs>
      <Shadow cx={120} cy={228} rx={70} />
      <path d="M96 100 L20 40 L36 112 L10 120 L70 150 Z" fill="url(#gg-s)" {...ol} />
      <path d="M144 100 L222 36 L204 112 L232 122 L170 152 Z" fill="url(#gg-s)" {...ol} />
      <path d="M88 124 L152 124 L164 190 L146 226 L94 226 L76 190 Z" fill="url(#gg-s)" {...ol} />
      <path d="M96 226 L84 232 L110 232 M146 226 L134 232 L160 232" stroke="#120c0a" strokeWidth="3" fill="none" />
      <path d="M88 140 L58 176 L74 188 L96 160 Z M152 140 L182 176 L166 188 L144 160 Z" fill="url(#gg-s)" {...ol} />
      <circle cx="120" cy="96" r="30" fill="url(#gg-s)" {...ol} />
      <path d="M96 76 L84 44 L106 66 Z M144 76 L156 44 L134 66 Z" fill="#c9ccd2" {...ol} />
      <circle cx="108" cy="96" r="6" fill="#ff7a3a" /><circle cx="134" cy="96" r="6" fill="#ff7a3a" />
      <path d="M106 112 L112 120 L120 112 L128 120 L136 112" fill="none" stroke="#120c0a" strokeWidth="3" />
    </svg>
  );
}

/** Громовой страж: латная статуя с молнией в руках. */
function ThunderWarden() {
  return (
    <svg viewBox="0 0 240 260" className="figure" aria-hidden>
      <defs>
        <linearGradient id="tw-s" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#c8d4e0" /><stop offset="1" stopColor="#56647a" />
        </linearGradient>
      </defs>
      <Shadow cx={120} cy={250} rx={74} />
      <path d="M88 160 L84 246 L116 246 L118 170 Z M126 170 L128 246 L160 246 L152 160 Z" fill="url(#tw-s)" {...ol} />
      <path d="M80 100 L160 100 L170 170 L70 170 Z" fill="url(#tw-s)" {...ol} />
      <path d="M100 112 L140 112 L132 150 L108 150 Z" fill="#4aa6ff" opacity=".75" />
      <ellipse cx="78" cy="106" rx="26" ry="19" fill="url(#tw-s)" {...ol} /><ellipse cx="162" cy="106" rx="26" ry="19" fill="url(#tw-s)" {...ol} />
      <circle cx="120" cy="74" r="28" fill="url(#tw-s)" {...ol} />
      <rect x="102" y="68" width="36" height="9" rx="3" fill="#0a1220" /><rect x="116" y="70" width="18" height="5" rx="2" fill="#7fe4ff" />
      <path d="M120 46 L112 14 L128 34 L136 8" fill="none" stroke="#fff6a8" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M52 120 L26 168 L52 160 L30 214" fill="none" stroke="#7fe4ff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M188 120 L214 168 L188 160 L210 214" fill="none" stroke="#7fe4ff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Небесный дракон — хранитель шпиля: змеевидное тело, большие крылья, рога и грива. */
function SkyDragon() {
  const body = "M24 236 C96 262 150 214 110 176 C72 140 138 108 182 134 C226 160 246 110 232 84";
  return (
    <svg viewBox="0 0 300 270" className="figure" aria-hidden>
      <defs>
        <linearGradient id="sd-b" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7fd0ff" /><stop offset="1" stopColor="#2a46a8" />
        </linearGradient>
        <linearGradient id="sd-w" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f0f8ff" stopOpacity=".95" /><stop offset="1" stopColor="#6a86e0" stopOpacity=".85" />
        </linearGradient>
      </defs>
      <ellipse cx="130" cy="260" rx="96" ry="9" fill="rgba(0,0,0,.4)" />
      <path d="M128 140 L58 34 L74 98 L24 80 L70 138 L36 150 L108 168 Z" fill="url(#sd-w)" {...ol} />
      <path d="M72 100 L104 150 M48 60 L96 154" stroke="#3a58b8" strokeWidth="3" fill="none" />
      <path d="M172 138 L226 26 L226 92 L284 62 L246 130 L282 150 L196 170 Z" fill="url(#sd-w)" {...ol} />
      <path d="M226 92 L200 160 M250 108 L206 164" stroke="#3a58b8" strokeWidth="3" fill="none" />
      <path d={body} fill="none" stroke="#120c0a" strokeWidth="42" strokeLinecap="round" />
      <path d={body} fill="none" stroke="url(#sd-b)" strokeWidth="34" strokeLinecap="round" />
      <path d={body} fill="none" stroke="#e8f4ff" strokeWidth="12" strokeLinecap="round" strokeDasharray="2 9" opacity=".75" />
      <path d="M232 84 C212 60 214 30 244 28 C270 26 290 44 296 64 L268 66 L286 80 L246 92 C240 96 234 92 232 84 Z" fill="url(#sd-b)" {...ol} />
      <path d="M224 44 C214 22 226 8 236 2 C234 18 242 28 246 32 Z" fill="#f0cf7a" {...ol} />
      <path d="M248 28 C250 10 266 4 276 8 C268 16 266 26 266 34 Z" fill="#f0cf7a" {...ol} />
      <path d="M214 54 C196 52 190 70 204 82 C206 70 214 62 214 54 Z" fill="#f0cf7a" {...ol} />
      <circle cx="254" cy="48" r="6.5" fill="#fff6a8" {...ol} /><circle cx="255" cy="48" r="2.6" fill="#120c0a" />
      <path d="M270 70 L284 76 L268 78 Z M256 76 L262 84 L250 80 Z" fill="#fff" {...ol} />
      <path d="M96 232 L90 252 M150 210 L162 230" stroke="#f0cf7a" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

export const FOE_SVG: Record<string, () => ReactElement> = {
  bogtoad: () => <Toad />,
  boss6: () => <Toad king />,
  raid6: () => <Toad king />,
  mistwraith: () => <Wraith />,
  reedspider: () => <ReedSpider />,
  elite6: () => <Hydra />,
  skyhawk: () => <Hawk />,
  stormsprite: () => <StormSprite />,
  gargoyle: () => <Gargoyle />,
  elite7: () => <ThunderWarden />,
  boss7: () => <SkyDragon />,
  raid7: () => <SkyDragon />,
};
