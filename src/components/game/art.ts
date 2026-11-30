/** Готовые арты мобов и фонов (public/art). Для новых локаций те же арты перекрашены фильтром. */
export type FoeArt = { src: string; filter?: string; mirror?: boolean; scale?: number };

const foe = (id: string, extra: Partial<FoeArt> = {}): FoeArt => ({ src: `/art/foes/${id}.webp`, ...extra });

export const FOE_ART: Record<string, FoeArt> = {
  wolf: foe("wolf"),
  vine: foe("vine"),
  beetle: foe("beetle"),
  wisp: foe("wisp"),
  elite1: foe("elite1"),
  boss1: foe("boss1"),
  drown: foe("drown"),
  slime: foe("slime"),
  archer: foe("archer", { mirror: true }),
  thrall: foe("thrall"),
  elite2: foe("elite2"),
  boss2: foe("boss2"),
  ash: foe("ash"),
  imp: foe("imp", { mirror: true }),
  golem: foe("golem"),
  elite3: foe("elite3"),
  boss3: foe("boss3"),
  // Акт 4 — лёд
  frostwolf: foe("wolf", { filter: "hue-rotate(100deg) saturate(0.9) brightness(1.3)" }),
  rimevine: foe("vine", { filter: "hue-rotate(110deg) saturate(0.8) brightness(1.4)" }),
  shardbeetle: foe("beetle", { filter: "hue-rotate(-90deg) brightness(1.35)" }),
  snowwisp: foe("wisp", { filter: "hue-rotate(-40deg) saturate(0.7) brightness(1.5)", scale: 0.8 }),
  elite4: foe("elite1", { filter: "hue-rotate(40deg) saturate(0.8) brightness(1.5)", scale: 1.05 }),
  boss4: foe("golem", { filter: "hue-rotate(-70deg) saturate(0.8) brightness(1.5)", scale: 1.3 }),
  // Акт 5 — кровь и руда
  miner: foe("ash", { filter: "hue-rotate(-20deg) saturate(1.3)" }),
  bloodimp: foe("imp", { filter: "hue-rotate(120deg) saturate(1.5)", mirror: true }),
  lavagolem: foe("golem", { filter: "hue-rotate(110deg) saturate(1.8) brightness(1.15)", scale: 1.05 }),
  oreworm: foe("beetle", { filter: "hue-rotate(100deg) saturate(1.5)" }),
  elite5: foe("elite3", { filter: "hue-rotate(-25deg) saturate(1.6) brightness(0.95)", scale: 1.05 }),
  boss5: foe("boss1", { filter: "hue-rotate(110deg) saturate(1.6)", scale: 1.3 }),
  // Новые мобы обычных локаций
  bogwolf: foe("wolf", { filter: "hue-rotate(-35deg) saturate(0.9) sepia(0.3) brightness(1.05)", scale: 0.95 }),
  sporevine: foe("vine", { filter: "hue-rotate(70deg) saturate(1.3)", scale: 0.9 }),
  cliffbeetle: foe("beetle", { filter: "hue-rotate(60deg) sepia(0.4) brightness(1.1)", scale: 0.85 }),
  elite1b: foe("elite1", { filter: "hue-rotate(-50deg) saturate(1.3)", scale: 1.05 }),
  rustdrown: foe("drown", { filter: "sepia(0.6) hue-rotate(-20deg) saturate(1.2)" }),
  tidewisp: foe("wisp", { filter: "hue-rotate(110deg) brightness(1.2)", scale: 0.85 }),
  bonevet: foe("archer", { filter: "hue-rotate(80deg) brightness(1.1)", mirror: true }),
  elite2b: foe("elite2", { filter: "hue-rotate(70deg) saturate(1.2)", scale: 1.05 }),
  charguard: foe("ash", { filter: "grayscale(0.7) brightness(0.9)" }),
  firebes: foe("imp", { filter: "hue-rotate(150deg) saturate(1.6)", mirror: true }),
  shardgolem: foe("golem", { filter: "hue-rotate(-50deg) saturate(1.2)", scale: 0.9 }),
  elite3b: foe("elite3", { filter: "grayscale(0.6) contrast(1.1)", scale: 1.05 }),
  snowbear: foe("elite1", { filter: "hue-rotate(40deg) saturate(0.7) brightness(1.6)", scale: 0.9 }),
  frostimp: foe("imp", { filter: "hue-rotate(-60deg) brightness(1.4) saturate(0.8)", mirror: true, scale: 0.9 }),
  coalwolf: foe("wolf", { filter: "hue-rotate(-90deg) saturate(1.6) brightness(0.9)", scale: 1.05 }),
  forgebeetle: foe("beetle", { filter: "hue-rotate(100deg) saturate(1.7) brightness(1.1)", scale: 1.05 }),
  // Ещё мобы
  thornwolf: foe("wolf", { filter: "hue-rotate(35deg) saturate(1.5) brightness(1.05)" }),
  hollowvine: foe("vine", { filter: "brightness(0.7) saturate(0.8)", scale: 0.9 }),
  glowbug: foe("wisp", { filter: "hue-rotate(50deg) saturate(1.3)", scale: 0.6 }),
  bilge: foe("drown", { filter: "hue-rotate(170deg) saturate(1.1)", scale: 1.08 }),
  ooze: foe("slime", { filter: "hue-rotate(120deg) saturate(1.3) brightness(1.1)" }),
  ghosthand: foe("thrall", { filter: "hue-rotate(-60deg) brightness(1.35) saturate(0.8)" }),
  ashpriest: foe("thrall", { filter: "hue-rotate(-100deg) saturate(1.8)" }),
  cinderimp: foe("imp", { filter: "hue-rotate(90deg) brightness(0.85) saturate(1.3)", mirror: true, scale: 0.9 }),
  obsidian: foe("golem", { filter: "grayscale(0.8) brightness(0.6) contrast(1.3)", scale: 1.05 }),
  icedrown: foe("drown", { filter: "hue-rotate(40deg) brightness(1.5) saturate(0.7)", scale: 1.08 }),
  frostarcher: foe("archer", { filter: "hue-rotate(-40deg) brightness(1.5) saturate(0.7)", mirror: true }),
  elite4b: foe("elite3", { filter: "hue-rotate(160deg) saturate(0.8) brightness(1.4)", scale: 1.05 }),
  bloodarcher: foe("archer", { filter: "hue-rotate(110deg) saturate(1.8)", mirror: true }),
  magmaslime: foe("slime", { filter: "hue-rotate(150deg) saturate(2) brightness(1.2)", scale: 1.1 }),
  elite5b: foe("elite2", { filter: "hue-rotate(140deg) saturate(1.7) brightness(0.95)", scale: 1.05 }),
  // Боссы рейдов
  raid4: foe("golem", { filter: "hue-rotate(-70deg) saturate(0.9) brightness(1.5) drop-shadow(0 0 14px #9fe6ff)", scale: 1.6 }),
  raid5: foe("boss1", { filter: "hue-rotate(110deg) saturate(1.7) drop-shadow(0 0 14px #ff5a3a)", scale: 1.45 }),
  raid1: foe("boss1", { filter: "drop-shadow(0 0 12px #ffcf70) saturate(1.2)", scale: 1.35 }),
  raid2: foe("boss2", { filter: "drop-shadow(0 0 12px #6fe4f2) saturate(1.3)", scale: 1.3 }),
  raid3: foe("boss3", { filter: "drop-shadow(0 0 14px #d070ff) saturate(1.4)", scale: 1.3 }),
};

export const BG_ART: Record<number, { src: string; filter?: string }> = {
  1: { src: "/art/bg/act1.webp" },
  2: { src: "/art/bg/act2.webp" },
  3: { src: "/art/bg/act3.webp" },
  4: { src: "/art/bg/act1.webp", filter: "hue-rotate(80deg) saturate(0.6) brightness(1.6) contrast(1.05)" },
  5: { src: "/art/bg/act3.webp", filter: "hue-rotate(-150deg) saturate(1.9) brightness(1.25)" },
  6: { src: "/art/bg/act2.webp", filter: "hue-rotate(60deg) saturate(1.6) brightness(1.3)" },
  7: { src: "/art/bg/act3.webp", filter: "hue-rotate(20deg) saturate(1.1) brightness(2) contrast(0.9)" },
};

export const CARD_ART = new Set<string>(["b_bleed", "b_defend", "b_dodge", "b_edge", "b_execute", "b_lunge", "b_rage", "b_trance", "b_twin", "b_whirl", "c_breath", "c_flex", "c_insight", "c_panic", "c_precise", "g_bash", "g_bastion", "g_counter", "g_crush", "g_defend", "g_oath", "g_ram", "g_strike", "g_taunt", "g_wall", "g_wind", "m_burn", "m_chain", "m_flash", "m_med", "m_orb", "m_over", "m_rune", "m_shield", "m_spark", "m_storm", "m_ward", "s_back", "s_cloud", "s_dagger", "s_defend", "s_double", "s_fade", "s_hemo", "s_night", "s_smoke", "s_stealth", "x_doubt"]);
